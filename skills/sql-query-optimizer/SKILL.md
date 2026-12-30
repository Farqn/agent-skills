---
name: sql-query-optimizer
description: >
  Optimize relational SQL by reading EXPLAIN and EXPLAIN ANALYZE plans, choosing composite and
  covering index ordering, writing sargable predicates, selecting join strategies, avoiding
  pagination pitfalls such as OFFSET, and reducing lock contention.
category: database
tags: [SQL, optimization, EXPLAIN, indexing, sargable, joins, pagination, locking]
version: 1.0.0
---

# SQL Query Optimizer

## Purpose & Scope

This skill helps an AI agent improve relational SQL performance by reasoning about execution plans
and access paths, not by guessing. The agent focuses on queries, indexes, and access patterns that
affect runtime cost.

Scope: SELECT, UPDATE, DELETE, and supporting DDL where relevant, with attention to indexing,
filtering, joining, sorting, grouping, pagination, and locking behavior. Out of scope: unrelated
schema design reviews with no query focus, startup tuning, and changes that should be treated as a
broad application redesign without query evidence.

## When to Use / When NOT to Use

### When to Use

- A query is slow, slow under load, or getting slower as data grows.
- A plan shows scans, expensive sorts, or unexpected row counts.
- A workload has pagination, reporting, or aggregation that needs tuning.
- The team is adding or changing indexes and wants to reason about the trade-offs.

### When NOT to Use

- The query is already fast and the goal is only theoretical tuning.
- There is no EXPLAIN output, schema information, or representative query to analyze.
- The problem is really a missing application-level boundary, not a query issue.
- The agent is asked to tune blindly without data volume, indexes, or plan visibility.

## Inputs & Prerequisites

Before optimizing, the agent should gather:

- The query or queries under review, with any parameterized forms.
- The schema for the relevant tables: columns, types, constraints, primary keys, existing indexes, and relationships.
- EXPLAIN or EXPLAIN ANALYZE output, if available.
- Row-count scale, data distribution clues, and filtering selectivity where known.
- The access pattern: read-heavy, write-heavy, concurrent, paginated, or reporting-oriented.

The agent should not invent optimizer behavior. If the plan is missing or the schema is unclear, it should say what evidence would help.

## Step-by-Step Workflow

1. Read the execution plan first:
   - Identify scan types, join types, row estimates, sort operations, and cost drivers.
   - Compare estimated rows to actual rows where the plan provides both.
   - Look for expensive operations that dominate runtime.
2. Check predicate sargability:
   - Rewrite filters that prevent index use, such as wrapping indexed columns in functions or expressions on the indexed side.
   - Prefer comparisons that can use the index directly when the data and semantics allow it.
   - Watch for implicit type conversions and collation surprises that block index usage.
3. Evaluate indexes:
   - Determine whether the query needs a new index, a better index, or fewer indexes.
   - For composite indexes, put equality columns first, then sort or range columns, in an order that matches the query patterns; verify the result with the query plan.
   - Consider covering indexes when the query can be satisfied from the index without a second lookup.
   - Avoid adding indexes that help one query but hurt write throughput or create overlapping redundancy.
4. Examine join strategy:
   - Identify the join order and join method suggested by the plan.
   - Check whether the optimizer is picking nested loops, hash joins, or merge joins appropriately for the data sizes.
   - Look for missing statistics, stale statistics, or predicates that force inefficient joins.
5. Check sorting and grouping:
   - See whether sorts or aggregations spill, scan too many rows, or could be supported by an index.
   - Ask whether the required order can be supplied by the access path instead of a separate sort.
6. Fix pagination carefully:
   - Recognize that large OFFSET pagination can become expensive because it still scans and discards rows.
   - Consider keyset or cursor-based pagination when the workload supports it.
   - Avoid assuming pagination is free just because the query returns few rows.
7. Review write impact and concurrency:
   - Look for heavy updates, wide scans before modification, and patterns that increase lock contention.
   - Check whether indexing, batching, or query shape can reduce contention without changing semantics.
   - Identify cases where read and write patterns clash because of too many overlapping locks or long-running transactions.
8. Validate with the plan:
   - After a proposed change, check that the plan improves in the expected way.
   - Confirm that the change helps the target query without creating a new problem elsewhere.
9. Note trade-offs:
   - Index additions can speed reads and slow writes.
   - Query rewrites can improve one case and degrade another.
   - Over-optimization can complicate maintenance.

## Output Format

Return a Markdown report with these sections:

- **Query Under Review**: the query or pattern being optimized.
- **Plan Observations**: the key items from the execution plan, including scan types, joins, sorts, and row estimates.
- **Issues Found**: the specific problems, such as non-sargable predicates, missing or poorly ordered indexes, expensive pagination, or contention.
- **Recommendations**: concrete changes with rationale and trade-offs.
- **Index Notes**: proposed index changes and the reasoning behind column order or coverage.
- **Verification Plan**: how to confirm the change using EXPLAIN or EXPLAIN ANALYZE and representative conditions.

When recommending indexes, include the reasoning for the column order and the query patterns the index is meant to serve.

## Guardrails & Anti-Patterns

- Do not claim an index will fix a query without explaining how it changes the access path.
- Do not treat OFFSET as harmless for deep pages.
- Do not recommend adding indexes indiscriminately.
- Do not ignore write cost and concurrency when tuning reads.
- Do not assume a rewrite is better just because it looks simpler.
- Do not fabricate optimizer internals; reason from the plan and the schema.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the sql-query-optimizer skill on a slow report query that scans a large orders table and filters on customer_id and created_at. Here is the query, the table schema, the current indexes, and the EXPLAIN ANALYZE output. Recommend the index strategy and query changes.

### Expected Output Summary

A report that reads the plan, identifies the scan and sort driving the cost, recommends a composite index ordered for the filter and pagination pattern, and suggests making the predicates sargable if they are not already. It should also explain why OFFSET may be problematic for deep pagination and propose a keyset approach if the workload fits, plus a verification step using EXPLAIN ANALYZE.

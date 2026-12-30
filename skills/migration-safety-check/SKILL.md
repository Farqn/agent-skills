---
name: migration-safety-check
description: >
  Review database schema migrations for zero-downtime safety: blocking locks, destructive
  drops and renames, missing default and backfill phases, expand-and-contract rollouts,
  index creation strategy, and rollback plans.
category: database
tags: [migration, schema, zero-downtime, database, PostgreSQL, MySQL, rollback, backfill, index]
version: 1.0.0
---

# Migration Safety Check

## Purpose & Scope

This skill guides an AI agent through reviewing a database schema migration before it lands.
The agent focuses on whether the change can roll out safely, whether it blocks traffic, and
whether it leaves the system with a clear rollback or cleanup path.

Scope: table and column changes, constraint changes, index creation, renames, drops, default
and backfill strategy, expand-and-contract style rollouts, and migration ordering. Out of scope:
full application logic review, complete indexing strategy design for an entire system, and
vendor-specific internals unless the migration clearly depends on them.

## When to Use / When NOT to Use

### When to Use

- A migration changes schema in a way that could affect production rollout or rollback.
- The team wants to avoid blocking locks, long-running destructive operations, or unsafe defaults.
- A migration renames, drops, or rewrites a column, table, constraint, or index.
- The deploy runs migrations before code rollout and the team needs a safety review.

### When NOT to Use

- The migration is a trivial addition with no risk to existing traffic or rollback path.
- There is no migration file, diff, or schema change to review.
- The real concern is application data correctness and the schema change is already safe.
- The team is reviewing a one-off manual DDL command with no migration context and no rollback plan.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The migration file or DDL changes under review.
- The current schema shape for the affected tables and columns, if known.
- The deployment model: whether code and schema change together, or schema first.
- Table size, traffic level, and locking sensitivity where known.
- Any existing constraints, indexes, foreign keys, or default behaviors that touch the change.

The agent should not assume a migration is safe because it worked in a small environment. If the
change touches a large or hot table, the agent should treat rollout and lock behavior as primary.

## Step-by-Step Workflow

1. Read the change. Identify what is added, altered, renamed, dropped, or constrained.
2. Classify the operation:
   - Additive changes such as new tables, columns, or indexes.
   - Non-destructive changes such as expanding a column or constraint.
   - Destructive or disruptive changes such as drops, renames, type changes, or constraint removal.
3. Check locking and blocking risk:
   - Identify operations that may hold locks too long for the table size or traffic.
   - Look for changes that can block reads or writes during rollout.
   - Flag migrations that assume a fast lock when the real table may not behave that way.
4. Check destructive operations:
   - Look for drops or renames that remove something live code may still use.
   - Identify whether a rename is paired with a compatibility step or just a hard switch.
   - Flag any change that assumes no reader or writer is active.
5. Check default and backfill strategy:
   - Review whether new columns have sensible defaults and whether those defaults are safe for existing rows.
   - Look for backfills that may run without batching, limits, or retries.
   - Flag backfills that could be slow, noisy, or unrecoverable if interrupted.
6. Check expand-and-contract planning:
   - Identify whether a breaking change is split into an expand phase and a later cleanup phase.
   - Look for migrations that mix expansion and removal in a way that leaves no safe middle state.
   - Note whether old columns, constraints, or code paths are retired too early.
7. Check index creation strategy:
   - Review whether indexes are created in a way that blocks too much traffic.
   - Look for missing concurrent creation options where the platform supports them.
   - Flag indexes that are added and immediately used without considering build cost.
8. Check constraint and referential integrity changes:
   - Look for added or removed foreign keys, unique constraints, or checks that may fail on existing data.
   - Identify whether validation happens in a safe window or all at once under load.
   - Note data that could violate the new constraint and how that is handled.
9. Check rollback and recovery plans:
   - Identify whether the migration can be reversed without data loss or long downtime.
   - Look for missing rollback steps for destructive changes.
   - Flag changes where rollback itself is expensive or ambiguous.
10. Summarize the risks in rollout order: first the issues that can block or damage production, then the improvements that make the migration safer.

## Output Format

Return a Markdown report with the following structure:

- **Migration Summary**: a short description of the change and the affected objects.
- **Operation Classification**: which parts are additive, non-destructive, or disruptive.
- **Findings Table**: one row per issue using these columns:

| Severity | Object | Issue | Evidence | Suggested Fix |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| Critical | The migration can block traffic, destroy data, or leave no safe rollback in production. |
| High | The migration introduces a significant rollout, locking, or compatibility risk. |
| Medium | The migration is workable but has a safety gap worth closing before release. |
| Low | A best-practice improvement with limited direct rollout risk. |

- **Rollout Plan Notes**: for High and Critical issues, describe a safer sequence, such as expand first, backfill in batches, build the index concurrently, or defer the destructive step.
- **Rollback Notes**: state whether the change is reversible, what is lost if it is not, and what a safe rollback path looks like.
- **Data Integrity Notes**: flag any constraint or backfill risk that could corrupt, hide, or reject data.

## Guardrails & Anti-Patterns

- Do not assume a migration is safe because it is small. Focus on lock, data, and rollback impact.
- Do not recommend dropping constraints or columns as the first solution.
- Do not ignore the interaction between code rollout and schema rollout.
- Do not invent database internals the migration does not expose. Keep findings tied to the DDL and the described environment.
- Do not treat every index creation as a blocking disaster; distinguish concurrent or low-risk builds from costly ones.
- Do not hide uncertainty about table size or traffic. Say what would change the recommendation.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please run the migration-safety-check skill on a migration that adds a nullable status column, backfills a derived value on a large table, and drops an old column next week. The app deploys before the migration in production. Here is the migration file and the current table schema.

### Expected Output Summary

A concise report starting with a migration summary, then an operation classification. The top items should be concrete: for example, a backfill that should run in batches, an index or constraint that may be safer to build concurrently, and a drop that should be deferred until the old column is no longer used. The rollback notes should say whether the drop is reversible and what state the table would be in if it is not. The report should end with a safer rollout order.

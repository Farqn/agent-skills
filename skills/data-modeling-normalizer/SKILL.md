---
name: data-modeling-normalizer
description: >
  Review relational schemas for missing foreign keys, weak constraints, poor enum usage, and
  historical modeling gaps so the data model is correct, maintainable, and easier to evolve.
category: database
tags: [data-modeling, schema, foreign-key, constraints, enum, normalization, relational, review]
version: 1.0.0
---

# Data Modeling Normalizer

## Purpose & Scope

This skill guides an AI agent through reviewing a relational data model for correctness and
maintainability. The agent looks for missing relationships, weak constraints, awkward types, and
modeling patterns that make the schema harder to trust or evolve.

Scope: tables, columns, foreign keys, constraints, enums, normalization, and common historical or
audit modeling patterns. Out of scope: full application logic redesign, complete performance
tuning, and blanket normalization dogma without regard for the real access patterns.

## When to Use / When NOT to Use

### When to Use

- A schema is being designed, revised, or reviewed for consistency and correctness.
- Foreign keys, constraints, or types appear missing, weak, or inconsistent.
- The team wants to catch modeling problems before they harden into the database.
- There is confusion about enums, audit trails, history, or relationship representation.

### When NOT to Use

- The schema is already well-reviewed and the concern is only cosmetic naming.
- The project does not use a relational model or has no schema to review.
- The agent cannot see the schema, constraints, or access patterns.
- The request is to force normalization everywhere without regard for the real use case.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The schema under review, including tables, columns, keys, and constraints.
- The main access patterns, relationships, and query shapes, if known.
- Any enum, status, or type representations currently in use.
- Any historical, audit, or versioning needs the model must support.
- Known pain points such as orphaned rows, inconsistent state, or hard-to-evolution schemas.

The agent should not assume a schema is good because it works in isolation. If relationships or
constraints are weak, the agent should flag the risk even if the current data happens to be clean.

## Step-by-Step Workflow

1. Inventory the schema. List the main tables, columns, keys, and relationships.
2. Review primary and foreign keys:
   - Check whether relationships are enforced with foreign keys where they should be.
   - Look for missing references, ambiguous relationships, or implicit links through application code.
   - Flag cases where data integrity depends on the application alone.
3. Review constraints:
   - Check for NOT NULL, uniqueness, checks, and other constraints that protect valid data.
   - Look for overly permissive columns that allow bad or inconsistent values.
   - Flag missing constraints that let invalid states silently exist.
4. Review enum and status usage:
   - Assess whether enums, lookup tables, or string constants are used appropriately.
   - Look for magic values, inconsistent naming, or status sets that are hard to maintain.
   - Flag representations that are too rigid or too loose for the domain.
5. Review normalization and redundancy:
   - Identify duplicated data that should be referenced instead.
   - Look for repeated derivations or stored values that should be computed or constrained.
   - Flag redundancy that creates update anomalies or inconsistency risk.
6. Review historical and audit modeling:
   - Check whether the schema supports history, audit, or temporal queries if needed.
   - Look for missing created/updated fields, user context, or change tracking where appropriate.
   - Flag designs that make history hard to reconstruct later.
7. Review nullable and default behavior:
   - Assess whether nulls are meaningful or merely convenient.
   - Look for defaults that hide missing data or create confusing semantics.
   - Flag columns where nullability does not match the real domain meaning.
8. Review naming and type consistency:
   - Check for consistent naming, types, and naming patterns across related tables.
   - Look for mismatched types that make joins or constraints awkward.
   - Flag inconsistent conventions that make the schema harder to understand.
9. Review evolution and extension:
   - Assess whether the schema can change without widespread breakage.
   - Look for tight coupling, overly wide tables, or designs that resist new requirements.
   - Flag patterns that make future changes costly.
10. Summarize the highest-impact modeling issues and the corrections that would improve integrity and maintainability.

## Output Format

Return a Markdown report with the following structure:

- **Schema Summary**: the tables and relationships under review.
- **Findings Table**: one row per issue using these columns:

| Severity | Table/Element | Issue | Evidence | Suggested Fix |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| Critical | The schema allows invalid, orphaned, or unsafe data states that should be prevented. |
| High | The schema has a meaningful modeling weakness that affects integrity or maintainability. |
| Medium | The schema has a refinement or consistency gap worth addressing. |
| Low | A naming, type, or style improvement with limited direct impact. |

- **Modeling Recommendations**: concrete foreign key, constraint, enum, or history improvements.
- **Evolution Notes**: how the schema could be made easier to change safely.
- **Positive Notes**: existing modeling strengths, if specific and useful.

## Guardrails & Anti-Patterns

- Do not force normalization without regard for the real access patterns.
- Do not assume a working schema is a good schema.
- Do not treat every nullable column as a problem; sometimes null is meaningful.
- Do not invent constraints the domain does not actually need.
- Do not ignore history or audit needs when they matter to the system.
- Do not hide uncertainty about access patterns or business rules.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please run the data-modeling-normalizer skill on our relational schema. Several tables use status strings instead of constrained values, some relationships are not enforced with foreign keys, and we are not sure how to model audit history. Here are the table definitions, the current relationships, and the access patterns we care about.

### Expected Output Summary

A concise report with a schema summary, a findings table sorted by severity, and concrete recommendations for missing foreign keys, weak constraints, and better status representation. The report should also address audit or history modeling in a practical way, and note where normalization or redundancy choices affect future evolution.

---
name: pr-scope-splitter
description: >
  Split oversized pull requests into small, reviewable, dependency-ordered slices so each change can
  be understood, reviewed, and merged without carrying the whole batch at once.
category: workflow
tags: [PR, pull-request, scope-splitting, code-review, dependency-ordering, incremental]
version: 1.0.0
---

# PR Scope Splitter

## Purpose & Scope

This skill guides an AI agent through breaking a large pull request into smaller, coherent, and
reviewable pieces. The agent focuses on what can be split safely, what must stay together, and the
order in which the pieces should be reviewed or landed.

Scope: PR decomposition, dependency ordering, reviewability, and safe splitting strategy. Out of
scope: rewriting the change for a different goal, judging business priority, and forcing every PR
to be tiny when a larger coherent change is justified.

## When to Use / When NOT to Use

### When to Use

- A PR is too large to review comfortably in one pass.
- The change touches several concerns that could be separated.
- The team wants to land pieces incrementally without breaking the overall goal.
- Reviewers are getting overwhelmed or the PR is blocking other work.

### When NOT to Use

- The PR is already small and coherent.
- The change is intentionally one atomic unit and splitting would hurt clarity or safety.
- There is not enough context to understand what the change is trying to do.
- The request is to split purely for the sake of splitting without considering dependency or review cost.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The PR’s goal and the change set it contains.
- The files, modules, and concerns affected.
- The dependencies between the changes, if any.
- The review constraints, such as risk, review bandwidth, or merge order.
- Any parts that must stay together for correctness or clarity.

The agent should not assume every large PR should be split into unrelated micro-changes. If the work
is atomic by nature, the agent should say so and focus on making the PR understandable instead.

## Step-by-Step Workflow

1. State the PR’s purpose. Identify the outcome the change is trying to achieve.
2. Inventory the change set. List the files, concerns, and behaviors being modified.
3. Identify separable concerns:
   - Look for parts that can be understood and reviewed independently.
   - Separate infrastructure, behavior, interface, and test changes where practical.
   - Flag concerns that are only loosely related to the main goal.
4. Identify required dependencies:
   - Determine which changes depend on others to make sense.
   - Note which parts must land together for correctness.
   - Flag dependencies that prevent clean separation.
5. Decide on split boundaries:
   - Choose slices that are coherent, reviewable, and safe.
   - Keep related changes together when splitting them would create confusion.
   - Avoid slices that are too small to be meaningful.
6. Order the slices:
   - Arrange the pieces so each slice builds on the previous ones sensibly.
   - Put foundational changes first and dependent changes later.
   - Avoid ordering that makes later slices harder to review.
7. Check reviewability:
   - Make sure each slice has a clear purpose and enough context to review.
   - Avoid slices that are only internal reshuffling without a clear story.
   - Flag slices that still feel too large or too vague.
8. Preserve safety and coherence:
   - Ensure each slice is safe to land on its own where possible.
   - Identify any slice that needs temporary incompleteness or a follow-up.
   - Avoid splits that leave the codebase in a broken or inconsistent state.
9. Define the review plan:
   - Describe what each slice should be reviewed for.
   - Note which slices need deeper review and which are more routine.
   - Flag slices that benefit from explicit intent or before/after context.
10. Summarize the split plan, the slice order, and any parts that should stay together.

## Output Format

Return a Markdown plan with the following structure:

- **PR Purpose**: the overall goal of the change.
- **Change Inventory**: the concerns and files involved.
- **Split Plan Table**: one row per slice using these columns:

| Slice | Purpose | Includes | Depends On | Review Focus |

- **Unsplittable Parts**: the changes that should remain together and why.
- **Review Order**: the recommended sequence for review and merge.
- **Safety Notes**: any temporary states, follow-ups, or risks introduced by the split.

Keep the plan practical. If a slice is not reviewable on its own, say what it still needs.

## Guardrails & Anti-Patterns

- Do not split a PR into slices that are confusing or meaningless on their own.
- Do not force separation where the change is genuinely atomic.
- Do not hide dependencies between slices.
- Do not create slices that leave the codebase broken or hard to review.
- Do not ignore the review cost of many small PRs when one coherent PR is better.
- Do not forget to explain the purpose of each slice.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the pr-scope-splitter skill on a large PR that adds a new API endpoint, updates the database schema, changes the service layer, and adds tests. The PR is too big to review comfortably. Here is the PR goal, the change list, and the dependencies between the pieces.

### Expected Output Summary

A concise plan with the PR purpose, a change inventory, a split plan table showing slices such as schema change, service-layer change, endpoint addition, and tests, the unsplittable parts that must stay together, the recommended review order, and safety notes for any temporary states. The plan should make each slice reviewable while preserving the overall goal.

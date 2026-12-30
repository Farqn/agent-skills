---
name: refactor-safely
description: >
  Perform behavior-preserving refactoring by establishing characterization tests first, taking
  small atomic steps, removing duplication and deep nesting, verifying after each step, and
  stopping before scope creep turns a refactor into a redesign.
category: engineering
tags: [refactoring, safety, characterization-tests, code-smells, incremental, verification]
version: 1.0.0
---

# Refactor Safely

## Purpose & Scope

This skill guides an AI agent through refactoring existing code without changing its external
behavior unintentionally. The goal is to improve structure, readability, and maintainability
while keeping the current contract intact.

Scope: renaming, extraction, removing duplication, simplifying control flow, splitting large
units, and reorganizing internals. Out of scope: feature changes, performance rewrites that
alter behavior, large architectural rewrites, and any change that should be treated as a new
task rather than a refactor.

## When to Use / When NOT to Use

### When to Use

- A file or function is hard to read, test, or change, and the team wants better structure without changing behavior.
- A small, well-bounded smell is blocking work, and the fix is mostly mechanical once the target is chosen.
- The codebase needs to be prepared for a nearby feature by removing duplication or reducing coupling in one specific area.
- A rushed change left code that still works but is now costly to maintain.

### When NOT to Use

- The code must change behavior, not just shape.
- The task is a full rewrite or redesign that goes beyond safe incremental steps.
- There is no way to observe or constrain the current behavior, and the risk is too high.
- The requested change is too broad for one session and should be split first.

## Inputs & Prerequisites

Before starting, the agent should gather:

- The code to refactor and its current public contract.
- The existing tests, or a plan to add characterization tests first.
- The behavioral boundaries that must not change: inputs, outputs, error behavior, side effects, and ordering where it matters.
- The specific smells or problems to address, with a narrow target.
- Any naming conventions, module structure, or patterns the codebase already uses.

If the behavior is not well covered by tests, the agent should treat that as the first problem, not a reason to proceed blindly.

## Step-by-Step Workflow

1. Define the current behavior. Identify the contract the code must keep: what it accepts, returns, raises, stores, sends, or logs.
2. Create or confirm characterization tests before changing implementation:
   - Capture existing behavior at the public boundary.
   - Include representative cases, edge cases, and failure paths where possible.
   - Treat these tests as the safety net for the refactor.
3. Pick a small target. Choose one smell, one function, one class, or one tangled block rather than a whole module at once.
4. Make the smallest safe step:
   - Rename for clarity if names are misleading.
   - Extract a helper when a block is large or cohesive.
   - Remove duplication when the same logic appears in multiple places.
   - Simplify conditionals, loops, or nesting when the structure is unnecessarily complex.
5. Verify after every step:
   - Run the characterization tests.
   - Check that the behavior at the boundary still matches.
   - Revert promptly if a step changes behavior unintentionally.
6. Keep each step reversible and understandable:
   - Avoid combining many unrelated changes in one move.
   - Prefer steps that a reviewer can explain in one sentence.
7. Address code smells in priority order:
   - Duplication that creates maintenance risk.
   - Deep nesting or confusing control flow.
   - Overly large functions or classes with unclear responsibility.
   - Excessive coupling or hidden dependencies.
8. Stop when the target is better and behavior is preserved:
   - Do not use the refactor as a pretext to redesign unrelated parts.
   - Defer improvements that are out of scope to a separate task.
9. Update tests if needed to reflect a cleaner structure, but not to change the observed behavior.
10. Summarize what changed, why, and what was kept constant.

## Output Format

Return a short Markdown summary containing, in this order:

- **Goal**: the specific structure or readability problem the refactor addressed.
- **Behavior Preserved**: the contract that stayed constant, with the boundaries that were checked.
- **Steps Taken**: the atomic changes in the order they were made.
- **Verification**: how behavior was checked, including tests run, added, or updated.
- **Remaining Notes**: any leftovers intentionally deferred and why.

If the agent modified files, include each file path and one brief note for each meaningful change. Keep the summary factual; do not claim elegance without evidence.

## Guardrails & Anti-Patterns

- Do not change behavior under the cover of refactoring without making that an explicit goal.
- Do not make multiple large, unrelated changes in one step.
- Do not remove tests or weaken assertions as part of cleanup.
- Do not refactor into a different design philosophy just because it is fashionable.
- Do not assume the existing behavior is correct; if the behavior itself looks wrong, stop and raise it as a separate issue.
- Do not expand scope until the current target is done and verified.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please apply the refactor-safely skill to the order processing function. It has grown into a long block with duplicated discount logic and nested conditionals. Add characterization tests first, then simplify it without changing how totals and errors are calculated.

### Expected Output Summary

A summary describing the created characterization tests, the small extraction and deduplication steps taken, and confirmation that the totals and error behavior stayed the same. The report should note which duplication was removed, what was renamed, and what was deliberately left alone because it was out of scope.

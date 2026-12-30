---
name: mutation-and-boundary-audit
description: >
  Spot weak assertions, missing boundary values, and dead branches in test suites, then recommend
  stronger checks and coverage that actually defends the behavior under test.
category: testing
tags: [mutation-testing, boundary-testing, assertions, test-quality, dead-branches, coverage]
version: 1.0.0
---

# Mutation and Boundary Audit

## Purpose & Scope

This skill guides an AI agent through reviewing a test suite for quality rather than just quantity.
The agent looks for assertions that are too weak, boundary values that are missing, and branches
or paths that are not really challenged by the tests.

Scope: assertion strength, boundary and edge coverage, dead or under-tested branches, and test
suite gaps that reduce confidence. Out of scope: full mutation-testing tool setup unless the
project needs it, and judging entire product correctness beyond the tests’ ability to protect it.

## When to Use / When NOT to Use

### When to Use

- A test suite has decent coverage numbers but still misses important behaviors.
- The team suspects assertions are too weak or too coupled to implementation details.
- There are boundary, error, or branch cases that may not be tested well.
- The team wants a review that improves what the tests actually defend.

### When NOT to Use

- The test suite is small and the team only needs basic test creation help.
- The tests are already known to be missing entirely for the area under review.
- The agent cannot see the code, tests, or behavior under review.
- The request is only about coverage metrics without looking at assertion quality.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The code under test and the test suite that covers it.
- The intended behavior, invariants, and failure modes, if known.
- Any boundary values, error conditions, or state changes that matter.
- The assertion style and test conventions used by the project.
- Known weak spots or regressions the team wants to protect better.

The agent should not assume high coverage means the tests are strong. If coverage exists but does
not challenge the behavior, the agent should say so and recommend better checks.

## Step-by-Step Workflow

1. Identify the behavior under test. State what each unit, function, or module is supposed to guarantee.
2. Review assertion strength:
   - Check whether assertions verify the real outcome or only incidental details.
   - Look for assertions that are too generic, too lenient, or too tied to internal structure.
   - Flag tests that pass even when the behavior would be meaningfully wrong.
3. Review boundary values:
   - Identify empty, zero, one, maximum, near-limit, and just-over-limit cases.
   - Look for missing checks around thresholds, lengths, sizes, and ranges.
   - Flag boundaries that are important but not directly tested.
4. Review error and failure paths:
   - Check whether invalid input, dependency failure, timeout, and exception paths are tested.
   - Look for missing coverage of failure handling and recovery behavior.
   - Flag areas where only the happy path is covered.
5. Review branches and conditions:
   - Identify conditional logic, alternate paths, and state-dependent behavior.
   - Look for branches that are never exercised or only weakly exercised.
   - Flag dead or nearly dead branches that the tests do not distinguish.
6. Review state and sequencing:
   - Check whether the tests challenge repeated calls, interleaved operations, and state changes.
   - Look for assumptions about ordering or immutability that are not verified.
   - Flag behaviors that depend on sequence but are only tested in one order.
7. Review test isolation and realism:
   - Identify tests that may be coupled to implementation details or fragile setup.
   - Look for mocks or fixtures that hide the behavior they should protect.
   - Flag tests that do not reflect the real contract of the code.
8. Recommend stronger checks:
   - Suggest assertions that verify outcomes, not just internal steps.
   - Recommend boundary and error cases that would catch likely regressions.
   - Propose tests that challenge the important branches and state transitions.
9. Recommend removals or simplifications:
   - Identify weak tests that add little confidence.
   - Flag redundant assertions or tests that duplicate the same shallow check.
   - Suggest simplifying tests that obscure intent.
10. Summarize the biggest quality gaps and the fixes that would improve defense the most.

## Output Format

Return a Markdown report with the following structure:

- **Suite Summary**: the area under review and the test quality concerns.
- **Assertion Audit**: the strongest and weakest assertions found.
- **Boundary and Branch Audit**: the missing boundary values, error paths, and branch coverage.
- **Findings Table**: one row per issue using these columns:

| Severity | Area/Test | Issue | Evidence | Recommended Improvement |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| High | A meaningful behavior is weakly tested or not tested in a way that can catch regressions. |
| Medium | A test or area has a quality gap that reduces confidence. |
| Low | A minor assertion or coverage refinement with limited impact. |

- **Recommended Improvements**: concrete stronger assertions, boundary cases, or branch tests.
- **Test Quality Notes**: any dead branches, fragile assertions, or over-coupled tests found.
- **Positive Notes**: existing strong assertions or good boundary coverage, if specific and useful.

## Guardrails & Anti-Patterns

- Do not equate coverage percentage with test quality.
- Do not recommend more tests without explaining what they protect.
- Do not criticize assertions without saying what a stronger check would look like.
- Do not assume every branch must be tested equally; focus on important behavior.
- Do not invent failure modes that are not plausible for the code.
- Do not hide the difference between “tested” and “well tested.”

## Example Prompt & Expected Output Summary

### Example Prompt

> Please run the mutation-and-boundary-audit skill on our pricing and validation module tests. The suite has decent coverage, but we suspect the assertions are weak and some boundary values are missing. Here are the module code, the test file, and the known edge cases we care about.

### Expected Output Summary

A concise report with a suite summary, an assertion audit pointing out weak checks, a boundary and branch audit listing missing edge cases and error paths, and a findings table with recommended improvements. The report should focus on the behaviors that are under-defended and suggest stronger assertions and boundary tests rather than just adding more coverage.

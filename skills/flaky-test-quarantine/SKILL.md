---
name: flaky-test-quarantine
description: >
  Isolate and diagnose non-deterministic tests caused by timing, shared state, or network order,
  then decide whether to quarantine, fix, or remove the test with evidence.
category: testing
tags: [flaky-test, quarantine, non-deterministic, timing, shared-state, isolation, diagnosis]
version: 1.0.0
---

# Flaky Test Quarantine

## Purpose & Scope

This skill guides an AI agent through separating unreliable tests from trustworthy ones and
figuring out why a test fails intermittently. The agent focuses on isolation, diagnosis, and a
clear decision about whether the test should be quarantined, repaired, or removed.

Scope: non-deterministic test failures, timing sensitivity, shared state, ordering dependence,
network or environment dependence, and quarantine decisions. Out of scope: rewriting the whole
test suite, guessing at failures without evidence, and treating every failure as a flaky test.

## When to Use / When NOT to Use

### When to Use

- A test fails intermittently in CI or locally and the team needs a structured response.
- There are repeated flakes that waste time and reduce confidence in the suite.
- The cause may be timing, shared resources, order dependence, or external dependency behavior.
- The team needs a decision on whether to isolate the test while it is investigated.

### When NOT to Use

- The test failure is deterministic and clearly a real bug or a broken assertion.
- There is no evidence of non-deterministic behavior.
- The test is unrelated to the codebase or run environment the agent can reason about.
- The request is to ignore all failures without investigating the cause.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The failing test or tests and the failure patterns observed.
- Run logs, CI output, or local failure samples, if available.
- The test setup, teardown, fixtures, and any shared resources it uses.
- The environment, timing, parallelism, and ordering assumptions in the run.
- Any known dependencies on clocks, networks, files, databases, or other services.

The agent should not assume a test is flaky just because it failed once. If the failure pattern is
not reproducible or not understood, the agent should say so and avoid premature conclusions.

## Step-by-Step Workflow

1. Describe the flake. State what fails, how often it seems to happen, and under what conditions.
2. Check reproducibility:
   - Identify whether the failure can be reproduced locally or in a controlled run.
   - Note whether it appears only under parallelism, load, or specific ordering.
   - Distinguish a genuine flake from a one-off environment problem.
3. Inspect setup and teardown:
   - Look for incomplete cleanup, leaked state, or dependencies on prior test runs.
   - Identify shared databases, files, processes, or global state.
   - Flag tests that assume a clean world when they do not ensure one.
4. Inspect timing assumptions:
   - Look for sleeps, retries, race-prone waits, or assumptions about order of completion.
   - Identify dependencies on wall-clock timing or execution order.
   - Flag tests that may pass only because a delay happened to be enough.
5. Inspect external dependencies:
   - Look for reliance on network calls, external services, clocks, or unavailable resources.
   - Identify behavior that may change between runs or environments.
   - Flag tests that are sensitive to external availability or latency.
6. Inspect ordering and parallelism:
   - Determine whether the test result changes when run alone versus in a suite.
   - Look for side effects that affect later tests or earlier setup.
   - Flag shared mutable state that makes order matter.
7. Classify the likely cause:
   - Separate timing problems, shared-state problems, environmental problems, and genuine test bugs.
   - Tie the classification to evidence rather than a guess.
   - Note where more than one cause may be present.
8. Decide quarantine suitability:
   - If the test is unreliable and blocking confidence, consider quarantining it.
   - If the test is low value or too fragile to keep, consider removal or rewrite.
   - If the cause is clear and fixable, prefer repair over isolation.
9. Define the quarantine or fix plan:
   - For quarantine, specify how the test is isolated, tracked, and re-enabled.
   - For fix, identify the smallest change that removes the non-determinism.
   - For removal, note why the test is not worth keeping.
10. Summarize the decision, the cause, and the next action.

## Output Format

Return a Markdown report with the following structure:

- **Test Summary**: the failing test or suite area and the observed flake pattern.
- **Reproducibility Notes**: whether the failure is reproducible and under what conditions.
- **Cause Analysis**: the likely cause or causes, with the evidence for each.
- **Findings Table**: one row per issue using these columns:

| Severity | Test/Area | Issue | Evidence | Recommended Action |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| High | The test is unreliable enough to undermine confidence or block work. |
| Medium | The test has a likely source of non-determinism that should be addressed. |
| Low | A minor fragility or cleanup improvement with limited impact. |

- **Decision**: quarantine, fix, or remove, with the reason.
- **Action Plan**: the concrete steps for isolation, repair, or removal.
- **Verification Plan**: how to confirm the issue is resolved or no longer 재현되는.

## Guardrails & Anti-Patterns

- Do not label a test flaky without evidence of non-deterministic behavior.
- Do not quarantine a test forever without a plan to revisit it.
- Do not remove a valuable test just because it is hard to fix immediately.
- Do not invent timing or ordering problems that are not supported by the run behavior.
- Do not treat a one-off environment issue as proof of a test flaw.
- Do not hide uncertainty; say when the cause is still unclear.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the flaky-test-quarantine skill on a test that fails about one run in five in CI but passes locally most of the time. It involves a background worker and a short wait. Here are the test code, the CI failure logs, and the suite’s parallelism setup.

### Expected Output Summary

A concise report with a test summary, reproducibility notes, a likely cause analysis pointing to timing or shared-state sensitivity, a findings table with the recommended action, and a decision on whether to quarantine, fix, or remove the test. The verification plan should describe how to confirm the flake is reduced or eliminated.

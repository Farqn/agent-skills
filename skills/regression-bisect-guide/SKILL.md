---
name: regression-bisect-guide
description: >
  Isolate a regression commit using a minimal repro, git bisect, and a clean verification script,
  so the change that introduced the bug can be identified efficiently and reliably.
category: debugging
tags: [regression, git-bisect, bisect, repro, verification, debugging, isolation]
version: 1.0.0
---

# Regression Bisect Guide

## Purpose & Scope

This skill guides an AI agent through finding the commit that introduced a regression. The agent
focuses on building a minimal reproduction, defining a clean verification step, and using bisect
in a disciplined way so the result is trustworthy.

Scope: regression isolation, minimal repro creation, verification script design, and bisect
execution. Out of scope: fixing the bug itself, full test design for unrelated areas, and
guessing the cause without a reproducible check.

## When to Use / When NOT to Use

### When to Use

- A behavior that used to work has regressed and the cause is not yet identified.
- The codebase has a commit history that can be searched for the introduction point.
- There is a way to verify whether the bug is present or absent.
- The team wants a systematic way to narrow the fault to a specific change.

### When NOT to Use

- The bug is not reproducible in a way that can be verified.
- There is no commit history or the history is not usable for bisect.
- The issue is not a regression but a new feature or an always-present behavior.
- The verification step would be too slow, noisy, or ambiguous to use for bisect.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The regression symptom and the expected behavior.
- A way to reproduce the issue, even if it is not yet minimal.
- The commit range or history context that may contain the regression.
- The verification method, such as a test, script, or observable output.
- Any environment, dependency, or data constraints that affect reproducibility.

The agent should not start bisecting until the verification step is reliable. If the bug is hard
to reproduce, the agent should first improve reproducibility rather than bisect blindly.

## Step-by-Step Workflow

1. State the regression clearly. Describe what changed from working to broken and how the broken behavior appears.
2. Build or improve the reproduction:
   - Reduce the steps, inputs, or setup needed to trigger the bug.
   - Remove unrelated noise so the signal is easier to verify.
   - Keep the repro as small as practical while still being dependable.
3. Define a clean verification step:
   - Create a test, script, or observable check that returns success when the bug is absent and failure when present.
   - Make the check unambiguous and repeatable.
   - Avoid verification steps that depend on human interpretation during bisect.
4. Confirm the verification step at known points:
   - Check that the step detects the bug at a commit where the bug is present.
   - Check that the step passes at a commit where the bug is absent, if one is known.
   - Adjust the repro or check if the result is inconsistent.
5. Choose the bisect range:
   - Identify the last known good state and the first known bad state.
   - Narrow the range as much as possible before starting.
   - Exclude unrelated experiments or merges that would confuse the search.
6. Run bisect with discipline:
   - Use the verification step to classify each commit as good or bad.
   - Keep the classification consistent and based on the check, not on guesswork.
   - Record the result of each step.
7. Watch for pitfalls:
   - Watch for build failures, missing dependencies, or environmental changes between commits.
   - Be careful with commits that change the verification step itself.
   - Avoid assuming a commit is the cause just because it is the midpoint.
8. Isolate the introducing commit:
   - Narrow down to the commit that first introduces the bad behavior.
   - Confirm the result with the verification step.
   - Note any ambiguity if the result is not clean.
9. Document the context:
   - Explain what the introducing commit changed.
   - Link the regression to the behavior or condition it affected.
   - Note any related changes that may also be relevant.
10. Finish with the commit, the evidence, and any follow-up work needed.

## Output Format

Return a Markdown report with the following structure:

- **Regression Summary**: the symptom, the expected behavior, and the bisect goal.
- **Repro and Verification**: the minimal reproduction and the verification step used.
- **Bisect Range**: the good and bad bounds and any narrowing steps.
- **Bisect Result**: the commit identified as the introduction point, with the evidence.
- **Findings Table**: one row per issue or observation using these columns:

| Step/Commit | Observation | Classification | Notes |

- **Follow-Up**: any next actions, such as fixing the regression or investigating related changes.

## Guardrails & Anti-Patterns

- Do not bisect with a verification step that is unreliable or subjective.
- Do not assume the midpoint commit is the cause without evidence.
- Do not let build or environment issues masquerade as the regression.
- Do not skip confirming that the check behaves correctly at good and bad points.
- Do not ignore commits that change the test, script, or environment.
- Do not hide uncertainty; say when the result is not clean.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the regression-bisect-guide skill to find the commit that introduced a failing checkout behavior. The bug appears after a certain range of commits and can be reproduced with a short script that returns exit code 0 when the bug is absent and 1 when present. Here is the symptom, the repro script, and the approximate good and bad bounds.

### Expected Output Summary

A concise report with a regression summary, the minimal repro and verification step, the bisect range, the identified introducing commit, and a short findings table showing the classification steps. The report should explain why that commit is the likely introduction point and note any follow-up work needed to confirm or fix the regression.

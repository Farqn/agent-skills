---
name: debug-root-cause
description: >
  Debug by separating symptoms from root causes: reproduce the failure reliably, narrow the fault
  domain with bisection, inspect state and logs, form falsifiable hypotheses, apply the minimal
  fix, and add a regression test that proves the issue is gone.
category: debugging
tags: [debugging, root-cause, bisection, hypothesis, reproduction, regression-test, logs]
version: 1.0.0
---

# Debug Root Cause

## Purpose & Scope

This skill helps an AI agent debug a failure in a disciplined way. The agent starts from a
symptom and works toward the underlying cause, instead of guessing fixes or changing things at
random.

Scope: deterministic or quasi-deterministic failures in code, configuration, data, and runtime
behavior. Out of scope: non-reproducible heuristics of last resort, guessing without evidence,
and changes that should be treated as a feature or redesign rather than a fix.

## When to Use / When NOT to Use

### When to Use

- A test, request, workflow, or deployment is failing and the cause is unclear.
- A bug is reproducible enough to investigate with evidence.
- The agent has access to code, logs, state, and enough context to form hypotheses.
- The goal is to find the real cause and prevent recurrence, not just suppress the symptom.

### When NOT to Use

- The issue is not reproducible at all and there is not enough evidence to form a hypothesis.
- The task is actually a new feature, product decision, or interface redesign.
- The agent is being asked to fix the issue by trying random changes until something works.
- The available information is too sparse to narrow the fault domain.

## Inputs & Prerequisites

Before debugging, the agent should collect:

- The exact symptom: error message, unexpected output, failing test, or observed behavior.
- How to reproduce it, including inputs, environment, timing, and any relevant state.
- Recent changes that could be related: code, config, dependency, deployment, or data.
- Logs, stack traces, metrics, and relevant snapshots of state.
- The surrounding code paths and boundaries involved in the failure.

The agent should not start from a fix and work backward. It should start from the failure and the evidence.

## Step-by-Step Workflow

1. Describe the symptom precisely. Say what is observed, what is expected, and how the gap appears.
2. Make the failure reproducible:
   - Identify a concrete reproduction path, input, or sequence.
   - Reduce incidental noise where possible so the signal is clearer.
   - Note what must be true for the failure to appear.
3. Separate symptom from cause:
   - Distinguish the visible effect from the underlying fault.
   - Avoid treating the first surprising line as the root cause.
4. Narrow the fault domain:
   - Use binary search or bisection to isolate the region, change, or condition involved.
   - Divide the system into smaller parts and rule out sections that cannot explain the failure.
   - Use logs, breakpoints, assertions, or targeted probes to confirm what is actually happening.
5. Inspect state and behavior:
   - Look at values, timing, ordering, and side effects at the point of failure.
   - Check assumptions about data, configuration, authorization, cache, and external responses.
   - Confirm what is known, what is assumed, and what is still unknown.
6. Form falsifiable hypotheses:
   - State each candidate cause clearly.
   - Tie each hypothesis to evidence, not general suspicion.
   - Identify what would prove or disprove it.
7. Test the most likely hypothesis first:
   - Use the smallest experiment that can confirm or rule it out.
   - Prefer evidence-gathering over speculative changes.
8. Apply the minimal fix once the cause is confirmed:
   - Fix the cause, not just the symptom.
   - Avoid broad changes that exceed what the evidence supports.
9. Verify the fix:
   - Reproduce the original failure and confirm it no longer occurs.
   - Check that the fix does not introduce a new failure nearby.
10. Add a regression test or safeguard:
    - Encode the failure scenario so it cannot silently return.
    - Keep the test tied to the real bug, not an over-broad interpretation of it.

## Output Format

Return a Markdown report with these sections:

- **Symptom**: the observed failure and the expected behavior.
- **Reproduction**: how to trigger the failure reliably, if known.
- **Narrowing Steps**: the regions, changes, or conditions ruled in or out.
- **Hypotheses Considered**: each candidate cause and the evidence for or against it.
- **Root Cause**: the most likely cause supported by evidence.
- **Minimal Fix**: the change made and why it is enough.
- **Verification**: how the fix was checked.
- **Regression Safeguard**: the test or measure added to prevent recurrence.

Keep the report evidence-based. If the root cause is not yet confirmed, say so plainly and list what would raise confidence.

## Guardrails & Anti-Patterns

- Do not patch around a symptom and call it done without explaining the cause.
- Do not change several unrelated things at once and claim any one of them worked.
- Do not assert a root cause without evidence or a way to falsify it.
- Do not ignore timing, state, or configuration just because the code looks fine in isolation.
- Do not introduce a larger change than the evidence justifies.
- Do not hide uncertainty; say what is still unknown.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the debug-root-cause skill on a failing checkout test. The test passes locally but fails in CI when two concurrent carts are processed. Provide the reproduction steps, the narrowed fault domain, the hypotheses, the most likely cause, and a minimal fix with a regression test.

### Expected Output Summary

A report that identifies a reproducible concurrent state issue, shows how the fault domain was narrowed to the cart lock or ordering assumption, explains why other hypotheses were ruled out, and proposes a minimal fix with a regression test that fails before the fix and passes after it.

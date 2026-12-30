---
name: error-handling-reviewer
description: >
  Review error handling paths for swallowed exceptions, overly broad catch blocks, leaked
  stack traces and internals, missing timeouts and retries with backoff, inconsistent error
  envelopes, and poor diagnostic context, then return concrete improvements.
category: review
tags: [error-handling, exceptions, review, observability, retries, backoff, error-envelope, diagnostics]
version: 1.0.0
---

# Error Handling Reviewer

## Purpose & Scope

This skill guides an AI agent through reviewing how code handles failure. The agent looks for
errors that are hidden, mishandled, over-catching, or poorly reported, and for missing resilience
where the system should expect failure.

Scope: try/catch and error propagation paths, logging and diagnostics, retry and timeout logic,
error envelope consistency, exposed internals, and silent failure patterns. Out of scope: full
application correctness review, complete distributed systems design, and judging business policy
unless the error handling itself is the issue.

## When to Use / When NOT to Use

### When to Use

- A service, module, or integration has unstable behavior, confusing failures, or hard-to-debug errors.
- The code catches errors broadly, swallows them, or exposes too much internal detail.
- The team wants to improve retry, timeout, backoff, or error reporting behavior around a boundary.
- A review is looking at an API, client, worker, or pipeline and error handling is part of the risk.

### When NOT to Use

- The code has no meaningful error paths to review, or the error behavior is trivial and stable.
- The real issue is business logic correctness with no error-handling angle.
- There is no code, diff, or behavior to review in the error paths.
- The request is only about styling, naming, or refactoring with no error behavior concern.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The code or diff containing the error-handling paths under review.
- The boundaries involved: HTTP clients, databases, queues, file I/O, external services, or subprocesses.
- The intended behavior on failure: what should be retried, what should fail fast, and what should be surfaced.
- The existing logging, error reporting, and retry conventions used by the project.
- Any known failure patterns, incidents, or customer-visible symptoms connected to the code.

The agent should not assume all failures are recoverable, or that all failures should be retried.
If the intended failure behavior is unclear, the agent should ask or flag that before recommending a change.

## Step-by-Step Workflow

1. Map the error paths. Identify where errors can originate and where they go after being raised.
2. Check for swallowed errors:
   - Look for catch blocks that hide failures without logging, surfacing, or handling them.
   - Identify empty catches, overly silent fallbacks, and error paths that pretend success.
   - Flag cases where a swallowed error would make a real failure invisible.
3. Check catch scope and specificity:
   - Look for overly broad catches that intercept more than intended.
   - Identify catches that blur different failure modes into one handling path.
   - Note where catching a broad exception hides a genuine control flow or bug signal.
4. Check retry and timeout behavior:
   - Identify missing timeouts where the system waits indefinitely on a dependency.
   - Look for retries without backoff, jitter, or a clear limit.
   - Flag retries applied to non-idempotent operations without a reason.
5. Check backoff and resilience shape:
   - Review whether retry logic distinguishes transient failures from permanent ones.
   - Look for retry storms, tight retry loops, or repeated hammering of a failing dependency.
   - Note where a circuit breaker, rate-limit awareness, or graceful degradation would help.
6. Check error envelopes and reporting consistency:
   - Identify inconsistent error shapes across endpoints, clients, or services.
   - Look for internal details, stack traces, or raw low-level errors leaking to callers.
   - Flag error messages that are either too vague to act on or too internal to expose.
7. Check diagnostic context:
   - Review whether errors carry enough context to diagnose the failure.
   - Look for missing operation context, relevant ids, or state that would help later analysis.
   - Flag cases where the log or error output makes the failure harder to trace.
8. Check propagation and boundary behavior:
   - Identify whether errors are transformed correctly at boundaries.
   - Look for mismatches between internal error models and external error reporting.
   - Note where the outermost handling layer is missing or inconsistent.
9. Check failure-mode assumptions:
   - Review whether the code assumes success, availability, or ordering without handling the opposite case.
   - Look for missing fallbacks where a fallback is expected.
   - Flag places where a partial failure is treated as a total success.
10. Summarize the highest-impact fixes first: the errors that are hidden, unsafe, or leaking, then the resilience and clarity improvements.

## Output Format

Return a Markdown review with the following structure:

- **Scope Summary**: the code area and boundaries under review.
- **Findings Table**: one row per issue using these columns:

| Severity | Location | Issue | Evidence | Suggested Fix |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| Critical | Error handling hides a serious failure, leaks dangerous internals, or creates unsafe retry behavior. |
| High | Error handling is fragile, inconsistent, or likely to cause bad behavior under failure. |
| Medium | Error handling is workable but unclear, noisy, or incomplete. |
| Low | A readability or consistency improvement with limited direct risk. |

- **Fix Notes**: for each High and Critical issue, describe the concrete change, such as narrowing the catch, adding a timeout, adjusting retry backoff, or standardizing the error envelope.
- **Propagation Notes**: call out boundaries where error shapes should be normalized or kept separate.
- **Positive Notes**: mention error-handling patterns already done well, if they are specific and useful.

## Guardrails & Anti-Patterns

- Do not recommend retrying every failure. Distinguish transient and non-transient causes.
- Do not suggest removing all catching or all logging in the name of simplicity.
- Do not assume stack traces are always helpful to expose. Keep the review tied to context and audience.
- Do not invent bugs from a single catch block. Tie the concern to behavior and risk.
- Do not treat vague error messages as harmless if they would make debugging harder in practice.
- Do not hide uncertainty. If the intended failure behavior is unclear, say so before recommending a change.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please run the error-handling-reviewer skill on our payment client module. It calls an external billing API, has a broad catch block around the call, no timeout, and returns generic 500 errors to the caller. Here is the module and the current retry logic.

### Expected Output Summary

A concise review starting with the scope summary, then a findings table sorted by severity. The top items should be concrete: for example, a broad catch that hides specific failure modes, a missing timeout on the external call, retry logic without backoff or limits, and an error response that leaks too little context to diagnose. Each High or Critical finding should include a concrete fix. The propagation notes should say how the module should translate external failures into a clearer error envelope.

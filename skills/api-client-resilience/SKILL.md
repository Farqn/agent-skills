---
name: api-client-resilience
description: >
  Design and review outbound HTTP and SDK clients for timeouts, exponential backoff with
  jitter, idempotency keys, circuit breakers, rate-limit header handling, and graceful
  degradation so calls fail predictably and recover safely.
category: performance
tags: [client, HTTP, resilience, backoff, idempotency, circuit-breaker, rate-limit, timeouts, degradation]
version: 1.0.0
---

# API Client Resilience

## Purpose & Scope

This skill guides an AI agent through designing or reviewing an outbound client that calls
another service over HTTP or an SDK. The agent focuses on how the client behaves when the remote
service is slow, overloaded, unavailable, or rate-limited.

Scope: timeouts, retries, backoff, jitter, idempotency, circuit breaking, rate-limit handling,
error classification, and graceful degradation. Out of scope: the remote service's internal
design, full platform architecture, and performance tuning of the client's own in-process logic
unless it directly affects remote-call resilience.

## When to Use / When NOT to Use

### When to Use

- A client calls an external API and the team wants it to fail safely and recover predictably.
- The client has no timeouts, retries, or backoff, or the current behavior causes retry storms.
- The service is rate-limited, flaky, or occasionally unavailable and the client needs better behavior.
- A review is looking at an integration and the failure behavior matters as much as the happy path.

### When NOT to Use

- The client is only calling a fully trusted local component with no real remote failure mode.
- There is no client code, call pattern, or integration to review.
- The real problem is the remote service itself and the client cannot change the outcome alone.
- The request is only about building a client that ignores failure behavior.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The client code, SDK usage, or call pattern under review.
- The kind of remote service: REST API, GraphQL endpoint, SDK-based service, or message-based integration.
- The current timeout, retry, and error-handling behavior, if any.
- Whether calls are idempotent or have side effects that must be protected.
- Any rate-limit, quota, or availability behavior already observed or documented.

The agent should not assume all remote failures are transient. If the distinction between transient
and permanent failure is unclear, the agent should flag that before recommending retry or backoff.

## Step-by-Step Workflow

1. Identify the call patterns. List the endpoints, SDK methods, or operations the client uses and what they do.
2. Classify the operations:
   - Read-like calls that are generally safe to retry.
   - Write-like calls that need idempotency or careful duplicate handling.
   - Calls that are expensive, rate-limited, or likely to fail under load.
3. Set timeout expectations:
   - Define what "too slow" means for each call or class of call.
   - Avoid open-ended waits on remote dependencies.
   - Separate connection, read, and write timeout concerns where the client exposes them.
4. Design retry behavior:
   - Retry only the failures that are likely to be transient.
   - Avoid retrying without a limit, a condition, or a purpose.
   - Distinguish network errors, server errors, and client errors appropriately.
5. Add backoff and jitter:
   - Use increasing delays between retries instead of immediate hammering.
   - Add jitter to reduce synchronization and retry storms.
   - Keep backoff tied to the operation's cost and the service's likely recovery time.
6. Handle idempotency:
   - Identify operations that must not be duplicated unintentionally.
   - Use idempotent keys, deduplication, or safe retry semantics where the service supports them.
   - Flag write operations that are not safe to retry without extra protection.
7. Handle rate limits:
   - Recognize 429 responses and Retry-After or equivalent signals where present.
   - Respect the indicated wait time instead of retrying aggressively.
   - Plan for throttling, queueing, or shedding load when the limit is sustained.
8. Consider circuit breaking or failure budgeting:
   - Identify when repeated failures should pause calls rather than keep trying.
   - Define a failure threshold or recovery behavior for an unhealthy dependency.
   - Decide what the client should do while the remote service is down.
9. Plan graceful degradation:
   - Decide what the system can do when the remote call fails or is too slow.
   - Use fallbacks, cached data, reduced functionality, or clear error reporting where appropriate.
   - Avoid silent success or partial success that would mislead callers.
10. Review observability:
    - Ensure the client reports retries, timeouts, rate-limit hits, and failures in a way that can be debugged.
    - Keep the failure signals distinguishable enough to act on.
    - Flag missing context that would make incidents harder to diagnose.

## Output Format

Return a Markdown review or design note with the following structure:

- **Client Summary**: the client, the remote service, and the call pattern under review.
- **Operation Classification**: which calls are read-like, write-like, idempotent, or sensitive.
- **Findings Table**: one row per issue using these columns:

| Severity | Operation | Issue | Evidence | Suggested Fix |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| Critical | The client can hang, duplicate effects, or overload a remote service under failure. |
| High | The client has risky retry, timeout, or rate-limit behavior in a realistic failure scenario. |
| Medium | The client is functional but missing resilience or clarity that would help in production. |
| Low | A refinement with limited direct failure impact. |

- **Resilience Recommendations**: for each High and Critical issue, describe the concrete change, such as adding a timeout, introducing backoff with jitter, using idempotency keys, or respecting Retry-After.
- **Degradation Plan**: what the client should do when the remote service is unavailable or throttled.
- **Observability Notes**: which signals should be logged or measured to make failures debuggable.

## Guardrails & Anti-Patterns

- Do not recommend retrying all failures the same way.
- Do not add aggressive retries to non-idempotent operations without a clear protection plan.
- Do not treat rate-limit responses as ordinary errors. Respect the service's signals.
- Do not assume a timeout is unnecessary because the remote service is usually fast.
- Do not hide failure behavior behind vague "make it resilient" advice.
- Do not claim a client is safe under load without describing the failure modes it handles.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please apply the api-client-resilience skill to our webhook sender client. It calls an external delivery API, has no timeout, retries immediately on failure, and does not handle 429 responses. Some deliveries are idempotent, some are not. Here is the client code and the API behavior notes.

### Expected Output Summary

A concise review starting with a client summary and operation classification, then a findings table sorted by severity. The top items should be concrete: for example, a missing timeout, immediate retries that risk a storm, non-idempotent sends that need protection before retry, and 429 handling that should respect Retry-After. Each High or Critical recommendation should be specific, and the degradation plan should say how the client should behave when the delivery API is throttled or down.

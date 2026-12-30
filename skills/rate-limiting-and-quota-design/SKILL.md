---
name: rate-limiting-and-quota-design
description: >
  Design token-bucket and sliding-window rate limiters, burst handling, and retry feedback so
  limits protect the system without being unfair, opaque, or easy to bypass.
category: engineering
tags: [rate-limiting, quota, token-bucket, sliding-window, burst, throttling, backpressure]
version: 1.0.0
---

# Rate Limiting and Quota Design

## Purpose & Scope

This skill guides an AI agent through designing rate limits and quotas that protect a service or
API without frustrating legitimate use or hiding the real limits from callers. The agent focuses
on the limiter shape, burst behavior, quota scope, and the signals given back to clients.

Scope: rate-limiting algorithms, bucket and window design, burst handling, quota scoping, retry
and backoff feedback, and fairness vs. protection trade-offs. Out of scope: full pricing or billing
design, and complete multi-tenant platform policy unless it directly affects the rate limit design.

## When to Use / When NOT to Use

### When to Use

- A service needs protection from overload, abuse, or accidental heavy usage.
- The team wants a limit design that is predictable and explainable.
- Current limits are too loose, too strict, or applied in a way that feels arbitrary.
- The API or service should give callers useful feedback when they are limited.

### When NOT to Use

- The service does not need rate limiting or quota enforcement.
- The issue is only about authentication or authorization without a usage-control angle.
- The agent cannot define the scope, traffic, or enforcement point for the limit.
- The request is to block all traffic without a sensible limit model.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The service, endpoint, or operation to be limited.
- The traffic patterns, expected peaks, and harmful usage scenarios.
- The entities to limit, such as users, keys, IPs, tenants, or endpoints.
- The desired protection goals and any fairness or priority concerns.
- The existing limit behavior, error responses, and client feedback, if any.

The agent should not assume a single global limit is always the right answer. If the service has
different traffic classes or priorities, the agent should reflect that in the design.

## Step-by-Step Workflow

1. Define the protection goal. State what the limit should prevent, such as overload, abuse, cost explosion, or unfair resource use.
2. Choose the limit scope:
   - Decide what is being limited: per user, per key, per endpoint, per IP, or per tenant.
   - Match the scope to the threat model and the service architecture.
   - Flag scopes that are too broad or too narrow for the goal.
3. Choose the algorithm:
   - Compare token bucket, sliding window, fixed window, and other common limiter shapes.
   - Select the shape that matches the desired burst and smoothness behavior.
   - Avoid picking an algorithm only because it is familiar.
4. Design burst handling:
   - Decide how much short-term burst the service should allow.
   - Balance responsiveness for normal use against protection from spikes.
   - Flag burst settings that are too generous or too restrictive.
5. Design quota and ceilings:
   - Separate sustained rate limits from absolute quotas or caps.
   - Use quotas to bound total usage over a longer window when needed.
   - Note where a quota prevents slow but continuous overuse.
6. Design enforcement points:
   - Identify where the limit should be applied: edge, gateway, service, or resource layer.
   - Consider where enforcement is most effective and most measurable.
   - Flag enforcement that can be bypassed or that is too deep to protect the system.
7. Design client feedback:
   - Decide how the service tells callers they are limited.
   - Include clear status codes, retry guidance, and headers or messages where appropriate.
   - Avoid silent failures that make limits confusing.
8. Design retry and backoff alignment:
   - Make sure limited clients can back off rather than retry aggressively.
   - Align limit responses with the service’s retry and backoff expectations.
   - Flag limit designs that encourage retry storms.
9. Review fairness and priority:
   - Consider whether some callers or traffic classes need different treatment.
   - Balance fairness, protection, and operational simplicity.
   - Flag designs that are too rigid for the real traffic mix.
10. Review observability and tuning:
    - Ensure limit hits, rejections, and usage patterns are visible.
    - Plan how the team will tune limits based on real behavior.
    - Flag blind limits that cannot be adjusted with evidence.

## Output Format

Return a Markdown design note with the following structure:

- **Protection Goal**: what the limit is meant to prevent.
- **Scope and Algorithm**: the entities being limited and the chosen limiter shape.
- **Limit Table**: one row per limit using these columns:

| Scope | Algorithm | Rate / Window | Burst | Quota / Ceiling | Feedback to Client |

- **Enforcement Notes**: where limits are applied and why that point was chosen.
- **Client Feedback Notes**: how limit responses help callers back off and retry correctly.
- **Observability Notes**: what should be measured to tune the limits.
- **Open Questions**: any unresolved scope, fairness, or tuning decisions.

Keep the design tied to the service’s real traffic and protection needs. If a limit is too tight or too loose, say what would make it more sensible.

## Guardrails & Anti-Patterns

- Do not apply one limit everywhere without considering different traffic classes.
- Do not design limits that silently fail or give no retry guidance.
- Do not ignore burst behavior; some services need controlled bursting.
- Do not make limits so strict that legitimate use is blocked unnecessarily.
- Do not place enforcement where it can be bypassed or where it cannot protect the system.
- Do not hide the tuning process; limits should be adjustable with evidence.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the rate-limiting-and-quota-design skill to design limits for a public API. We want to protect the service from heavy scrapers, allow reasonable burst for normal clients, and give clear feedback when limits are hit. Here are the endpoints, the expected traffic patterns, and the client types we need to separate.

### Expected Output Summary

A concise design note with a protection goal, a scope and algorithm choice, a limit table separating client types and endpoints, enforcement notes on where limits apply, client feedback guidance for limit responses, and observability notes for tuning. The design should allow controlled burst for legitimate traffic while still protecting the service from abusive or accidental overload.

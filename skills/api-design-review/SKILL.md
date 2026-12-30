---
name: api-design-review
description: >
  Review REST and GraphQL API design for resource naming, HTTP verbs and status codes,
  idempotency, pagination, rate limiting, input validation, error envelopes, versioning,
  and backward compatibility, then return concrete design recommendations.
category: review
tags: [api, REST, GraphQL, HTTP, design, pagination, versioning, idempotency]
version: 1.0.0
---

# API Design Review

## Purpose & Scope

This skill helps an AI agent review the design of an API surface, not just its implementation.
The agent evaluates whether the API is consistent, predictable, safe to use, and easy to evolve.
It applies to REST endpoints, GraphQL schemas, gRPC service definitions when they map to an
external contract, and the surrounding conventions that shape client use.

Scope: route design, method choice, status codes, request and response shapes, validation
boundaries, pagination and filtering design, error reporting, versioning strategy, and
compatibility risk. Out of scope: full Business logic review, deep performance tuning, and
adoption of a specific vendor product unless the design itself forces that choice.

## When to Use / When NOT to Use

### When to Use

- Designing or revising a new public or internal API.
- Auditing an existing API before adding breaking changes or a new major version.
- Reviewing after a framework, gateway, or schema tooling change that affects contracts.
- Preparing a contract for external consumers, mobile clients, or third-party integration.

### When NOT to Use

- The work is purely internal plumbing with no stable contract worth reviewing yet.
- The request is only about implementation performance, deployment, or log formatting.
- The agent has no access to the routes, schemas, request/response examples, or contract docs.
- The goal is to copy an existing API without evaluating whether its design choices make sense.

## Inputs & Prerequisites

Before reviewing, the agent should gather:

- The routes, endpoints, or GraphQL operations being reviewed, with their methods and paths.
- Representative request and response examples, including success and error cases.
- Input validation rules, schema definitions, and any coercion or casting behavior.
- Pagination, filtering, sorting, and rate-limit design, if any.
- Versioning approach: URL path, header, query parameter, or schema evolution strategy.
- Authentication and authorization boundaries relevant to the API, especially where different callers have different access.
- Any client-facing documentation or contract tests that show intended use.

The agent should not assume semantic meaning from a path or field name alone. If a naming choice is ambiguous, it should ask or note the ambiguity instead of inventing intent.

## Step-by-Step Workflow

1. Inventory the API surface. List resources, operations, and the relationships between them.
2. Evaluate resource naming:
   - Use nouns for resources, avoid verbs in paths where a method already expresses the action.
   - Keep names consistent, plural where appropriate, and predictable across collections and singletons.
   - Avoid deep nesting that implies a fragile hierarchy.
3. Check HTTP verb and status code usage:
   - Confirm methods match the intended action: create, read, update, delete, and side-effect semantics.
   - Confirm status codes reflect outcome: success, client error, server error, and redirection where appropriate.
   - Watch for overloaded 200 responses that hide failure, or 500 responses used for client mistakes.
4. Assess idempotency and safety:
   - Identify which operations should be idempotent and whether repeated requests are safe.
   - Look for creation paths that can produce duplicates without safeguards.
   - Check whether retries, webhooks, and client synchronization behave predictably.
5. Review pagination, filtering, and sorting:
   - Prefer explicit pagination over unbounded result sets.
   - Compare offset-based pagination with keyset or cursor options and note trade-offs.
   - Check that filters and sorts do not leak data or create inconsistent ordering.
6. Check input validation and schema discipline:
   - Look for clear request schemas, typed fields, and explicit constraints.
   - Identify missing validation, overly permissive acceptance, and silent coercion.
   - Note where validation lives and whether the same rules apply across entry points.
7. Evaluate error handling and envelopes:
   - Confirm errors are consistent in shape and include useful, non-leaking detail.
   - Prefer stable error codes or error identities clients can act on.
   - Avoid exposing internal stack traces, DB errors, or infrastructure details by default.
8. Examine versioning and backward compatibility:
   - Clarify how changes are versioned and how consumers migrate.
   - Identify breaking changes hiding behind small compatibility notes.
   - Recommend additive changes where possible and deprecation paths for removals.
9. Review rate limiting, throttling, and abuse resistance:
   - Check whether limits are defined, documented, and enforced at a sensible boundary.
   - Watch for endpoints that invite scraping, brute force, or expensive unbounded queries.
10. Summarize the design risk profile and list the highest-impact changes first.

## Output Format

Return a Markdown report using these sections:

- **Summary**: one short paragraph on overall API design health and the main themes.
- **Design Checklist**: a concise table with these columns:

| Area | Current State | Issue | Recommendation |

- **Verb and Status Code Notes**: call out specific mismatches or inconsistent patterns.
- **Compatibility Notes**: list changes that would break existing clients and safer alternatives.
- **Priority Recommendations**: up to five concrete changes, ranked by impact and ease.

Each recommendation should include the endpoint, operation, or schema element it affects and the reason for the change. Avoid vague praise or generic advice like "make it cleaner."

## Guardrails & Anti-Patterns

- Do not label a design bad simply because it differs from a trend. Explain the trade-off.
- Do not invent client behavior or usage patterns the agent has not seen.
- Do not recommend removing validation or access checks for convenience.
- Do not treat GraphQL as automatically better or worse than REST; evaluate the actual contract.
- Do not suggest breaking changes without also offering a migration or deprecation path.
- Do not ignore backward compatibility concerns in favor of an idealized redesign.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please review the api-design-review skill for our public REST API. Here are the current routes, two example responses, our pagination approach, and the error envelope we return. We are considering a GraphQL layer next to it. Point out the design risks and the first changes worth making.

### Expected Output Summary

A focused report that starts with a short summary, then a design checklist covering naming, verbs, status codes, pagination, validation, error handling, and versioning. The top recommendations should be specific: for example, replace unbounded collection responses with cursor pagination, standardize a single error envelope, and add an idempotency key for the create-order endpoint. The output should explain why each change matters and what breakage to avoid.

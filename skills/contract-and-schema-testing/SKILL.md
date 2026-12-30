---
name: contract-and-schema-testing
description: >
  Validate OpenAPI, JSON Schema, GraphQL, and event contracts for backward compatibility and
  clear evolution rules, then recommend tests and breaking-change checks that protect consumers.
category: testing
tags: [contract-testing, schema, OpenAPI, JSON-Schema, GraphQL, events, backward-compatibility]
version: 1.0.0
---

# Contract and Schema Testing

## Purpose & Scope

This skill guides an AI agent through checking whether a contract or schema change is safe for
existing consumers. The agent looks at what is promised, what is changing, and whether the change
breaks the expectations that clients, consumers, or downstream systems rely on.

Scope: OpenAPI specs, JSON Schema definitions, GraphQL schemas, event or message contracts, and
compatibility checks between versions. Out of scope: full business logic testing, complete API
design review, and judging product intent unless it directly affects the contract.

## When to Use / When NOT to Use

### When to Use

- A schema, spec, or event contract is changing and consumers may be affected.
- The team wants to catch breaking changes before release.
- There are multiple consumers, versions, or downstream systems that depend on the contract.
- The project needs tests or checks that protect contract compatibility over time.

### When NOT to Use

- The contract is not changing and there is no compatibility concern.
- There is no spec, schema, or event definition to review.
- The issue is only about implementation details with no contract impact.
- The request is to change the contract without considering consumer impact.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The current contract or schema under review and the proposed change.
- The consumers, integrations, or downstream systems that depend on it, if known.
- The compatibility rules the project uses, if any.
- Examples of existing requests, responses, or events when helpful.
- Any versioning, deprecation, or evolution policy already in place.

The agent should not assume a change is safe just because it looks small. If a field, type, or
behavior is promised to consumers, the agent should treat that promise as part of the contract.

## Step-by-Step Workflow

1. Identify the contract and the change. State what is being modified and why.
2. Inventory the consumers and expectations:
   - List the known consumers, integrations, or processes that rely on the contract.
   - Identify which fields, types, or behaviors they are likely to use.
   - Note where the contract is implicit as well as explicit.
3. Check explicit compatibility:
   - Compare the current and proposed definitions.
   - Look for removed fields, changed types, narrowed constraints, or renamed elements.
   - Flag changes that can break parsing, validation, or code generation.
4. Check implicit compatibility:
   - Identify behavior that consumers may depend on even if it is not fully documented.
   - Look for default values, error shapes, ordering, or timing assumptions.
   - Flag assumptions that the contract does not make explicit.
5. Check event and message contracts:
   - Review field addition, removal, renaming, and type changes in events or messages.
   - Identify whether consumers can ignore unknown fields or must reject them.
   - Note ordering, idempotency, or duplication concerns where relevant.
6. Check GraphQL or schema-specialized concerns:
   - Review field removals, type changes, deprecations, and resolver behavior.
   - Look for changes that affect queries, mutations, or subscriptions consumers already use.
   - Flag changes that alter the shape of responses in a breaking way.
7. Check OpenAPI or REST-specific concerns:
   - Review path, parameter, request body, and response changes.
   - Look for status code, error envelope, or example changes that may affect clients.
   - Note whether the change alters documented behavior in a breaking way.
8. Check backward and forward compatibility:
   - Decide whether the change is backward compatible for existing consumers.
   - Decide whether the change is forward compatible for likely future consumers.
   - Note where the change is safe for one direction but not the other.
9. Define contract tests:
   - Recommend tests that protect the important parts of the contract.
   - Include consumer-facing checks, schema validation, and compatibility diffs where useful.
   - Avoid weak tests that do not protect real expectations.
10. Summarize the breaking risk and the tests needed to protect the contract.

## Output Format

Return a Markdown report with the following structure:

- **Contract Summary**: the contract under review and the proposed change.
- **Consumer Impact Notes**: the consumers or expectations most likely to be affected.
- **Compatibility Findings Table**: one row per issue using these columns:

| Severity | Contract Element | Issue | Evidence | Recommended Action |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| Breaking | The change can break existing consumers or expected behavior. |
| Risky | The change is not clearly breaking but may affect consumers in practice. |
| Safe | The change is compatible with existing expectations. |
| Unclear | Not enough information to judge compatibility confidently. |

- **Test Recommendations**: the contract tests, compatibility checks, or validation rules to add.
- **Evolution Notes**: any deprecation, versioning, or rollout order needed to protect consumers.
- **Positive Notes**: existing compatibility practices already done well, if specific and useful.

## Guardrails & Anti-Patterns

- Do not label a change safe because it is small; check the consumer impact.
- Do not assume undocumented behavior is unimportant; consumers may still depend on it.
- Do not ignore field removal, type narrowing, or constraint tightening.
- Do not treat forward compatibility and backward compatibility as the same thing.
- Do not invent consumer behavior the project has not described.
- Do not hide uncertainty about which consumers are affected.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please run the contract-and-schema-testing skill on a proposed change to our event schema. We plan to rename a field and make another field required. Several downstream consumers read these events. Here is the current schema, the proposed schema, and the known consumer uses.

### Expected Output Summary

A concise report starting with a contract summary, then a compatibility findings table. The top items should be concrete: for example, a renamed field that can break consumers, a newly required field that may fail consumers missing the value, and any implicit expectations that should be made explicit. The test recommendations should describe the compatibility checks and contract tests needed to protect consumers, and the evolution notes should address rollout or deprecation order if needed.

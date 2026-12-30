---
name: event-schema-evolution
description: >
  Manage broker and webhook event schema versioning, upcasting, and consumer rollout order so
  event changes can ship without breaking existing consumers abruptly.
category: engineering
tags: [event-schema, schema-evolution, backward-compatibility, upcasting, versioning, events, webhooks]
version: 1.0.0
---

# Event Schema Evolution

## Purpose & Scope

This skill guides an AI agent through evolving event and webhook schemas in a controlled way.
The agent focuses on versioning, compatibility, upcasting, and the order in which producers and
consumers should change so the system stays operable during the transition.

Scope: event schemas, message contracts, webhook payloads, version negotiation, backward and
forward compatibility, and consumer migration order. Out of scope: full streaming platform
architecture, complete event sourcing design, and business rule design unless it directly affects
the event contract.

## When to Use / When NOT to Use

### When to Use

- An event or webhook schema is changing and existing consumers must keep working.
- The team wants a migration path that avoids abrupt breakage.
- There are multiple consumers, versions, or frozen readers that need careful coordination.
- The project needs rules for adding, removing, or restructuring event fields safely.

### When to Use

- The schema is not changing and there is no compatibility concern.
- There is no event, message, or webhook contract to review.
- The request is to change the contract without considering consumer impact.
- The agent cannot see the schema, consumers, or rollout constraints.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The current event or webhook schema and the proposed change.
- The consumers, subscribers, or downstream systems that read the events.
- The versioning or compatibility rules the project already uses, if any.
- The rollout order and timing constraints for producers and consumers.
- Any existing upcasting, transformation, or compatibility layer.

The agent should not assume a schema change is harmless because it is small. If a consumer reads a
field or shape that is being removed or reshaped, the agent should treat that as a real risk.

## Step-by-Step Workflow

1. Identify the event contract and the change. State what is being added, removed, renamed, or restructured.
2. Inventory the consumers:
   - List the systems, teams, or processes that consume the event.
   - Identify which fields or shapes each consumer likely depends on.
   - Note any consumers that cannot change quickly.
3. Check compatibility:
   - Determine whether the change is backward compatible for existing consumers.
   - Determine whether the change is forward compatible for new consumers.
   - Flag removals, type changes, and constraint changes that can break readers.
4. Choose a versioning strategy:
   - Decide whether to use schema versions, fields, headers, or a separate topic/channel.
   - Keep the strategy simple enough to follow in practice.
   - Avoid overcomplicating version negotiation unless it is necessary.
5. Plan field additions:
   - Add new fields in a way that older consumers can ignore safely.
   - Keep new fields optional where possible.
   - Avoid adding required fields without a migration path.
6. Plan field removals or renames:
   - Deprecate first when possible, then remove after consumers have migrated.
   - Provide a compatibility window or upcaster if consumers need time.
   - Flag removals that cannot be delayed.
7. Plan upcasting or transformation:
   - Identify whether an upcaster, transformer, or adapter is needed for older consumers.
   - Decide where the conversion should live and who maintains it.
   - Flag transformation logic that is too fragile or too broad.
8. Plan webhook-specific concerns:
   - Review signature, payload shape, retry, and ordering behavior if webhooks are involved.
   - Check whether webhook consumers can handle the new shape or need a transition.
   - Flag webhook changes that may require coordinated redeployments.
9. Define rollout order:
   - Sequence producer and consumer changes so no reader is stranded.
   - Decide which side changes first, which side changes last, and how to verify each step.
   - Avoid changing producers and consumers in a way that leaves no working combination.
10. Define verification and monitoring:
    - Add checks that confirm consumers can still process events after the change.
    - Monitor for parse errors, missing fields, or unexpected consumer behavior.
    - Flag rollout risks that need close observation.

## Output Format

Return a Markdown plan with the following structure:

- **Event Contract Summary**: the schema, the change, and the consumers involved.
- **Compatibility Assessment**: backward and forward compatibility conclusions.
- **Rollout Plan**: the ordered steps for producers, consumers, and any upcaster or adapter.
- **Findings Table**: one row per issue using these columns:

| Severity | Consumer/Event | Issue | Evidence | Recommended Action |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| Breaking | The change can break existing consumers without a transition. |
| Risky | The change may affect consumers and needs a careful rollout. |
| Safe | The change is compatible with existing consumers. |
| Unclear | Not enough information to judge compatibility confidently. |

- **Migration Notes**: deprecation, version, or upcasting steps needed.
- **Verification Notes**: the checks and monitoring that should accompany the rollout.

## Guardrails & Anti-Patterns

- Do not remove or rename fields without checking consumer impact.
- Do not assume all consumers can be upgraded at the same time.
- Do not treat event schema changes like internal code changes with no external readers.
- Do not skip a compatibility window when consumers cannot migrate quickly.
- Do not hide the difference between backward and forward compatibility.
- Do not invent consumer behavior the project has not described.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the event-schema-evolution skill to plan a change to our order event schema. We want to split one large payload into smaller events and rename a few fields. Several consumers subscribe to these events, and some cannot be redeployed quickly. Here is the current schema, the proposed change, and the consumer list.

### Expected Output Summary

A concise plan with an event contract summary, a compatibility assessment showing which parts are breaking or safe, a rollout plan that sequences producer and consumer changes, and a findings table with recommended actions for the renamed fields and split-event transition. The plan should include a compatibility window or upcasting approach for consumers that cannot change immediately, plus verification notes for monitoring consumer health during rollout.

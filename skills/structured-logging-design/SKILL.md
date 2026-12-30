---
name: structured-logging-design
description: >
  Design searchable structured log schemas with correlation IDs, useful context fields, and
  low-noise output so logs support debugging, tracing, and analysis without becoming verbose.
category: engineering
tags: [logging, structured-logging, correlation-id, schema, observability, noise, debugging]
version: 1.0.0
---

# Structured Logging Design

## Purpose & Scope

This skill guides an AI agent through designing a logging approach that is easy to search,
filter, and analyze. The agent focuses on schema consistency, useful context, correlation across
events, and keeping noise under control.

Scope: log event design, field naming, correlation identifiers, log levels, structured payload
shape, and noise reduction. Out of scope: full observability platform architecture, log storage
cost modeling, and platform-specific configuration unless it directly affects the logging design.

## When to Use / When NOT to Use

### When to Use

- A service or application needs logs that are searchable and useful in practice.
- Current logs are unstructured, inconsistent, or too noisy to debug efficiently.
- The team wants correlation across requests, jobs, or workflow steps.
- A new feature, service, or pipeline is being designed and logging should be intentional.

### When NOT to Use

- The project has no logging at all and the team only needs a minimal starting point.
- The issue is only about log storage or cost without any schema or structure concern.
- The agent cannot see the code, events, or logging patterns to review.
- The request is to log everything without considering usefulness or noise.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The events and operations the system should log.
- The questions the logs need to answer during debugging or analysis.
- The current log format, fields, and level usage, if any.
- How logs are consumed, searched, or aggregated.
- Any sensitive fields or privacy constraints that affect what can be logged.

The agent should not design logs as if every detail is equally useful. If a field adds noise
without helping investigations, the agent should question its value.

## Step-by-Step Workflow

1. Define the logging goals. State what the logs should help operators or developers do.
2. Identify the key events:
   - List the actions, transitions, errors, and lifecycle events worth recording.
   - Separate high-value events from verbose low-value traces.
   - Avoid logging every internal step by default.
3. Design the event schema:
   - Choose a consistent set of fields for each event type.
   - Include enough context to understand the event without over-loading it.
   - Keep field names stable and meaningful.
4. Add correlation identifiers:
   - Include a correlation ID or similar tracer for request, job, or workflow chains.
   - Use the same identifier across related events where appropriate.
   - Make correlation useful for following a single activity through the system.
5. Choose log levels carefully:
   - Assign levels based on importance and expected use, not on convenience.
   - Reserve verbose levels for detailed debugging, not default production output.
   - Avoid using error level for routine or expected conditions.
6. Reduce noise:
   - Remove repetitive low-value logs that drown out useful signals.
   - Limit repeated logging of the same state unless it is actually useful.
   - Flag fields or events that create volume without helping investigations.
7. Handle sensitive data:
   - Identify fields that should not be logged or should be masked.
   - Avoid logging secrets, tokens, or overly identifying details.
   - Flag any field that could expose PII or confidential information.
8. Make events searchable:
   - Ensure important dimensions are available as fields, not buried in text.
   - Design events so filters, aggregations, and correlations are practical.
   - Avoid putting all information into a single unstructured message.
9. Keep the schema maintainable:
   - Document the meaning of important fields.
   - Avoid changing field meaning over time without notice.
   - Plan for deprecation or evolution when event shapes need to change.
10. Review the design for usefulness and cost:
    - Check whether the logs answer the intended questions.
    - Assess whether the volume and detail are justified.
    - Trim or split events where the design is too broad.

## Output Format

Return a Markdown design note with the following structure:

- **Logging Goals**: what the logs should help with.
- **Event Catalog**: the main event types and when they are emitted.
- **Schema Notes**: the common fields, correlation fields, and event-specific fields.
- **Level Guidelines**: how log levels should be used.
- **Noise and Sensitivity Notes**: what to avoid logging, masking needs, and volume concerns.
- **Search and Correlation Notes**: how events should be queryable and linked.
- **Example Events**: a small set of example structured events illustrating the design.

Keep the examples illustrative, not exhaustive. The design should make logs easier to use, not louder.

## Guardrails & Anti-Patterns

- Do not log secrets, tokens, or sensitive values in clear text.
- Do not treat verbose logging as a substitute for careful design.
- Do not put all context into a single free-text message.
- Do not use error level for expected or informational events.
- Do not design fields that are too generic to be useful.
- Do not ignore the cost and noise implications of over-logging.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the structured-logging-design skill to design logs for an order processing service. We need correlation across the order lifecycle, useful debugging fields, and less noise from repetitive trace logs. Here are the main events, the current log format, and the sensitive fields we must avoid emitting.

### Expected Output Summary

A concise design note with logging goals, an event catalog for the order lifecycle, schema notes with common and correlation fields, level guidelines, noise and sensitivity guidance, search and correlation notes, and a few example structured events. The design should make it easier to trace an order across events without flooding logs with low-value detail.

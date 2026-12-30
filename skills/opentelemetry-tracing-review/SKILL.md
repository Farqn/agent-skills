---
name: opentelemetry-tracing-review
description: >
  Audit OpenTelemetry tracing for span boundaries, context propagation, cardinality, and sampling
  config so traces stay useful, economical, and correctly connected.
category: performance
tags: [OpenTelemetry, tracing, observability, spans, context-propagation, sampling, cardinality]
version: 1.0.0
---

# OpenTelemetry Tracing Review

## Purpose & Scope

This skill guides an AI agent through reviewing an OpenTelemetry-based tracing setup. The agent
checks whether spans are meaningful, context is propagated correctly, cardinality is manageable,
and sampling is configured in a way that keeps traces useful without overwhelming the system.

Scope: span design, parent-child relationships, context propagation, attribute and tag usage,
sampling configuration, and trace usability. Out of scope: full observability platform tuning,
vendor-specific UI workflow, and deep performance profiling unless it directly relates to tracing.

## When to Use / When NOT to Use

### When to Use

- The system uses OpenTelemetry traces and the team wants a review of span quality and config.
- Traces are missing links, too noisy, too sparse, or hard to interpret.
- Context propagation across services, threads, or async boundaries may be broken.
- The team wants to tune sampling or attribute design without losing important signal.

### When NOT to Use

- The project does not use tracing or has no OpenTelemetry setup to review.
- The issue is only about logs or metrics with no trace component.
- The agent cannot reason about the tracing setup or the services involved.
- The request is to add tracing everywhere without considering cost or usefulness.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The tracing instrumentation under review, including SDK, exporter, and any relevant middleware or libraries.
- The services, boundaries, and operations being traced.
- The current span structure, attributes, and propagation approach, if known.
- The sampling configuration and any retention or cost constraints.
- Known pain points, such as broken traces, missing spans, or too much noise.

The agent should not assume a trace is correct because spans exist. If propagation or span
boundary design is unclear, the agent should flag it instead of inferring correctness.

## Step-by-Step Workflow

1. Inventory the tracing setup. Identify the SDK, exporters, instrumentations, and services involved.
2. Review span boundaries:
   - Check whether spans represent meaningful operations rather than arbitrary noise.
   - Identify overly broad spans that hide useful detail, or overly fragmented spans that add cost.
   - Flag spans that do not match the logical operation they represent.
3. Review parent-child relationships:
   - Check whether spans are nested correctly and reflect the call or task structure.
   - Look for missing parents, detached spans, or incorrect child assignments.
   - Flag traces that are broken into disconnected pieces.
4. Review context propagation:
   - Identify whether trace context is passed across service, thread, process, or async boundaries.
   - Look for places where context may be lost or duplicated.
   - Flag propagation gaps that prevent end-to-end traces.
5. Review attributes and tags:
   - Assess whether attributes are useful, consistent, and not redundant.
   - Look for high-cardinality values that may explode storage or cost.
   - Flag attributes that add little investigative value.
6. Review resource and identity fields:
   - Check whether service identity, version, and deployment context are represented clearly.
   - Look for ambiguous or inconsistent resource attributes.
   - Note where trace meaning depends on missing context.
7. Review sampling configuration:
   - Assess whether sampling rates are appropriate for the traffic and investigative needs.
   - Look for over-sampling that creates noise or cost, and under-sampling that hides important traces.
   - Flag sampling choices that may drop the very traces operators need.
8. Review error and event capture:
   - Check whether errors, exceptions, and important events are represented in spans.
   - Look for missing error context or inconsistent event recording.
   - Flag traces that hide failures or make them hard to interpret.
9. Review usability:
   - Determine whether a trace can be followed and understood by a human or tool.
   - Identify missing links, confusing names, or unclear operation boundaries.
   - Flag traces that are technically present but not practically useful.
10. Summarize the highest-impact tracing issues and the changes that would improve clarity, propagation, or cost.

## Output Format

Return a Markdown report with the following structure:

- **Tracing Summary**: the services and boundaries under review.
- **Span and Propagation Findings Table**: one row per issue using these columns:

| Severity | Location/Service | Issue | Evidence | Suggested Fix |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| Critical | Tracing is broken in a way that loses end-to-end context or misrepresents the system. |
| High | Tracing has a meaningful propagation, span, or sampling problem that reduces usefulness. |
| Medium | Tracing has a quality or cost issue worth improving. |
| Low | A naming, attribute, or hygiene refinement with limited direct impact. |

- **Sampling and Cardinality Notes**: the sampling and attribute choices that affect cost and signal.
- **Usability Notes**: whether traces can be followed and understood in practice.
- **Positive Notes**: existing instrumentation or propagation done well, if specific and useful.

## Guardrails & Anti-Patterns

- Do not assume spans are correct because they exist.
- Do not ignore context propagation across services or async boundaries.
- Do not recommend high-cardinality attributes without acknowledging cost and cardinality risk.
- Do not treat sampling as unimportant; it affects both usefulness and load.
- Do not invent vendor-specific behaviors the project does not use.
- Do not hide uncertainty about whether trace context is actually propagated.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please run the opentelemetry-tracing-review skill on our service mesh and backend services. Traces sometimes break between services, some spans have very high-cardinality attributes, and the sampling rate may be too aggressive for debugging. Here are the SDK and exporter config, the known propagation points, and the current sampling settings.

### Expected Output Summary

A concise report with a tracing summary, a span and propagation findings table sorted by severity, sampling and cardinality notes, and usability observations. The top items should be concrete: for example, context lost across a specific boundary, a span structure that obscures the real operation, and a sampling rate that may hide important errors. Each High or Critical item should include a concrete suggested fix.

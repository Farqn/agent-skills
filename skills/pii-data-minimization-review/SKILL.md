---
name: pii-data-minimization-review
description: >
  Detect PII and sensitive data leakage across logs, telemetry, error payloads, and exports,
  then recommend minimization, masking, and retention changes that reduce exposure.
category: security
tags: [PII, sensitive-data, minimization, logging, telemetry, redaction, privacy, data-exposure]
version: 1.0.0
---

# PII Data Minimization Review

## Purpose & Scope

This skill guides an AI agent through finding where personal or sensitive data may be collected,
transmitted, stored, or exposed beyond what is necessary. The agent looks for leakage paths and
unnecessary retention, then recommends practical minimization changes.

Scope: logs, telemetry, error payloads, exports, request/response handling, and data retention
behavior that can expose PII or sensitive values. Out of scope: full privacy program design,
legal compliance certification, and jurisdiction-specific regulation interpretation unless the
project explicitly provides that guidance.

## When to Use / When NOT to Use

### When to Use

- A system handles user data and the team wants to reduce unnecessary PII exposure.
- Logs, analytics, error reports, or exports may contain sensitive fields.
- The project wants to check whether data collection is broader than its purpose.
- There is concern about accidental leakage through debugging, dumping, or downstream systems.

### When NOT to Use

- The project does not handle any personal or sensitive data.
- The request is only about general styling or product wording with no data exposure angle.
- The agent cannot see the data flows, logs, or outputs in question.
- The task is to interpret legal obligations the project has not provided.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The data flows under review, including what enters the system and where it goes.
- Log, telemetry, and error output examples or schemas, if available.
- Export, reporting, or downstream sharing behavior.
- Known sensitive fields, identifiers, or categories the team cares about.
- Any existing masking, filtering, or retention controls.

The agent should not invent PII that does not exist in the system. If the data contents are
uncertain, the agent should flag the possible exposure instead of fabricating examples.

## Step-by-Step Workflow

1. Inventory the data surface. Identify what data enters the system, where it is stored, and where it leaves.
2. Identify sensitive and personal data categories:
   - Look for identifiers, contact details, financial data, health or credential-adjacent values, and other sensitive content.
   - Note which fields are directly identifying and which are indirect or linkable.
   - Distinguish data that is necessary from data that is incidental.
3. Review logging paths:
   - Check whether logs include sensitive fields that are not needed for debugging.
   - Look for request or response dumping that captures personal data.
   - Flag logs that preserve too much detail for too long.
4. Review telemetry and analytics:
   - Identify whether telemetry sends more data than the measurement needs.
   - Look for unique identifiers, precise timestamps, or location-like signals that increase linkage risk.
   - Flag data that is collected “just in case” without a clear use.
5. Review error payloads and reporting:
   - Check whether error messages or reports include sensitive context that should be trimmed.
   - Look for internal data leaking through exception payloads, samples, or screenshots.
   - Flag error handling that exposes more than the consumer needs.
6. Review exports and downstream sharing:
   - Identify exports, reports, or integrations that may carry sensitive fields.
   - Look for over-inclusive exports that bundle data beyond the intended audience.
   - Note where access control or minimization should reduce exposure.
7. Review retention and deletion:
   - Check whether sensitive data is kept longer than necessary.
   - Look for missing deletion, aging, or purge behavior for data that should not persist.
   - Flag storage that creates unnecessary long-term exposure.
8. Review access scope:
   - Identify who or what can read the sensitive data.
   - Look for overly broad access in logs, dashboards, support tooling, or admin paths.
   - Note where least-privilege could reduce exposure.
9. Review masking and redaction controls:
   - Check whether masking is applied consistently where needed.
   - Look for partial redaction that still leaks identifying detail.
   - Flag masking that is applied only in some paths and not others.
10. Summarize the highest-impact leakage and minimization gaps first, with concrete retention, masking, or scope changes.

## Output Format

Return a Markdown report with the following structure:

- **Data Surface Summary**: a short description of the data flows and sensitive categories under review.
- **Findings Table**: one row per issue using these columns:

| Severity | Location | Issue | Evidence | Suggested Fix |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| Critical | The system is likely to expose sensitive or personal data in a way that creates real privacy or security risk. |
| High | The system leaks or retains sensitive data beyond what is necessary in a meaningful way. |
| Medium | The system has a minimization or exposure weakness worth closing. |
| Low | A refinement or hygiene improvement with limited direct exposure risk. |

- **Minimization Recommendations**: for each High and Critical item, describe the concrete change, such as dropping a field, tightening retention, masking identifiers, or narrowing export scope.
- **Exposure Path Notes**: call out where the sensitive data travels and which controls are missing.
- **Positive Notes**: mention existing redaction, filtering, or minimization already done well, if specific and useful.

## Guardrails & Anti-Patterns

- Do not invent personal data examples that the system does not actually handle.
- Do not assume all data is sensitive equally; distinguish necessary data from excess data.
- Do not recommend collecting more data for debugging without a clear justification.
- Do not treat masking as complete if it still leaves identifiers or linkable detail.
- Do not hide uncertainty about what data is present; ask or flag the ambiguity.
- Do not ignore downstream recipients when reviewing exports or telemetry.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please run the pii-data-minimization-review skill on our service. It logs request metadata, sends telemetry to an analytics endpoint, and exports support data for troubleshooting. We are worried that user identifiers and email addresses may appear in logs and exports more than needed. Here are the logging helpers, telemetry schema, and export behavior.

### Expected Output Summary

A concise report starting with a data surface summary, then a findings table sorted by severity. The top items should be concrete: for example, request logging that captures email addresses unnecessarily, telemetry that includes user identifiers, and exports that bundle more fields than the support team needs. Each High or Critical item should include a concrete minimization change, and the exposure path notes should show where the sensitive data travels.

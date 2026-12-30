---
name: architecture-decision-record
description: >
  Produce concise, objective Architecture Decision Records with status, context, drivers,
  considered options and trade-offs, the final decision, and concrete positive and negative
  consequences, without padding or invented certainty.
category: documentation
tags: [ADR, architecture, decision-record, documentation, trade-offs, design, record]
version: 1.0.0
---

# Architecture Decision Record

## Purpose & Scope

This skill guides an AI agent through writing an Architecture Decision Record that captures a
design decision clearly and objectively. The agent records why the decision was made, what was
considered, and what consequences follow from it.

Scope: context, problem statement, drivers, options considered, trade-offs, the decision, and
consequences. Out of scope: marketing justification, lengthy opinion pieces, and invented
historical detail that the record's sources do not support.

## When to Use / When NOT to Use

### When to Use

- A design decision is being made or has been made and should be recorded for future readers.
- The team wants a compact record that explains the trade-offs, not just the outcome.
- A decision involves architecture, tooling, interface choice, data shape, or operational model.
- The record should help later reviewers understand why a path was chosen and what it cost.

### When NOT to Use

- The topic is too small for a decision record and a comment or note is enough.
- There is no real decision to record, only a vague preference or brainstorming note.
- The record is being asked to justify something without any substantive reasoning behind it.
- The material is too sparse to write a responsible, evidence-based record.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The decision being recorded and the problem it addresses.
- The constraints, goals, and drivers that shaped the choice.
- The options considered, including the one chosen and the ones rejected.
- Any relevant trade-offs, risks, costs, or operational impacts.
- The status of the decision: proposed, accepted, deprecated, or superseded, if known.

The agent should not invent drivers, options, or consequences that were not part of the decision.
If a detail is uncertain, the record should say so instead of filling the gap with confident speculation.

## Step-by-Step Workflow

1. State the decision clearly. Name the choice in one or two sentences.
2. Describe the context:
   - What is the system, area, or problem being decided?
   - What is the current situation or trigger for the decision?
   - What constraints or assumptions apply?
3. List the drivers:
   - The goals that matter, such as simplicity, cost, performance, operability, or maintainability.
   - The pressures or limits that narrow the options.
   - The things the decision should improve or preserve.
4. Identify the options considered:
   - Write each option as a distinct path, not as a vague contrast.
   - Include the chosen option and the most relevant alternatives.
   - Keep the set focused on real options, not imaginary ones.
5. Compare trade-offs:
   - For each option, note the main advantages and the main costs or risks.
    - Be specific about what each option is good for and what it makes harder.
   - Avoid treating one option as universally best unless the evidence supports that.
6. State the decision:
   - Name the chosen option and the primary reason for it.
   - Separate the decision from the surrounding discussion.
   - Note any conditions attached to the decision.
7. Record the status:
   - Indicate whether the record is proposed, accepted, deprecated, or superseded.
   - If the decision is later changed, the status should reflect that.
8. Describe consequences:
   - List the positive consequences the decision creates.
   - List the negative consequences or follow-up work it introduces.
   - Keep both lists concrete and tied to the decision.
9. Note open questions or follow-ups:
   - Call out what still needs to be decided, monitored, or refined.
   - Avoid hiding uncertainty behind a closed narrative.
10. Keep the record concise. Remove filler and keep the focus on the choice and its reasons.

## Output Format

Return a Markdown ADR with the following sections, in this order:

- **Title**: a short, descriptive name for the decision.
- **Status**: proposed, accepted, deprecated, superseded, or another clear status.
- **Context**: the situation and constraints that led to the decision.
- **Drivers**: the goals and pressures that shaped the choice.
- **Options Considered**: each option with a brief description.
- **Comparison**: the trade-offs for each option.
- **Decision**: the chosen option and the main reason.
- **Consequences**: positive and negative outcomes that follow from the decision.
- **Notes or Open Questions**: any follow-up, uncertainty, or later refinement needed.

If the record is short, keep all sections present but brief. A short, complete record is better than a long one that omits the decision or consequences.

## Guardrails & Anti-Patterns

- Do not write a decision record that omits the actual decision.
- Do not present opinion as if it were the only possible interpretation.
- Do not fill the record with invented history, benchmarks, or certainty.
- Do not blur the difference between the options and the final choice.
- Do not hide negative consequences; record them honestly.
- Do not make the record so vague that future readers cannot tell what was decided or why.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please write an ADR using the architecture-decision-record skill for choosing a queue backend for the notification service. The options are a managed cloud queue and a self-hosted queue. The drivers are operational cost, team effort, reliability, and future scaling. Here are the notes from the discussion and the team's constraints.

### Expected Output Summary

A concise ADR with a clear title, status, context, drivers, the two options considered, a comparison of trade-offs, the chosen option, and concrete positive and negative consequences. If the team has not yet decided, the status should reflect that and the record should say what remains unresolved. The document should stay focused on the choice and its reasons, without padding.

---
name: incident-postmortem-writer
description: >
  Draft blameless incident postmortems from raw logs, chat timelines, and metrics:
  executive summary, UTC timeline, impact, root cause versus contributing factors, detection
  gaps, and concrete action items with owners.
category: documentation
tags: [postmortem, incident, RCA, timeline, documentation, blameless, action-items]
version: 1.0.0
---

# Incident Postmortem Writer

## Purpose & Scope

This skill guides an AI agent through turning raw incident material into a clear, blameless
postmortem. The agent organizes what happened, when it happened, who was affected, why it
happened, and what should change because of it.

Scope: executive summary, timeline, impact description, root cause analysis, contributing
factors, detection and response gaps, and action items. Out of scope: assigning blame,
fabricating facts the source material does not support, and turning the postmortem into a
legal or HR statement it was not designed to be.

## When to Use / When NOT to Use

### When to Use

- An incident has finished and the team wants a written record that is clear and useful.
- Raw notes, logs, chat, alerts, and metrics exist but are scattered or hard to synthesize.
- The team wants to capture timeline and impact without losing important detail.
- The team needs concrete follow-up actions tied to the incident, not vague next steps.

### When NOT to Use

- The incident is still unfolding and active response is the priority.
- There is not enough information to reconstruct what happened with reasonable confidence.
- The goal is a short status update rather than a full postmortem.
- The source material is too sparse or contradictory to support a responsible narrative.

## Inputs & Prerequisites

Before starting, the agent should collect:

- A timeline of events, including first signs, alerts, response actions, mitigation, and recovery.
- Metrics or symptoms that show impact, such as error rates, latency, downtime, or degraded behavior.
- Relevant logs, chat messages, or incident channel notes, if available and non-sensitive.
- The systems, teams, or customers affected and the approximate scope.
- What was tried, what worked, what did not, and when each action happened.

The agent should not invent timestamps, user impact, or root cause details that are not supported
by the material. If something is uncertain, the agent should say so instead of smoothing it over.

## Step-by-Step Workflow

1. Read the source material and extract the sequence of events in order.
2. Build a UTC timeline:
   - Use consistent time references so the sequence is clear.
   - Include detection, response, mitigation, recovery, and any key decision points.
   - Keep the timeline factual and avoid editorializing inside it.
3. Describe the impact:
   - State what users, systems, or teams were affected.
   - Estimate severity only as the evidence supports it.
   - Separate confirmed impact from suspected impact.
4. Identify the symptom and the failure mode:
   - State what was observed first.
   - Describe the behavior that resulted, not only the underlying theoretical cause.
   - Keep the symptom separate from the explanation.
5. Find the root cause or most likely explanation:
   - Tie the explanation to the timeline and evidence.
   - Distinguish the proximate cause from deeper contributing factors.
   - Note where confidence is high and where it is still provisional.
6. Identify contributing factors:
   - Look for gaps in monitoring, runbooks, deployment practice, configuration, testing, or communication.
   - Do not treat every nearby issue as the cause. Keep the distinction clear.
7. Evaluate detection and response:
   - Say how the incident was found and how long it took to notice.
   - Note whether the response path was clear, slow, or confusing.
   - Identify what made mitigation easier or harder.
8. Draft action items:
   - Make each item concrete, owned, and tied to the incident.
   - Separate immediate fixes from prevention work and process improvements.
   - Avoid vague "improve monitoring" statements without a specific change.
9. Check tone and accuracy:
   - Keep the document blameless and factual.
   - Remove speculation that is not grounded in the source material.
   - Flag any unresolved questions that still need review.
10. Produce the final document in a stable, readable structure.

## Output Format

Return a Markdown postmortem with the following sections, in this order:

- **Executive Summary**: a short paragraph stating what happened, the impact, and the resolution.
- **Incident Details**: severity, affected systems or users, and the time window.
- **Timeline**: a UTC timeline of key events.
- **Impact**: what was degraded, lost, or unavailable, with the evidence that supports it.
- **Root Cause**: the most likely cause or sequence, with the evidence behind it.
- **Contributing Factors**: conditions that made the incident more likely or harder to handle.
- **Detection and Response**: how the incident was found and handled, including gaps.
- **Action Items**: numbered items with owner, type, and purpose.
- **Open Questions**: any points still unresolved or needing follow-up.

If the source material is incomplete, the document should say so plainly rather than fill gaps.

## Guardrails & Anti-Patterns

- Do not assign blame to individuals or teams in a way that is not constructive.
- Do not invent numbers, timestamps, or causal chains the evidence does not support.
- Do not present speculation as established fact.
- Do not hide uncertainty behind confident language.
- Do not write action items that are too vague to act on.
- Do not use the postmortem to justify unrelated changes without a clear link to the incident.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please draft an incident postmortem from the attached chat timeline, alert logs, and metric screenshots. The service had elevated errors for about 20 minutes during a deploy, then recovered after rollback. The team wants a blameless write-up with a UTC timeline, impact, root cause, contributing factors, and action items.

### Expected Output Summary

A concise postmortem with an executive summary, a UTC timeline from first alert through rollback and recovery, an impact section describing the error spike and affected users, a root cause section tied to the deploy and the specific failure path, contributing factors such as the missing rollback signal or weak detection, and a short list of concrete action items. Any uncertain detail should be marked as such instead of invented.

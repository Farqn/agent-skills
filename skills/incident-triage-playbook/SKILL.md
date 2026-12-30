---
name: incident-triage-playbook
description: >
  Guide first-response incident triage, containment, rollback decisions, and status updates so
  responders can act quickly without losing clarity or making the situation worse.
category: debugging
tags: [incident, triage, on-call, containment, rollback, status-update, response, playbook]
version: 1.0.0
---

# Incident Triage Playbook

## Purpose & Scope

This skill guides an AI agent through the first steps of an incident response. The agent helps
organize what is known, what is happening, what to contain, and what to communicate, without
turning the response into guesswork or premature fixes.

Scope: initial triage, symptom assessment, containment options, rollback or mitigation decisions,
and status update framing. Out of scope: full root cause analysis, long-term remediation planning,
and post-incident writing; those belong in later stages.

## When to Use / When NOT to Use

### When to Use

- An incident is active and responders need a clear first-response structure.
- The situation is confusing and the team needs help prioritizing containment over analysis.
- There is pressure to act quickly without making the incident worse.
- Status updates and decision points need to stay clear and consistent.

### When NOT to Use

- The incident is already resolved and only follow-up writing remains.
- The situation is not actually an incident but a normal support question.
- The agent has no information about the symptom, impact, or current state.
- The response is already governed by a stricter organizational process the agent should not override.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The current symptom, error, or impact being observed.
- When the issue started, who is affected, and how severe it appears.
- Recent changes, deploys, or events that may be related.
- Available mitigation or rollback options, if any.
- Who is responding, who needs updates, and what communication channel is in use.

The agent should not invent facts about the incident. If the state is uncertain, the agent should
say so and recommend verification rather than asserting a cause.

## Step-by-Step Workflow

1. State the current situation in one or two sentences. What is happening, and what is the visible impact?
2. Assess severity and scope:
   - Identify who is affected and how much of the system is involved.
   - Distinguish total outage, partial degradation, and localized error.
   - Note whether the issue is customer-facing, internal-only, or potential-only.
3. Prioritize containment over diagnosis:
   - Focus first on stopping further damage, not on proving the root cause.
   - Identify the fastest safe action that reduces impact.
   - Avoid changes that are broad, untested, or hard to reverse.
4. Identify rollback and mitigation options:
   - Look for recent changes that can be reverted safely.
   - Identify feature flags, traffic shifts, disablement, or scaling actions that may help.
   - Note which options are reversible and which are not.
5. Decide on immediate action:
   - Choose the smallest action that is likely to reduce harm.
   - Prefer actions with a clear expected effect and a clear rollback path.
   - Flag actions that should not be taken without more verification.
6. Preserve evidence:
   - Capture logs, metrics, timestamps, and current state before changing too much.
   - Keep the timeline traceable for later analysis.
   - Avoid destroying useful evidence through extensive changes.
7. Communicate status clearly:
   - Write short status updates that say what is known, what is affected, and what is being done.
   - Avoid blaming, speculating, or overpromising.
   - Update the audience when the situation changes meaningfully.
8. Track decisions and unknowns:
   - Record what was tried, what was decided, and what is still uncertain.
   - Keep a running list of questions that need answers later.
   - Avoid letting the response drift without a clear next step.
9. Escalate when needed:
   - Identify when more expertise, authority, or capacity is required.
   - Escalate early if the incident is spreading or the decision is high stakes.
   - Do not wait too long when containment is not working.
10. Transition to deeper analysis only after the situation is stabilized or contained.

## Output Format

Return a Markdown incident note with the following structure:

- **Current State**: the symptom, impact, and current severity assessment.
- **Scope**: who or what is affected and how widely.
- **Containment Options**: the safest immediate actions and their rollback paths.
- **Recommended First Action**: the smallest, most reversible step to reduce impact.
- **Evidence to Preserve**: what should be captured before further changes.
- **Status Update Draft**: a short, factual update for stakeholders.
- **Unknowns and Next Steps**: the open questions and the next actions to take.

Keep the note focused on immediate response. It should help responders act, not replace later analysis.

## Guardrails & Anti-Patterns

- Do not diagnose the root cause before containing obvious harm.
- Do not recommend broad changes when a small reversible action is available.
- Do not speculate about cause as if it were confirmed.
- Do not delay escalation when the incident is spreading.
- Do not write status updates that blame, guess, or overpromise.
- Do not lose the timeline by changing too much before preserving evidence.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the incident-triage-playbook skill for an active incident where checkout is failing for some users after a recent deploy. The team is not sure whether to roll back or patch forward. Here is the symptom, the current impact, the recent change, and the mitigation options available.

### Expected Output Summary

A concise incident note with the current state, scope, containment options, a recommended first action that prioritizes the safest reversible step, the evidence to preserve, a short status update draft, and the unknowns and next steps. The note should help responders reduce impact first and leave deeper diagnosis for after the situation is stabilized.

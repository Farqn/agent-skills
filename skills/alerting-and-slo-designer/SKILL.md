---
name: alerting-and-slo-designer
description: >
  Define SLIs, SLOs, burn-rate alerts, noise-reduction rules, and runbook links so alerts reflect
  real user impact and stay actionable instead of noisy.
category: workflow
tags: [SLO, SLI, alerting, burn-rate, error-budget, on-call, observability, runbook]
version: 1.0.0
---

# Alerting and SLO Designer

## Purpose & Scope

This skill guides an AI agent through designing service-level indicators, service-level objectives,
and alerts that matter. The agent focuses on measuring what users experience, setting realistic
objectives, and creating alerts that are tied to real risk rather than noise.

Scope: SLI selection, SLO definition, error budgets, burn-rate alerting, alert thresholds, and
runbook linkage. Out of scope: full observability architecture, complete on-call program design,
and business metric definition unless it maps cleanly to a user-facing reliability measure.

## When to Use / When NOT to Use

### When to Use

- A service needs clearer reliability targets and alerts tied to user impact.
- Current alerts are noisy, vague, or not connected to a reliability goal.
- The team wants error budgets and burn-rate alerts to guide response.
- A new service or major change needs SLOs and alerting designed intentionally.

### When NOT to Use

- The service has no meaningful user-facing or customer-facing reliability measure.
- There is no way to measure the behavior that matters.
- The request is only to add more alerts without defining what they protect.
- The team has no interest in SLOs or error budgets and only wants simple threshold alerts.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The service or system under review and its main user-facing behaviors.
- The possible signal sources, such as latency, errors, availability, or saturation.
- The current monitoring, alerting, and incident response practice, if any.
- The reliability expectations or commitments the service should meet.
- Any known pain points, such as alert fatigue, missed incidents, or unclear priorities.

The agent should not invent SLOs from generic numbers. If the service’s real user experience is
unclear, the agent should ask or flag the ambiguity before setting targets.

## Step-by-Step Workflow

1. Identify what matters to users. State the user-facing behavior the service should protect.
2. Choose SLIs:
   - Select indicators that reflect the user-facing outcome, such as success rate, latency, or availability.
   - Prefer indicators that are measurable and meaningful.
   - Avoid picking signals just because they are easy to collect.
3. Define SLOs:
   - Set objectives that reflect the service’s reliability commitment and risk appetite.
   - Make the objective measurable over a clear window.
   - Avoid unrealistic targets that create constant violation or alert noise.
4. Define error budgets:
   - Translate the SLO into an acceptable amount of bad time or bad events.
   - Use the budget to guide response, change pace, and risk decisions.
   - Note what happens when the budget is consumed too quickly.
5. Identify alert-worthy conditions:
   - Decide which conditions should wake someone up or require action.
   - Separate urgent user impact from lower-priority degradation.
   - Avoid alerting on every deviation from ideal behavior.
6. Design burn-rate alerts:
   - Use burn rate to detect fast and slow consumption of the error budget.
   - Choose multi-window or multi-burn-rate approaches where they help distinguish urgency.
   - Tune thresholds so alerts reflect real risk rather than momentary blips.
7. Reduce noise:
   - Add inhibition, grouping, or correlation where alerts duplicate each other.
   - Avoid alert storms from many related signals firing at once.
   - Flag alert rules that are too sensitive for the signal’s variability.
8. Link runbooks and response:
   - Connect each important alert to a runbook, escalation path, or checklist.
   - Make the alert actionable by including what to check first.
   - Flag alerts that have no clear response.
9. Review observability fit:
   - Ensure the chosen SLIs and alerts can actually be measured and acted on.
   - Check whether the data quality and lag support the SLO window and alert timing.
   - Flag gaps where the signal is not trusted enough to drive decisions.
10. Document the SLO and alert design so it can be reviewed and tuned over time.

## Output Format

Return a Markdown design note with the following structure:

- **Service and User Impact Summary**: the behaviors the design protects.
- **SLI and SLO Table**: one row per indicator using these columns:

| SLI | SLO Target / Window | Error Budget | Rationale |

- **Alert Table**: one row per alert using these columns:

| Alert | Condition | Burn Rate / Window | Severity | Runbook Link |

- **Noise and Response Notes**: how the design reduces noise and what response each alert should trigger.
- **Open Questions**: any gaps in measurement, targets, or response that need review.

Keep the numbers grounded in the service’s needs. If a target or threshold is not yet known, say what would determine it.

## Guardrails & Anti-Patterns

- Do not invent SLO targets without tying them to the service’s reliability needs.
- Do not create alerts that fire on every minor deviation.
- Do not ignore error budgets when designing response and change pace.
- Do not treat all alerts as equally urgent.
- Do not define SLIs that cannot be measured or trusted.
- Do not hide the difference between user impact and internal signal.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the alerting-and-slo-designer skill for our API service. We want SLIs and SLOs for success rate and latency, burn-rate alerts for fast and slow budget consumption, and clearer runbook links. Here are the service’s user-facing behaviors, the current alerts, and the measurement gaps we know about.

### Expected Output Summary

A concise design note with a service and user impact summary, an SLI and SLO table for success rate and latency, an alert table with burn-rate-based conditions and runbook links, and noise and response notes. The design should focus on alerting that reflects real user impact and includes clear next actions, while flagging any measurement gaps that need to be closed before the SLOs can be trusted.

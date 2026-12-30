---
name: e2e-journey-planner
description: >
  Design high-value, low-maintenance end-to-end journeys for critical user flows, choosing
  journeys by business risk and user impact rather than coverage quantity.
category: testing
tags: [e2e, end-to-end, journey, critical-flow, testing, user-flow, regression]
version: 1.0.0
---

# E2E Journey Planner

## Purpose & Scope

This skill guides an AI agent through choosing and designing end-to-end journeys that protect the
most important user flows without creating a brittle, high-maintenance test suite. The agent
focuses on value, stability, and clarity of the journey rather than raw coverage count.

Scope: selecting critical journeys, defining journey scope, choosing assertions, and keeping the
suite maintainable. Out of scope: exhaustive UI exploration, full product strategy, and detailed
test-framework configuration unless the project needs that context to design the journeys.

## When to Use / When NOT to Use

### When to Use

- The team wants a small, high-value set of end-to-end journeys for critical flows.
- Existing E2E tests are expensive, brittle, or scattered across low-value scenarios.
- There is a need to protect key user journeys from regression.
- The team wants journeys tied to real user goals and business risk.

### When NOT to Use

- The product has no critical user flow worth protecting end-to-end.
- The team already has a stable, well-chosen journey set that meets its risk profile.
- The request is to test everything end-to-end without prioritizing.
- The agent cannot identify the real user flow or the business-critical path.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The product or system’s main user goals and the flows that support them.
- The critical paths that matter most to users or the business.
- Known failure modes, integration points, and risky transitions.
- The test environment, fixtures, and data assumptions available for E2E runs.
- Any existing journeys and the problems the team wants to avoid.

The agent should not assume every flow deserves an end-to-end test. If a journey is expensive,
unstable, or low value, the agent should recommend a narrower scope or a different test level.

## Step-by-Step Workflow

1. Identify the user goals. List the outcomes users care about most.
2. Identify the critical journeys:
   - Choose journeys that protect high-value outcomes.
   - Prioritize flows with high user impact or high regression risk.
   - Avoid choosing journeys just because they are easy to reach.
3. Define journey scope:
   - Set clear start and end points for each journey.
   - Decide what is in scope for the journey and what is not.
   - Keep each journey focused on one user goal where possible.
4. Map the key steps:
   - Identify the actions and transitions the journey must include.
   - Note the integration points, state changes, and external dependencies.
   - Flag steps that are fragile, slow, or expensive.
5. Choose assertions carefully:
   - Assert the outcome the user actually cares about.
   - Avoid asserting too many internal details that can break easily.
   - Include checks for success, error handling, and important side effects where relevant.
6. Reduce maintenance risk:
   - Prefer stable entry points and reliable state setup.
   - Avoid dependence on volatile UI details unless they are part of the user goal.
   - Use shared setup and data strategies that do not make journeys brittle.
7. Decide test level:
   - Choose end-to-end only where it adds value the lower levels do not provide.
   - Push lower-level concerns to unit or integration tests when possible.
   - Keep E2E journeys limited to what they are best at protecting.
8. Plan data and environment needs:
   - Identify the fixtures, state, or permissions the journey needs.
   - Note where realistic data is important and where it can be simplified.
   - Flag dependencies that make the journey hard to run reliably.
9. Prioritize and sequence:
   - Rank journeys by value, risk, and maintenance cost.
   - Start with the journeys that protect the most important outcomes.
   - Avoid building a large shallow suite before the core journeys are stable.
10. Document each journey’s intent, scope, and assertions so future work stays aligned.

## Output Format

Return a Markdown plan with the following structure:

- **Journey Goals**: the user outcomes the E2E suite should protect.
- **Selected Journeys**: the chosen journeys and why each was selected.
- **Journey Table**: one row per journey using these columns:

| Journey | Start State | Key Steps | Outcome Asserted | Maintenance Risk |

- **Scope Notes**: what is in scope for E2E and what is left to other test levels.
- **Assertion Guidance**: the kinds of outcomes to assert and the details to avoid.
- **Risk and Maintenance Notes**: the fragile points and how to reduce them.
- **Implementation Order**: the recommended sequence for building or stabilizing journeys.

## Guardrails & Anti-Patterns

- Do not recommend an E2E journey for every feature.
- Do not assert internal implementation details that are likely to change.
- Do not build brittle journeys around volatile UI or environment details.
- Do not ignore the maintenance cost when choosing journeys.
- Do not treat E2E as a replacement for lower-level tests.
- Do not hide the dependency or setup cost a journey requires.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the e2e-journey-planner skill to design end-to-end journeys for a checkout flow, a signup flow, and a password reset flow. The team wants a small, stable set of journeys that protect the most important user outcomes. Here are the main user goals, the risky integration points, and the current test environment constraints.

### Expected Output Summary

A concise plan with journey goals, a short list of selected journeys, and a journey table describing start state, key steps, the outcome asserted, and maintenance risk for each. The plan should favor the highest-value journeys first and leave lower-level checks to other test levels where appropriate. The maintenance notes should flag fragile dependencies and suggest ways to reduce them.

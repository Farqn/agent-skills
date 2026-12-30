---
name: cost-and-finops-estimator
description: >
  Model unit economics across compute, egress, storage, and LLM or API token usage so teams can
  estimate cost drivers, compare options, and spot expensive behavior early.
category: performance
tags: [cost, FinOps, unit-economics, compute, egress, storage, LLM-tokens, estimation]
version: 1.0.0
---

# Cost and FinOps Estimator

## Purpose & Scope

This skill guides an AI agent through estimating and comparing cost drivers for a system or feature.
The agent focuses on the unit economics behind compute, data transfer, storage, and external API
or token usage, and on spotting behaviors that can make costs scale badly.

Scope: cost modeling, unit-cost breakdown, usage-to-cost translation, comparison of alternatives,
and cost-sensitive design flags. Out of scope: exact billing from a provider, financial commitment
or negotiation, and full FinOps program design unless the project provides that context.

## When to Use / When NOT to Use

### When to Use

- A feature or system has cost drivers that should be estimated before build or scale.
- The team wants to compare implementation options by likely cost, not just by convenience.
- There is risk of expensive compute, egress, storage, or token usage at scale.
- The team wants to flag cost-sensitive behavior early in design or review.

### When NOT to Use

- The question is only about functionality with negligible cost impact.
- The team already has accurate provider billing and no need for estimation logic.
- The agent cannot identify the resources, usage, or pricing drivers involved.
- The request is to produce an exact bill or contract term without the needed data.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The components, services, or APIs involved in the workload.
- The expected usage patterns, volumes, and growth assumptions.
- The unit-cost drivers that matter, such as compute time, requests, data transferred, stored bytes, or tokens.
- Any fixed costs, minimums, or tiered pricing relevant to the estimate.
- The alternatives being compared, if any.

The agent should not invent precise provider prices without the data to support them. If pricing is
uncertain, the agent should model the drivers and make the assumptions explicit instead of faking
precision.

## Step-by-Step Workflow

1. Identify the cost drivers. List the resources and services that can generate cost.
2. Define the usage model:
   - Estimate request volume, compute duration, data transferred, stored amount, or token usage.
   - Include typical, peak, and growth scenarios where they matter.
   - Separate one-time cost from recurring cost.
3. Translate usage into unit economics:
   - Map each driver to its cost unit, such as per hour, per request, per GB, or per token.
   - Show how changes in usage affect total cost.
   - Flag drivers that scale worse than others.
4. Compare alternatives:
   - Estimate the cost of different implementation choices.
   - Compare trade-offs in cost, complexity, and performance.
   - Avoid selecting an option solely because it looks cheaper on one driver.
5. Spot cost traps:
   - Identify repeated calls, excessive data transfer, oversized payloads, or unnecessary token usage.
   - Look for behavior that can amplify cost under load.
   - Flag design choices that make cost grow faster than value.
6. Model sensitivity:
   - Show which assumptions matter most.
   - Test how the estimate changes with higher traffic, larger payloads, or longer retention.
   - Flag assumptions that could swing the result significantly.
7. Include fixed and indirect costs:
   - Account for minimums, base charges, and operational overhead where relevant.
   - Note costs that are easy to miss, such as cross-region transfer or retrieval fees.
   - Flag hidden cost drivers that are often overlooked.
8. Recommend cost-aware design choices:
   - Suggest caching, batching, compression, reuse, or rate shaping where they reduce cost without hurting the goal.
   - Recommend the cheapest credible option for the required quality level.
   - Avoid cutting cost in ways that create larger technical risk.
9. Document assumptions:
   - State what is estimated, what is assumed, and what is still unknown.
   - Make the estimate traceable so it can be revised.
   - Avoid presenting uncertain numbers as certain.
10. Summarize the cost drivers, the comparison, and the choices that most affect total cost.

## Output Format

Return a Markdown estimate note with the following structure:

- **Workload Summary**: the system or feature being estimated.
- **Cost Driver Table**: one row per driver using these columns:

| Driver | Unit | Assumed Usage | Cost Sensitivity | Notes |

- **Scenario Comparison**: the estimated cost under different usage or design options.
- **Cost Traps**: the behaviors most likely to inflate cost.
- **Recommendations**: cost-aware design choices and trade-offs.
- **Assumptions and Uncertainty**: the assumptions behind the estimate and what could change it.

Keep the estimate useful for comparison, not falsely precise. If a driver is unknown, say what would define it.

## Guardrails & Anti-Patterns

- Do not present guessed prices as exact provider billing.
- Do not ignore indirect or fixed costs that affect the total.
- Do not optimize cost in a way that defeats the system’s purpose.
- Do not assume one driver dominates without checking the others.
- Do not hide the assumptions behind the estimate.
- Do not treat a rough estimate as a commitment.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the cost-and-finops-estimator skill to compare two approaches for a document summarization feature. One approach calls an external LLM API per document, and the other uses a smaller local model with higher compute but fewer tokens exported. Here are the expected document volume, average document size, and the cost drivers we care about.

### Expected Output Summary

A concise estimate note with a workload summary, a cost driver table covering API token usage, compute time, and data transfer, a scenario comparison between the external API and local model approaches, a list of cost traps such as repeated large prompts or uncompressed data, and recommendations that show which approach is more cost-sensitive under different volumes. The note should state its assumptions clearly and avoid claiming an exact bill.

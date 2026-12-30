---
name: skill-eval-and-trigger-tuning
description: >
  Tune SKILL.md descriptions, inputs, and guardrails against false trigger positives and negatives
  so the skill fires when it should and stays quiet when it should not.
category: workflow
tags: [skill-tuning, trigger-tuning, evaluation, false-positive, false-negative, SKILL.md, agent]
version: 1.0.0
---

# Skill Eval and Trigger Tuning

## Purpose & Scope

This skill guides an AI agent through evaluating and tuning a SKILL.md skill so it is triggered in
the right situations and avoided in the wrong ones. The agent focuses on description clarity,
trigger signals, and guardrails that reduce both false positives and false negatives.

Scope: skill description review, trigger criteria refinement, input and prerequisite clarity, and
guardrail tuning. Out of scope: changing the underlying agent platform, inventing new skill
categories, and judging skills the agent cannot observe in practice.

## When to Use / When NOT to Use

### When to Use

- A skill is being triggered too often, too rarely, or in the wrong situations.
- The description, trigger criteria, or guardrails are unclear or too broad.
- The team wants to improve the balance between coverage and precision.
- A skill is mature enough to tune but still producing noisy matches.

### When NOT to Use

- The skill is brand new and has not been used enough to evaluate.
- The skill is not triggering problems and the review is only cosmetic.
- The agent cannot observe how the skill is used or matched in practice.
- The request is to rewrite the skill without any evaluation target.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The SKILL.md skill under review and its current description, triggers, and guardrails.
- Examples of situations where the skill should and should not fire.
- Observations of false triggers, missed triggers, or confusing matches, if any.
- The context in which the skill is used, such as the kind of codebase, task, or prompt patterns involved.
- Any constraints on how specific or broad the skill should be.

The agent should not tune a skill based only on abstract preference. If the goal is to reduce false
positives or false negatives, the agent should tie the tuning to real trigger situations.

## Step-by-Step Workflow

1. Read the current skill definition. Understand what the skill does and when it is meant to fire.
2. Assess the description:
   - Check whether the description states the action, context, and outcome clearly.
   - Look for language that is too vague, too narrow, or too promotional.
   - Flag descriptions that invite the wrong kind of trigger.
3. Assess the trigger criteria:
   - Identify the signals that should cause the skill to be used.
   - Look for triggers that are too broad, too narrow, or overlap with other skills.
   - Flag criteria that create false positives or false negatives.
4. Assess the “when not to use” section:
   - Check whether the exclusions sharply describe the wrong situations.
   - Look for missing exclusions that let the skill over-trigger.
   - Flag exclusions that are so broad they suppress useful use.
5. Assess inputs and prerequisites:
   - Determine whether the skill tells the agent what context it needs.
   - Look for prerequisites that are unclear or unrealistic.
   - Flag missing prerequisites that cause bad matches or poor execution.
6. Assess guardrails:
   - Review what the skill says not to do.
   - Check whether the guardrails reduce misuse without killing useful use.
   - Flag guardrails that are too weak, too strong, or too generic.
7. Compare against example situations:
   - Match the skill’s definition against the situations where it should and should not fire.
   - Identify where the current wording would mislead a trigger decision.
   - Note the specific wording or criteria that cause the mismatch.
8. Propose targeted edits:
   - Tighten wording that broadens the skill too much.
   - Add missing exclusions where the skill over-triggers.
   - Add clarifying triggers where the skill is missed.
   - Keep edits focused on trigger quality, not unnecessary rewriting.
9. Check for overlap with other skills:
   - Identify whether the skill is duplicate, adjacent, or easily confused with another.
   - Suggest how to distinguish it more clearly.
   - Flag overlap that causes the wrong skill to be selected.
10. Summarize the tuning changes and the trigger behavior they are meant to improve.

## Output Format

Return a Markdown tuning note with the following structure:

- **Skill Under Review**: the skill name and current intent.
- **Trigger Assessment**: where the skill triggers correctly, over-triggers, or under-triggers.
- **Findings Table**: one row per issue using these columns:

| Severity | Area | Issue | Current Wording/Issue | Suggested Tuning |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| High | The skill’s trigger or guardrail behavior causes frequent wrong matches. |
| Medium | The skill has a meaningful clarity or overlap issue worth fixing. |
| Low | A refinement that may improve precision or recall slightly. |

- **Recommended Edits**: the specific wording, trigger, or guardrail changes proposed.
- **Overlap Notes**: any confusion with other skills and how to distinguish them.
- **Expected Effect**: what the tuning should improve, such as fewer false positives or fewer missed triggers.

## Guardrails & Anti-Patterns

- Do not tune a skill based only on taste; tie changes to trigger situations.
- Do not make the description so broad that it matches everything.
- Do not make the exclusions so broad that the skill rarely fires.
- Do not invent trigger scenarios that are not realistic for the skill.
- Do not ignore overlap with other skills.
- Do not hide uncertainty about how the skill is actually used.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the skill-eval-and-trigger-tuning skill on our test-generator skill. It sometimes fires on trivial code changes where a test is not worth writing, and sometimes it is missed when a module has clear edge-case risk. Here is the current skill definition, the situations where it over-triggers, and the situations where it should fire but does not.

### Expected Output Summary

A concise tuning note with a trigger assessment showing where the skill over-triggers and where it is missed, a findings table with specific wording or criteria issues, recommended edits to tighten the trigger language and improve the “when not to use” exclusions, overlap notes if another skill is easily confused with it, and the expected effect of the changes on false positives and false negatives.

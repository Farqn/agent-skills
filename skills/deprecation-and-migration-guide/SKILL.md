---
name: deprecation-and-migration-guide
description: >
  Draft breaking-change notices, codemods, migration timelines, and sunset checklists so users can
  move off deprecated APIs, features, or config without surprise.
category: documentation
tags: [deprecation, migration-guide, breaking-change, codemod, sunset, timeline, documentation]
version: 1.0.0
---

# Deprecation and Migration Guide

## Purpose & Scope

This skill guides an AI agent through writing a clear deprecation and migration guide. The agent
explains what is being deprecated, why, when it will be removed, and how users should move to the
replacement with as little friction as possible.

Scope: breaking-change notices, migration steps, codemod or automated transformation guidance,
timelines, sunset checklists, and communication structure. Out of scope: deciding business
deprecation policy, legal review, or product strategy unless the project provides that context.

## When to Use / When NOT to Use

### When to Use

- An API, feature, config, or behavior is being deprecated or removed.
- Users need a migration path that is concrete and easy to follow.
- The change may break existing integrations, scripts, or workflows.
- The team wants a timeline and checklist to coordinate the sunset.

### When NOT to Use

- The change is purely additive and does not deprecate anything.
- There is no replacement or migration path to document.
- The request is only to announce a change without explaining how to move forward.
- The agent cannot identify what is deprecated or what replaces it.

## Inputs & Prerequisites

Before starting, the agent should collect:

- What is being deprecated or removed and what replaces it.
- The reason for the change, if relevant.
- The effective dates, deprecation window, and sunset timing, if known.
- The impact on users, integrations, or internal consumers.
- Any automated migration help, examples, or edge cases to cover.

The agent should not invent dates, replacement behavior, or migration steps that do not exist. If a
detail is uncertain, the guide should say so rather than overpromise.

## Step-by-Step Workflow

1. State the deprecation clearly. Name what is being deprecated or removed and what the replacement is.
2. Explain the reason:
   - Give the motivation in plain language.
   - Avoid vague justification that does not help users decide what to do.
   - Keep the explanation brief and relevant.
3. Define the timeline:
   - State when the deprecation begins and when removal is expected.
   - Clarify whether the deprecated thing still works during the transition.
   - Flag any milestone or cutoff users should know about.
4. Describe the impact:
   - Explain who is affected and what breaks or changes.
   - Identify integration, script, or workflow risks.
   - Note differences between user-facing and internal impact.
5. Provide the migration steps:
   - Give a concrete sequence users can follow.
   - Include what to change, what to remove, and what to validate.
   - Avoid vague advice like “update your usage” without specifics.
6. Provide examples:
   - Show before and after usage where possible.
   - Keep examples minimal and accurate.
   - Avoid examples that introduce new confusion.
7. Include automated help where possible:
   - Describe codemods, search-and-replace guidance, or other migration aids.
   - Explain what the automation does and what still needs human review.
   - Flag limitations so users do not trust it blindly.
8. Cover edge cases and gotchas:
   - Note behavior that is easy to miss, such as default values, fallbacks, or combos with other features.
   - Highlight common mistakes during migration.
   - Flag differences that depend on environment or configuration.
9. Provide a sunset checklist:
   - List the actions users should complete before the removal date.
   - Include verification steps and any rollback considerations.
   - Keep the checklist actionable and scannable.
10. Review the guide for clarity and completeness:
    - Make sure a user can understand what is changing and how to move forward.
    - Check that the timeline, steps, and examples agree with each other.
    - Flag anything that still needs confirmation.

## Output Format

Return a Markdown migration guide with the following sections, in this order:

- **Summary**: what is deprecated or removed and what replaces it.
- **Reason**: why the change is happening.
- **Timeline**: deprecation start, sunset date, and any key milestones.
- **Impact**: who is affected and what changes for them.
- **Migration Steps**: the concrete actions to move to the replacement.
- **Examples**: before and after usage where helpful.
- **Automated Help**: codemods, scripts, or assisted migration notes.
- **Edge Cases and Gotchas**: common pitfalls and special cases.
- **Sunset Checklist**: the actions to complete before removal.
- **Questions or Gaps**: anything still uncertain or needing review.

Keep the guide practical. If a user can read it and act without guessing, it is doing its job.

## Guardrails & Anti-Patterns

- Do not announce a removal without a replacement or migration path.
- Do not invent dates or behavior the project has not defined.
- Do not write migration steps so vague that users must guess.
- Do not hide breaking impact behind optimistic wording.
- Do not provide examples that contradict the real replacement behavior.
- Do not ignore edge cases that can block migration.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the deprecation-and-migration-guide skill to document the deprecation of our old search API endpoint. It will be replaced by a new search endpoint with a different query shape and pagination model. The sunset date is two months away. Here is the old endpoint, the new endpoint, the migration steps, and the known edge cases.

### Expected Output Summary

A concise migration guide with a summary of the deprecated endpoint and its replacement, the reason for the change, the deprecation and sunset timeline, the impact on users, concrete migration steps, before-and-after examples, any codemod or assisted migration notes, the edge cases to watch for, and a sunset checklist. The guide should help users move to the new endpoint before the old one is removed.

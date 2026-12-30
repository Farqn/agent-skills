---
name: release-readiness-checklist
description: >
  Consolidate migration, feature flag, rollback, docs, and smoke-test gates into one release
  readiness checklist so launches do not miss a critical pre-release step.
category: workflow
tags: [release, readiness, checklist, migration, feature-flag, rollback, docs, smoke-test]
version: 1.0.0
---

# Release Readiness Checklist

## Purpose & Scope

This skill guides an AI agent through assembling a release readiness checklist for a software
release. The agent makes sure the common gates around migration, flags, rollback, documentation,
and verification are considered before launch.

Scope: pre-release checks for code, data, configuration, feature flags, documentation, smoke tests,
and rollback readiness. Out of scope: deciding product priorities, creating the release itself, and
full organizational release policy unless the project provides that context.

## When to Use / When NOT to Use

### When to Use

- A release is approaching and the team wants a shared readiness check.
- The change includes migrations, flags, config, or consumer-visible behavior.
- The team wants to avoid missing a basic pre-launch step.
- The release may affect users, downstream systems, or operations.

### When NOT to Use

- The change is not a release and has no launch impact.
- The release is trivial and already covered by existing checks.
- The team has a stricter release process that should take precedence.
- The agent cannot identify the release contents or the systems involved.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The release contents, including features, fixes, migrations, and config changes.
- The systems, services, or user surfaces affected.
- Any feature flags, migrations, or rollback plans involved.
- The documentation, notifications, and support needs, if any.
- The smoke tests, verification steps, and monitoring that will be used after launch.

The agent should not assume a release is ready just because code ismerged. If the release touches
data, flags, or user behavior, the agent should make sure those areas are checked explicitly.

## Step-by-Step Workflow

1. List the release contents. Identify what is changing and what surfaces are affected.
2. Check code and integration readiness:
   - Confirm the relevant code changes are complete and reviewed.
   - Check for dependencies, integrations, or consumers that may be affected.
   - Flag changes that need coordination with other teams or systems.
3. Check migration readiness:
   - Identify any database, schema, or data migrations.
   - Confirm the migration order, reversibility, and expected impact.
   - Flag migrations that need care during deploy or rollback.
4. Check feature flag readiness:
   - Identify which features are gated and how they will be toggled.
   - Confirm flag defaults, rollouts, and cleanup plans.
   - Flag flags that may be left on too long or misconfigured at launch.
5. Check rollback readiness:
   - Determine what can be rolled back and how.
   - Identify the safest rollback path if something goes wrong.
   - Flag changes that are hard to reverse or that lack a rollback plan.
6. Check configuration and environment readiness:
   - Confirm config changes, secrets, and environment-specific settings are correct.
   - Look for differences between staging and production that may matter.
   - Flag config gaps that could cause launch-time failures.
7. Check documentation and communication:
   - Identify user-facing, internal, or operational docs that need updating.
   - Confirm release notes, support notes, or runbooks are ready.
   - Flag releases that change behavior without corresponding documentation.
8. Check verification and smoke tests:
   - Identify the smoke tests or verification steps to run after launch.
   - Confirm the checks cover the critical paths.
   - Flag releases missing basic post-launch verification.
9. Check monitoring and response:
   - Confirm the release has visible signals for errors, regressions, or degradation.
   - Identify who will watch the release and what to do if a problem appears.
   - Flag releases that lack adequate post-launch visibility.
10. Consolidate the checklist into a clear go/no-go view, with the items that must be satisfied before release.

## Output Format

Return a Markdown checklist with the following structure:

- **Release Summary**: the release contents and affected surfaces.
- **Readiness Checklist Table**: one row per check using these columns:

| Category | Check | Status | Notes |

- **Categories**:

| Category | Meaning |
| --- | --- |
| Code and integration | Changes, review, dependencies, and consumer impact. |
| Migration | Schema, data, or config migrations and their safety. |
| Feature flags | Flag defaults, rollout, and cleanup. |
| Rollback | Reversibility and rollback path. |
| Configuration | Environment, config, and secret readiness. |
| Documentation | Release notes, runbooks, and user-facing updates. |
| Verification | Smoke tests and post-launch checks. |
| Monitoring | Visibility and response readiness. |

- **Go/No-Go Notes**: the items that are not yet satisfied and the risks they represent.
- **Launch Actions**: the final steps to complete before release.

Keep the checklist practical and specific to the release. If an item does not apply, say so instead of leaving it vague.

## Guardrails & Anti-Patterns

- Do not treat a code review as proof of release readiness.
- Do not ignore migrations, flags, or rollback just because the feature is small.
- Do not assume documentation is optional if behavior is changing.
- Do not skip smoke tests or monitoring for a launch that affects users.
- Do not hide open risks behind a generic “ready” status.
- Do not invent launch steps the team does not actually need.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the release-readiness-checklist skill for a release that adds a new user preference, includes a small database migration, toggles a feature flag, updates user-facing docs, and needs a smoke test after deploy. Here are the release contents, the migration and flag details, and the current state of the docs and tests.

### Expected Output Summary

A concise checklist with a release summary, a readiness table covering code and integration, migration, feature flags, rollback, configuration, documentation, verification, and monitoring, go/no-go notes for any unfinished items, and a short list of final launch actions. The checklist should make the missing pieces obvious and tie each check to the release’s actual contents.

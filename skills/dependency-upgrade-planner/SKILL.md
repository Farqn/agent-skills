---
name: dependency-upgrade-planner
description: >
  Plan safe package and dependency upgrades by analyzing breaking changes, peer dependency
  conflicts, major version jump order, deprecation replacements, lockfile hygiene, and
  targeted verification tests before the upgrade is applied.
category: workflow
tags: [dependencies, upgrade, package, lockfile, breaking-change, peer-dependency, planning, verification]
version: 1.0.0
---

# Dependency Upgrade Planner

## Purpose & Scope

This skill guides an AI agent through planning a dependency upgrade in a way that reduces
surprise during rollout. The agent looks at what is changing, what may break, what must move
first, and which verification steps are worth running before and after the change.

Scope: direct and transitive dependency upgrades, major version jumps, peer dependency and
conflict resolution, deprecation replacements, lockfile consistency, and verification planning.
Out of scope: blind bulk upgrades with no review, full application rewrite decisions, and
guessing release timing without project context.

## When to Use / When NOT to Use

### When to Use

- A package needs a patch, minor, or major upgrade and the team wants a safe plan.
- There are known breaking changes, deprecations, or conflicts in the upgrade path.
- The dependency tree is tangled and the team wants to order the changes sensibly.
- The team wants targeted tests or checks instead of guessing whether the upgrade is safe.

### When NOT to Use

- The upgrade is trivial and has no realistic impact on the project.
- There is no lockfile, manifest, or dependency information to review.
- The team is already blocked by unrelated problems and needs those solved first.
- The project does not have a way to verify the change after upgrade.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The manifest and lockfile for the relevant package manager.
- The current versions of the dependency and any closely related packages.
- The target version or upgrade range, if known.
- Release notes, changelog entries, migration guides, or deprecation notices for the change.
- Any constraints such as peer dependencies, framework compatibility, or pinned tooling.

The agent should not assume the latest version is always the right target. If the upgrade is
motivated by a security, bug, or feature need, the agent should tie the plan to that need.

## Step-by-Step Workflow

1. Identify the dependency and the reason for upgrading. State the current version, the target version, and the motivation.
2. Read the release notes or changelog for the versions between current and target:
   - Look for breaking changes, removed APIs, changed defaults, and deprecations.
   - Note migration steps, required configuration changes, and replacement packages.
   - Flag changes that affect the project's usage directly.
3. Check peer dependencies and conflicts:
   - Identify packages that depend on a different version of the same dependency.
   - Look for conflicts introduced by the upgrade.
   - Note where the project may need a coordinated upgrade of related packages.
4. Decide the upgrade order:
   - Upgrade dependencies that are prerequisites before the ones that depend on them.
   - Separate high-risk major jumps from lower-risk patches and minors.
   - Consider whether multiple related packages should move together.
5. Check deprecation and replacement paths:
   - Identify deprecated APIs or packages used by the project.
   - Find the recommended replacement or updated usage pattern.
   - Flag behavior that may disappear or change after the upgrade.
6. Review lockfile hygiene:
   - Look for stale entries, duplicate resolutions, or drift between manifest and lockfile.
   - Identify whether the upgrade should be done with a clean lockfile update or a constrained one.
   - Note any unlikely resolution that could surprise the team later.
7. Identify the blast radius:
   - List the parts of the project most likely to be affected.
   - Include public API usage, configuration, build steps, runtime behavior, and tests.
   - Separate likely impact from speculative impact.
8. Plan verification tests:
   - Choose tests that cover the dependency's real usage in the project.
   - Include a smoke check, a regression check around the changed behavior, and any migration-specific test.
   - Avoid assuming full coverage is enough if the critical paths are not covered.
9. Plan the rollout shape:
   - Decide whether the change should land in a branch, behind a feature flag, or in a controlled release.
   - Note any rollback steps if the upgrade causes trouble.
   - Keep the plan tied to the project's normal release practice.
10. Summarize the plan as a sequence: reason, risk, order, verification, and rollback.

## Output Format

Return a Markdown plan with the following sections, in this order:

- **Upgrade Goal**: the dependency, current version, target version, and reason.
- **Change Summary**: the key breaking changes, deprecations, and replacements found.
- **Conflict Review**: peer dependency or resolution issues that affect the upgrade.
- **Recommended Order**: the sequence of changes and why that order matters.
- **Verification Plan**: the tests or checks to run before and after the upgrade.
- **Rollback or Recovery**: how to back out or mitigate if the upgrade causes problems.
- **Risks and Assumptions**: what is known, what is inferred, and what still needs human review.

Keep the plan concrete. If the release notes are ambiguous or the lockfile is unreadable, say so instead of guessing.

## Guardrails & Anti-Patterns

- Do not recommend upgrading everything at once just because it is possible.
- Do not treat a major version change as automatically safe, and do not treat it as automatically dangerous without checking the notes.
- Do not invent breaking changes that the release notes do not mention.
- Do not ignore peer dependencyConflicts that the project will have to solve.
- Do not skip verification planning and assume the build passing is enough.
- Do not hide the difference between a patch, a minor, and a major upgrade when the team needs that distinction.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the dependency-upgrade-planner skill to plan an upgrade from package version 2.4 to 3.1. The project also depends on a plugin that may not support the new major version yet. Here is the manifest, the lockfile, and the release notes for the versions in between.

### Expected Output Summary

A concrete plan stating the upgrade goal, the breaking changes and deprecations found in the release notes, any plugin or peer dependency conflict that affects the order, the recommended upgrade sequence, and a verification plan covering the plugin's integration points and the project's main usage of the package. The rollback notes should say what to do if the plugin fails after the upgrade. If the plugin compatibility is unclear, the plan should flag that as a decision point.

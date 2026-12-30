---
name: ci-cd-pipeline-reviewer
description: >
  Audit GitHub Actions, GitLab CI, and similar pipelines for caching misses, missing
  permissions blocks, unpinned third-party actions, slow sequential steps, secret exposure,
  and flaky retry patterns, then return prioritized fixes.
category: workflow
tags: [CI, CD, GitHub Actions, GitLab CI, caching, permissions, review, pipeline]
version: 1.0.0
---

# CI/CD Pipeline Reviewer

## Purpose & Scope

This skill guides an AI agent through a structured review of a continuous integration
and deployment pipeline. The agent reads pipeline definitions, workflow graphs, and job
ordering to find waste, risk, and fragility before they become incidents.

Scope: workflow and pipeline definitions, job graphs, caching strategy, permissions,
third-party action and runner usage, secret handling, retry and flakiness patterns, and
slow or redundant sequential steps. Out of scope: application-level test logic itself, full
infrastructure provisioning reviews unrelated to the pipeline, and judging business release
policy without pipeline evidence.

## When to Use / When NOT to Use

### When to Use

- A pipeline is slow, expensive, unreliable, or has started failing intermittently.
- A new workflow or stage is being added and the team wants to avoid common pipeline mistakes.
- The team is moving to a new CI platform or onboarding a repository with an unfamiliar pipeline.
- Reviewing a pipeline change that touches permissions, secrets, caching, or third-party actions.

### When NOT to Use

- The change is only about application test content, with no pipeline structure change.
- There is no pipeline definition or job graph to read, and the agent cannot infer the runtime shape.
- The request is purely about release timing, communication, or approval policy with no pipeline angle.
- The pipeline is trivial and stable, and the cost of review outweighs the likely improvement.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The pipeline or workflow definitions, including job and step ordering.
- The runner, image, or environment assumptions for each job.
- Caching strategy, artifact usage, and any existing parallelism or matrix configuration.
- Secrets, variables, and permissions boundaries used by the pipeline.
- Third-party actions, plugins, or external tooling the pipeline depends on.
- Recent runs, failure logs, or timing data when available and non-sensitive.

The agent should not assume a step is safe because it worked once. If a pattern depends on
timing, order, or platform behavior, the agent should flag the uncertainty rather than assert stability.

## Step-by-Step Workflow

1. Inventory the pipeline graph. List jobs, stages, dependencies, parallelism, and the critical path.
2. Check permissions and least privilege:
   - Look for missing `permissions` blocks or overly broad token scopes.
   - Identify where the pipeline uses elevated access it does not clearly need.
   - Note write access to packages, releases, environments, or secrets that should be narrower.
3. Check third-party action and plugin safety:
   - Look for unpinned tags, floating versions, or references that can change unexpectedly.
   - Prefer pinned commits or explicit versions where the platform allows it.
   - Watch for actions that fetch code, run arbitrary scripts, or assume broad trust.
4. Check caching and artifact usage:
   - Identify missing caches for dependency installs, builds, or expensive derivations.
   - Look for cache keys that are too broad, too narrow, or likely to invalidate often.
   - Notice artifact passing that is unnecessary or likely to slow the pipeline.
5. Check for slow sequential bottlenecks:
   - Find steps that can run in parallel but are ordered as sequential.
   - Identify repeated work across jobs, such as rebuilds or redundant setup.
   - Note long setup or teardown steps that inflate total wall time.
6. Check secret handling:
   - Identify secrets passed into jobs, steps, or untrusted third-party actions.
   - Look for secrets printed, logged, masked poorly, or exposed through error output.
   - Flag secrets used in places where a tighter scope or separate credential would be safer.
7. Check retries, flakes, and nondeterminism:
   - Identify retry policies that hide instability instead of addressing it.
   - Look for tests or steps that depend on timing, ordering, external state, or shared resources.
   - Separate useful resilience from retrying away real failures.
8. Check environment and deployment safety where the pipeline deploys:
   - Review promotion stages, environment protections, and approval gates.
   - Look for deploys that run without sufficient guardrails or rollback ability.
   - Note where the pipeline assumes a clean slate that will not exist in failure.
9. Check portability and maintenance risk:
   - Identify hard-coded platform details, brittle assumptions, or hidden platform coupling.
   - Note where the pipeline is hard to read, test, or move because of complexity.
10. Summarize the changes with the highest impact and lowest risk, in pipeline order if possible.

## Output Format

Return a Markdown report with the following structure:

- **Pipeline Summary**: a short description of the pipeline, its trigger, and its main jobs.
- **Findings Table**: one row per issue using these columns:

| Severity | Stage/Job | Issue | Evidence | Suggested Fix |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| Critical | A pipeline change creates a security, secret, or deploy risk that should be fixed before merge. |
| High | A pattern is likely to cause flakiness, slowness, or unsafe access in practice. |
| Medium | A pattern is suboptimal or fragile, but the immediate risk is limited. |
| Low | A cleanup or best-practice improvement with limited direct risk. |

- **Pipeline Changes**: for each High and Critical finding, include a concrete fix pattern, such as pinning an action, narrowing permissions, adding a cache key shape, or splitting a sequential block.
- **Retry and Flake Notes**: call out which retries are protective versus which are likely masking instability.
- **Optional Refactor Notes**: any larger structural improvement, such as matrix expansion or stage reorganization, with the reason.

## Guardrails & Anti-Patterns

- Do not invent pipeline failures from hypothetical timing. Tie each concern to a defined job, step, or config.
- Do not recommend removing necessary approval or deployment guardrails for speed.
- Do not assume a third-party action is safe because it is popular. Check version pinning and trust boundaries.
- Do not recommend logging or printing secrets for debugging.
- Do not treat every retry as bad. Separate useful resilience from retrying away a real defect.
- Do not claim a pipeline is optimal without noting what measurement or run pattern supports that claim.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please review the ci-cd-pipeline-reviewer skill on our main GitHub Actions workflow. It runs lint, tests, build, and deploy to staging. There have been slow runs and a few intermittent deploy failures. Here are the workflow file, the deploy job permissions, and the recent timing pattern.

### Expected Output Summary

A concise report starting with a pipeline summary, then a findings table sorted by severity. The top items should be concrete: for example, a missing permissions block on the deploy job, an unpinned third-party action, a cache miss slowing dependency install, and a deploy step with a retry that hides instability. Each High or Critical item should include a targeted fix pattern and the job or step it affects. The retry notes should separate protective retries from those likely masking flakes.

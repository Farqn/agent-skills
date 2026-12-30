# Farqn/agent-skills

Reusable AI Agent Skills in SKILL.md format. Drop them into Cursor, Claude Code, Windsurf,
Google Antigravity, MCP/agent runners, or any custom agent that reads Markdown skill files.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Validate Skills](https://github.com/Farqn/agent-skills/actions/workflows/validate-skills.yml/badge.svg)](https://github.com/Farqn/agent-skills/actions/workflows/validate-skills.yml)
[![Skills: 50](https://img.shields.io/badge/Skills-50-7d7d7d)](./skills/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

## Why This Repo Exists

- **Zero-bloat curation.** Each skill is a single Markdown file with a strict structure, no framework lock-in, and no runtime dependency.
- **Automated CI validation.** Every push and pull request runs a validator that checks frontmatter, headings, naming, and placeholder text.
- **Agent-agnostic Markdown portability.** Skills are plain Markdown, so they work across agents that support SKILL.md files or equivalent skill folders.

## Quick Install

### Option A: Install with npx (if your tool supports it)

Only use this option if your agent or skill installer supports an `npx skills add` workflow. It is not a universal command.

```bash
npx skills add Farqn/agent-skills
```

To install a single skill, for example the security audit skill:

```bash
npx skills add Farqn/agent-skills --skill security-audit
```

### Option B: Clone and copy into your agent's skills folder

Clone the repository once, then copy the skills you want.

**macOS / Linux (Bash)**

This example copies skills into `~/.agent/skills/`. Replace that destination with the folder your agent actually uses.

```bash
# Clone the repo
git clone https://github.com/Farqn/agent-skills.git
cd agent-skills

# Copy all skills into an example default location
mkdir -p ~/.agent/skills
cp -r skills/* ~/.agent/skills/

# Or copy just one skill
mkdir -p ~/.claude/skills/security-audit
cp -r skills/security-audit/* ~/.claude/skills/security-audit/
```

**Windows (PowerShell)**

This example copies skills into `$HOME\.agent\skills\`. Replace that destination with the folder your agent actually uses.

```powershell
# Clone the repo
git clone https://github.com/Farqn/agent-skills.git
Set-Location agent-skills

# Copy all skills into an example default location
New-Item -ItemType Directory -Force -Path "$HOME\.agent\skills" | Out-Null
Copy-Item -Recurse -Path skills\* -Destination "$HOME\.agent\skills\"

# Or copy just one skill
New-Item -ItemType Directory -Force -Path "$HOME\.claude\skills\security-audit" | Out-Null
Copy-Item -Recurse -Path skills\security-audit\* -Destination "$HOME\.claude\skills\security-audit\"
```

Adjust the destination folder to match your agent. Common targets include `.agent/skills/`, `.claude/skills/`, and the skill directory your runner expects.

### Option C: Fetch a single SKILL.md directly

If you only want one file and do not want to clone anything:

**macOS / Linux (curl)**

```bash
curl -O https://raw.githubusercontent.com/Farqn/agent-skills/main/skills/security-audit/SKILL.md
```

**Windows (PowerShell)**

```powershell
Invoke-WebRequest -Uri https://raw.githubusercontent.com/Farqn/agent-skills/main/skills/security-audit/SKILL.md -OutFile security-audit-SKILL.md
```

## Skills Catalog

| Category | Skill | Purpose | Path |
| --- | --- | --- | --- |
| security | auth-and-session-reviewer | Audit JWT, cookie, OAuth, and session flows for token lifetime, rotation, revocation, CSRF protection, and session fixation risks | [./skills/auth-and-session-reviewer/SKILL.md](./skills/auth-and-session-reviewer/SKILL.md) |
| security | cors-csp-headers-auditor | Review CSP, HSTS, frame guards, CORS allowlists, and referrer and permissions headers for over-broad or missing protections | [./skills/cors-csp-headers-auditor/SKILL.md](./skills/cors-csp-headers-auditor/SKILL.md) |
| security | dependency-cve-triage | Triage lockfile CVEs by reachability, exploitability, and blast radius instead of raw scores | [./skills/dependency-cve-triage/SKILL.md](./skills/dependency-cve-triage/SKILL.md) |
| security | pii-data-minimization-review | Detect PII and sensitive data leakage across logs, telemetry, error payloads, and exports, then recommend minimization and masking changes | [./skills/pii-data-minimization-review/SKILL.md](./skills/pii-data-minimization-review/SKILL.md) |
| security | secrets-and-env-auditor | Audit .env templates, log redaction, key rotation paths, and secret-scanning boundaries to reduce accidental secret exposure | [./skills/secrets-and-env-auditor/SKILL.md](./skills/secrets-and-env-auditor/SKILL.md) |
| security | supply-chain-provenance-check | Verify provenance attestations, checksums, pinned digests, and package or action trust for dependencies and builds | [./skills/supply-chain-provenance-check/SKILL.md](./skills/supply-chain-provenance-check/SKILL.md) |
| security | docker-container-hardener | Review Dockerfiles and docker-compose files for root execution, bloated base images, missing multi-stage builds, leaked build secrets, missing .dockerignore, unpinned tags, and resource or healthcheck gaps | [./skills/docker-container-hardener/SKILL.md](./skills/docker-container-hardener/SKILL.md) |
| security | security-audit | Run a systematic security audit for injection, auth, secrets, SSRF, deserialization, and dependency risks | [./skills/security-audit/SKILL.md](./skills/security-audit/SKILL.md) |
| review | api-design-review | Review REST and GraphQL API design for naming, verbs, status codes, idempotency, pagination, validation, errors, and versioning | [./skills/api-design-review/SKILL.md](./skills/api-design-review/SKILL.md) |
| review | error-handling-reviewer | Review error handling paths for swallowed exceptions, overly broad catch blocks, leaked stack traces, missing timeouts and retries, inconsistent error envelopes, and poor diagnostic context | [./skills/error-handling-reviewer/SKILL.md](./skills/error-handling-reviewer/SKILL.md) |
| review | pr-code-reviewer | Review pull request diffs by impact, with blocking, suggestion, and nit comment labels | [./skills/pr-code-reviewer/SKILL.md](./skills/pr-code-reviewer/SKILL.md) |
| testing | contract-and-schema-testing | Validate OpenAPI, JSON Schema, GraphQL, and event contracts for backward compatibility and clear evolution rules | [./skills/contract-and-schema-testing/SKILL.md](./skills/contract-and-schema-testing/SKILL.md) |
| testing | e2e-journey-planner | Design high-value, low-maintenance end-to-end journeys for critical user flows | [./skills/e2e-journey-planner/SKILL.md](./skills/e2e-journey-planner/SKILL.md) |
| testing | flaky-test-quarantine | Isolate and diagnose non-deterministic tests caused by timing, shared state, or network order, then decide whether to quarantine, fix, or remove | [./skills/flaky-test-quarantine/SKILL.md](./skills/flaky-test-quarantine/SKILL.md) |
| testing | load-and-stress-test-spec | Define realistic load profiles, concurrency targets, bottleneck hypotheses, and pass/fail gates for load and stress testing | [./skills/load-and-stress-test-spec/SKILL.md](./skills/load-and-stress-test-spec/SKILL.md) |
| testing | mutation-and-boundary-audit | Spot weak assertions, missing boundary values, and dead branches in test suites, then recommend stronger checks | [./skills/mutation-and-boundary-audit/SKILL.md](./skills/mutation-and-boundary-audit/SKILL.md) |
| testing | test-generator | Generate edge-case-driven unit and integration tests using Arrange-Act-Assert and boundary value analysis | [./skills/test-generator/SKILL.md](./skills/test-generator/SKILL.md) |
| engineering | api-client-resilience | Design and review outbound HTTP and SDK clients for timeouts, exponential backoff with jitter, idempotency keys, circuit breakers, rate-limit header handling, and graceful degradation | [./skills/api-client-resilience/SKILL.md](./skills/api-client-resilience/SKILL.md) |
| engineering | cache-invalidation-strategy | Choose TTLs, write-through and write-behind patterns, stampede guards, and consistency trade-offs so caches help performance without serving stale data | [./skills/cache-invalidation-strategy/SKILL.md](./skills/cache-invalidation-strategy/SKILL.md) |
| engineering | cli-ux-and-exit-codes | Audit CLI flags, --json output, TTY versus non-TTY behavior, and standard exit codes so command-line tools behave predictably and are easy to script | [./skills/cli-ux-and-exit-codes/SKILL.md](./skills/cli-ux-and-exit-codes/SKILL.md) |
| engineering | data-modeling-normalizer | Review relational schemas for missing foreign keys, weak constraints, poor enum usage, and historical modeling gaps | [./skills/data-modeling-normalizer/SKILL.md](./skills/data-modeling-normalizer/SKILL.md) |
| engineering | event-schema-evolution | Manage broker and webhook event schema versioning, upcasting, and consumer rollout order so event changes ship without breaking existing consumers | [./skills/event-schema-evolution/SKILL.md](./skills/event-schema-evolution/SKILL.md) |
| engineering | frontend-accessibility-audit | Audit HTML, JSX, and UI components against WCAG basics: semantic landmarks, keyboard navigation, focus management, ARIA misuse, color contrast, form labels and errors, alt text, and screen-reader announcements | [./skills/frontend-accessibility-audit/SKILL.md](./skills/frontend-accessibility-audit/SKILL.md) |
| engineering | monolith-to-modular-boundary | Carve module boundaries, break circular dependencies, and tighten public APIs so a large codebase can be split or understood in smaller, safer pieces | [./skills/monolith-to-modular-boundary/SKILL.md](./skills/monolith-to-modular-boundary/SKILL.md) |
| engineering | rate-limiting-and-quota-design | Design token-bucket and sliding-window rate limiters, burst handling, and retry feedback so limits protect the system without being unfair or opaque | [./skills/rate-limiting-and-quota-design/SKILL.md](./skills/rate-limiting-and-quota-design/SKILL.md) |
| engineering | refactor-safely | Perform behavior-preserving refactoring with characterization tests, small steps, and per-step verification | [./skills/refactor-safely/SKILL.md](./skills/refactor-safely/SKILL.md) |
| engineering | regex-builder-and-auditor | Design, explain, and audit regular expressions with explicit match and non-match test cases, edge-case checks, dialect clarity, and ReDoS detection | [./skills/regex-builder-and-auditor/SKILL.md](./skills/regex-builder-and-auditor/SKILL.md) |
| debugging | debug-root-cause | Debug failures by separating symptoms from root causes, narrowing the fault domain, and adding a regression test | [./skills/debug-root-cause/SKILL.md](./skills/debug-root-cause/SKILL.md) |
| debugging | incident-triage-playbook | Guide first-response incident triage, containment, rollback decisions, and status updates so responders can act quickly without losing clarity | [./skills/incident-triage-playbook/SKILL.md](./skills/incident-triage-playbook/SKILL.md) |
| debugging | regression-bisect-guide | Isolate a regression commit using a minimal repro, git bisect, and a clean verification script | [./skills/regression-bisect-guide/SKILL.md](./skills/regression-bisect-guide/SKILL.md) |
| documentation | architecture-decision-record | Produce concise, objective Architecture Decision Records with status, context, drivers, considered options and trade-offs, the final decision, and concrete consequences | [./skills/architecture-decision-record/SKILL.md](./skills/architecture-decision-record/SKILL.md) |
| documentation | deprecation-and-migration-guide | Draft breaking-change notices, codemods, migration timelines, and sunset checklists so users can move off deprecated APIs without surprise | [./skills/deprecation-and-migration-guide/SKILL.md](./skills/deprecation-and-migration-guide/SKILL.md) |
| documentation | incident-postmortem-writer | Draft blameless incident postmortems from raw logs, chat timelines, and metrics: executive summary, UTC timeline, impact, root cause versus contributing factors, detection gaps, and action items | [./skills/incident-postmortem-writer/SKILL.md](./skills/incident-postmortem-writer/SKILL.md) |
| documentation | openapi-spec-generator | Generate accurate OpenAPI specs from route handlers, schemas, and auth definitions, with clear paths, parameters, request and response shapes, and error cases | [./skills/openapi-spec-generator/SKILL.md](./skills/openapi-spec-generator/SKILL.md) |
| documentation | docs-writer | Write READMEs, quickstarts, API references, and ADRs with scannable structure and working copy-paste snippets | [./skills/docs-writer/SKILL.md](./skills/docs-writer/SKILL.md) |
| performance | api-client-resilience | Design and review outbound HTTP and SDK clients for timeouts, exponential backoff with jitter, idempotency keys, circuit breakers, rate-limit header handling, and graceful degradation | [./skills/api-client-resilience/SKILL.md](./skills/api-client-resilience/SKILL.md) |
| performance | backup-restore-drill-planner | Plan RPO- and RTO-aligned backups, integrity checks, and restore drills so recovery is verified before a real disaster forces it | [./skills/backup-restore-drill-planner/SKILL.md](./skills/backup-restore-drill-planner/SKILL.md) |
| performance | cache-invalidation-strategy | Choose TTLs, write-through and write-behind patterns, stampede guards, and consistency trade-offs so caches help performance without serving stale data | [./skills/cache-invalidation-strategy/SKILL.md](./skills/cache-invalidation-strategy/SKILL.md) |
| performance | cost-and-finops-estimator | Model unit economics across compute, egress, storage, and LLM or API token usage so teams can estimate cost drivers and compare options | [./skills/cost-and-finops-estimator/SKILL.md](./skills/cost-and-finops-estimator/SKILL.md) |
| performance | opentelemetry-tracing-review | Audit OpenTelemetry tracing for span boundaries, context propagation, cardinality, and sampling config so traces stay useful and economical | [./skills/opentelemetry-tracing-review/SKILL.md](./skills/opentelemetry-tracing-review/SKILL.md) |
| performance | performance-profiler | Analyze performance with measurement criteria first, then find N+1 queries, blocking I/O, re-renders, memory leaks, and caching pitfalls | [./skills/performance-profiler/SKILL.md](./skills/performance-profiler/SKILL.md) |
| performance | queue-and-worker-health-check | Inspect queue dead-letter queues, poison messages, consumer lag, concurrency, and graceful shutdown behavior to find reliability and processing health problems | [./skills/queue-and-worker-health-check/SKILL.md](./skills/queue-and-worker-health-check/SKILL.md) |
| database | backup-restore-drill-planner | Plan RPO- and RTO-aligned backups, integrity checks, and restore drills so recovery is verified before a real disaster forces it | [./skills/backup-restore-drill-planner/SKILL.md](./skills/backup-restore-drill-planner/SKILL.md) |
| database | data-modeling-normalizer | Review relational schemas for missing foreign keys, weak constraints, poor enum usage, and historical modeling gaps | [./skills/data-modeling-normalizer/SKILL.md](./skills/data-modeling-normalizer/SKILL.md) |
| database | migration-safety-check | Review database schema migrations for zero-downtime safety: blocking locks, destructive drops and renames, missing default and backfill phases, expand-and-contract rollouts, index creation strategy, and rollback plans | [./skills/migration-safety-check/SKILL.md](./skills/migration-safety-check/SKILL.md) |
| database | sql-query-optimizer | Optimize SQL using EXPLAIN plans, sargable predicates, composite and covering indexes, join strategy, keyset pagination, and lock contention | [./skills/sql-query-optimizer/SKILL.md](./skills/sql-query-optimizer/SKILL.md) |
| workflow | alerting-and-slo-designer | Define SLIs, SLOs, burn-rate alerts, noise reduction, and runbook links so alerts reflect real user impact and stay actionable | [./skills/alerting-and-slo-designer/SKILL.md](./skills/alerting-and-slo-designer/SKILL.md) |
| workflow | ci-cd-pipeline-reviewer | Audit GitHub Actions, GitLab CI, and similar pipelines for caching misses, missing permissions blocks, unpinned actions, slow sequential steps, secret exposure, and flaky retry patterns | [./skills/ci-cd-pipeline-reviewer/SKILL.md](./skills/ci-cd-pipeline-reviewer/SKILL.md) |
| workflow | dependency-upgrade-planner | Plan safe package and dependency upgrades by analyzing breaking changes, peer dependency conflicts, upgrade order, deprecation replacements, lockfile hygiene, and verification tests | [./skills/dependency-upgrade-planner/SKILL.md](./skills/dependency-upgrade-planner/SKILL.md) |
| workflow | git-commit-and-release | Generate Conventional Commits, PR descriptions, changelogs, and semantic versioning advice from real diffs | [./skills/git-commit-and-release/SKILL.md](./skills/git-commit-and-release/SKILL.md) |
| workflow | pr-scope-splitter | Split oversized pull requests into small, reviewable, dependency-ordered slices so each change can be understood and merged without carrying the whole batch at once | [./skills/pr-scope-splitter/SKILL.md](./skills/pr-scope-splitter/SKILL.md) |
| workflow | release-readiness-checklist | Consolidate migration, feature flag, rollback, docs, and smoke-test gates into one release readiness checklist so launches do not miss a critical pre-release step | [./skills/release-readiness-checklist/SKILL.md](./skills/release-readiness-checklist/SKILL.md) |
| workflow | skill-eval-and-trigger-tuning | Tune SKILL.md descriptions, inputs, and guardrails against false trigger positives and negatives so the skill fires when it should and stays quiet when it should not | [./skills/skill-eval-and-trigger-tuning/SKILL.md](./skills/skill-eval-and-trigger-tuning/SKILL.md) |

## Creating & Validating a Skill

1. Copy the template: `cp templates/SKILL.template.md skills/<your-skill-name>/SKILL.md`
2. Write a high-signal skill using the required frontmatter and eight sections.
3. Run the validator: `npm run validate`

For the full step-by-step guide, including how to update the README catalog and open a pull request, see [CONTRIBUTING.md](CONTRIBUTING.md).

## Repository Structure

```
agent-skills/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── new-skill-proposal.yml
│   │   └── bug-report.yml
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── workflows/
│       └── validate-skills.yml
├── scripts/
│   └── validate.mjs
├── templates/
│   └── SKILL.template.md
├── skills/
│   ├── alerting-and-slo-designer/
│   │   └── SKILL.md
│   ├── api-client-resilience/
│   │   └── SKILL.md
│   ├── api-design-review/
│   │   └── SKILL.md
│   ├── architecture-decision-record/
│   │   └── SKILL.md
│   ├── auth-and-session-reviewer/
│   │   └── SKILL.md
│   ├── backup-restore-drill-planner/
│   │   └── SKILL.md
│   ├── cache-invalidation-strategy/
│   │   └── SKILL.md
│   ├── ci-cd-pipeline-reviewer/
│   │   └── SKILL.md
│   ├── cli-ux-and-exit-codes/
│   │   └── SKILL.md
│   ├── contract-and-schema-testing/
│   │   └── SKILL.md
│   ├── cors-csp-headers-auditor/
│   │   └── SKILL.md
│   ├── cost-and-finops-estimator/
│   │   └── SKILL.md
│   ├── data-modeling-normalizer/
│   │   └── SKILL.md
│   ├── debug-root-cause/
│   │   └── SKILL.md
│   ├── dependency-cve-triage/
│   │   └── SKILL.md
│   ├── dependency-upgrade-planner/
│   │   └── SKILL.md
│   ├── deprecation-and-migration-guide/
│   │   └── SKILL.md
│   ├── docker-container-hardener/
│   │   └── SKILL.md
│   ├── docs-writer/
│   │   └── SKILL.md
│   ├── e2e-journey-planner/
│   │   └── SKILL.md
│   ├── error-handling-reviewer/
│   │   └── SKILL.md
│   ├── event-schema-evolution/
│   │   └── SKILL.md
│   ├── flaky-test-quarantine/
│   │   └── SKILL.md
│   ├── frontend-accessibility-audit/
│   │   └── SKILL.md
│   ├── git-commit-and-release/
│   │   └── SKILL.md
│   ├── incident-postmortem-writer/
│   │   └── SKILL.md
│   ├── incident-triage-playbook/
│   │   └── SKILL.md
│   ├── load-and-stress-test-spec/
│   │   └── SKILL.md
│   ├── migration-safety-check/
│   │   └── SKILL.md
│   ├── monolith-to-modular-boundary/
│   │   └── SKILL.md
│   ├── mutation-and-boundary-audit/
│   │   └── SKILL.md
│   ├── openapi-spec-generator/
│   │   └── SKILL.md
│   ├── opentelemetry-tracing-review/
│   │   └── SKILL.md
│   ├── performance-profiler/
│   │   └── SKILL.md
│   ├── pii-data-minimization-review/
│   │   └── SKILL.md
│   ├── pr-code-reviewer/
│   │   └── SKILL.md
│   ├── pr-scope-splitter/
│   │   └── SKILL.md
│   ├── queue-and-worker-health-check/
│   │   └── SKILL.md
│   ├── rate-limiting-and-quota-design/
│   │   └── SKILL.md
│   ├── refactor-safely/
│   │   └── SKILL.md
│   ├── regex-builder-and-auditor/
│   │   └── SKILL.md
│   ├── regression-bisect-guide/
│   │   └── SKILL.md
│   ├── release-readiness-checklist/
│   │   └── SKILL.md
│   ├── secrets-and-env-auditor/
│   │   └── SKILL.md
│   ├── security-audit/
│   │   └── SKILL.md
│   ├── skill-eval-and-trigger-tuning/
│   │   └── SKILL.md
│   ├── sql-query-optimizer/
│   │   └── SKILL.md
│   ├── structured-logging-design/
│   │   └── SKILL.md
│   ├── supply-chain-provenance-check/
│   │   └── SKILL.md
│   ├── test-generator/
│   │   └── SKILL.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── LICENSE
├── package.json
└── README.md
```

## License

Distributed under the MIT License. See [LICENSE](LICENSE) for details.

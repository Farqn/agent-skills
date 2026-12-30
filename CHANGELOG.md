# Changelog

All notable changes to this repository are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-02-??

### Added

- Initial public release of `Farqn/agent-skills`.
- 50 reusable AI Agent Skills in strict `SKILL.md` format.
- Consistent YAML frontmatter across all skills: `name`, `description`, `category`, `tags`, `version`.
- Eight required skill sections in a fixed order: Purpose & Scope; When to Use / When NOT to Use; Inputs & Prerequisites; Step-by-Step Workflow; Output Format; Guardrails & Anti-Patterns; Example Prompt & Expected Output Summary.
- Zero-dependency validation script `scripts/validate.mjs` for local and CI use.
- GitHub Actions workflow `validate-skills.yml` running the validator on push and pull request to `main`.
- Templates and governance files for contribution, conduct, security, support, and releases.

### Skills included

- **Security, auth, and compliance**: `auth-and-session-reviewer`, `cors-csp-headers-auditor`, `dependency-cve-triage`, `pii-data-minimization-review`, `secrets-and-env-auditor`, `supply-chain-provenance-check`, `docker-container-hardener`, `security-audit`
- **Review**: `api-design-review`, `error-handling-reviewer`, `pr-code-reviewer`
- **Testing and quality**: `contract-and-schema-testing`, `e2e-journey-planner`, `flaky-test-quarantine`, `load-and-stress-test-spec`, `mutation-and-boundary-audit`, `test-generator`
- **Engineering**: `api-client-resilience`, `cache-invalidation-strategy`, `cli-ux-and-exit-codes`, `data-modeling-normalizer`, `event-schema-evolution`, `frontend-accessibility-audit`, `monolith-to-modular-boundary`, `rate-limiting-and-quota-design`, `refactor-safely`, `regex-builder-and-auditor`
- **Debugging**: `debug-root-cause`, `incident-triage-playbook`, `regression-bisect-guide`
- **Documentation**: `architecture-decision-record`, `deprecation-and-migration-guide`, `incident-postmortem-writer`, `openapi-spec-generator`, `docs-writer`
- **Performance**: `api-client-resilience`, `backup-restore-drill-planner`, `cache-invalidation-strategy`, `cost-and-finops-estimator`, `opentelemetry-tracing-review`, `performance-profiler`, `queue-and-worker-health-check`
- **Database**: `backup-restore-drill-planner`, `data-modeling-normalizer`, `migration-safety-check`, `sql-query-optimizer`
- **Workflow**: `alerting-and-slo-designer`, `ci-cd-pipeline-reviewer`, `dependency-upgrade-planner`, `git-commit-and-release`, `pr-scope-splitter`, `release-readiness-checklist`, `skill-eval-and-trigger-tuning`

### Repository files

- `README.md` with badges, install options, full skills catalog, contributing summary, and repository tree
- `CONTRIBUTING.md` with the full skill creation and validation workflow
- `CODE_OF_CONDUCT.md` based on Contributor Covenant 2.1
- `SECURITY.md` with supported versions and responsible disclosure guidance
- `SUPPORT.md` with where to ask questions and file issues
- `CHANGELOG.md` starting with this release
- `LICENSE` (MIT, 2026, Farqn)
- `package.json` with `type: module`, `private: true`, and a `validate` script
- `.gitignore` for Node, editors, OS artifacts, and temp/debug/coverage files
- `.github/workflows/validate-skills.yml`
- `.github/ISSUE_TEMPLATE/new-skill-proposal.yml`
- `.github/ISSUE_TEMPLATE/bug-report.yml`
- `.github/PULL_REQUEST_TEMPLATE.md`
- `.github/dependabot.yml` for weekly GitHub Actions updates
- `scripts/validate.mjs`
- `templates/SKILL.template.md`

### Not yet included

- This is the first release, so there are no prior changelog entries.

## [Unreleased]

### Added

- No unreleased changes yet. Future batches of skills, fixes, or repository improvements should be recorded here before the next release.

## Release Notes

This release is intended as a stable starting point for a public skill repository. The validator
and CI workflow are the main quality gates. When adding more skills later, update this changelog
and bump the version according to Semantic Versioning.

If the next change adds skills or improves existing ones without breaking the validation rules or
the repository structure, a minor version is usually appropriate. If the change removes or
incompatibly alters required skill structure or repository behavior, evaluate a major version.

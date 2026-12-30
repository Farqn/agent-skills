---
name: secrets-and-env-auditor
description: >
  Audit .env templates, log redaction, key rotation paths, and secret-scanning boundaries to
  reduce accidental secret exposure across repositories, logs, and deployments.
category: security
tags: [secrets, env, .env, redaction, key-rotation, secret-scanning, environment, leakage]
version: 1.0.0
---

# Secrets and Env Auditor

## Purpose & Scope

This skill guides an AI agent through a review of how secrets and environment values are
handled across a project. The agent looks for places where credentials, keys, or sensitive
values may be exposed, under-rotated, or hard to manage safely.

Scope: `.env` templates, environment variable usage, log and error output, secret scanning
coverage, key rotation and renewal practice, and secret boundaries between services. Out of
scope: discovering live credentials in external systems the agent cannot access, and full
credential lifecycle management for an entire organization.

## When to Use / When NOT to Use

### When to Use

- A project uses environment variables, `.env` files, or external secrets and the team wants a hygiene pass.
- There is concern that secrets may appear in logs, error messages, or repo artifacts.
- Key rotation, expiration, or secret replacement is informal or inconsistent.
- The team wants to check whether secret scanning and redaction cover the likely leakage paths.

### When NOT to Use

- The project has no secrets, credentials, or sensitive environment values to review.
- The issue is only about local configuration naming with no exposure or rotation concern.
- The agent cannot see the relevant config, logs, or scanning setup and has no basis to review it.
- The task is to manage secrets in a system the agent does not have access to.

## Inputs & Prerequisites

Before starting, the agent should collect:

- `.env` templates, example files, and any documented environment variables.
- The places where secrets are loaded, passed, or referenced in code and config.
- Log, error, and telemetry output patterns that may include sensitive values.
- Secret scanning setup, ignored patterns, and any known exceptions.
- Key rotation or credential renewal practice, if any, and the systems it affects.

The agent should not try to reconstruct live secrets from partial information. If a value looks
sensitive, the agent should focus on exposure and handling, not on recovering the value itself.

## Step-by-Step Workflow

1. Inventory the secret surface. List credentials, keys, tokens, and sensitive config values the project uses or may use.
2. Review `.env` templates and examples:
   - Check whether templates clearly mark required and optional values.
   - Look for placeholder values that are too realistic or accidentally instructive.
   - Flag template values that could be committed by mistake.
3. Review secret usage in code and config:
   - Identify where secrets are read, passed, or interpolated.
   - Look for hardcoded fallbacks, default values, or committed examples that resemble real secrets.
   - Note any places where secrets travel through layers that do not need them.
4. Review logging and error output:
   - Identify messages, stack traces, or debug output that may include tokens, keys, or sensitive payloads.
   - Look for request or response dumping that can expose credentials.
   - Flag missing redaction for known sensitive fields.
5. Review secret scanning and ignore rules:
   - Check whether scanning covers likely file types and paths.
   - Look for overly broad ignore rules that may hide real exposure.
   - Flag patterns that depend on naming or format assumptions that may miss newer secret shapes.
6. Review key rotation and renewal:
   - Identify whether keys, tokens, or credentials have a rotation path.
   - Look for long-lived credentials with no replacement plan.
   - Flag shared or static credentials that are hard to replace quickly.
7. Review boundary handling:
   - Identify where secrets cross service, team, or environment boundaries.
   - Look for values that are passed too widely or stored in places with too much reach.
   - Note where a narrower scope or separate credential would reduce risk.
8. Review deploy and local development exposure:
   - Check whether local development setups can accidentally mirror production secrets.
   - Look for copy-paste habits, sample configs, or onboarding steps that encourage unsafe handling.
   - Flag artifacts, bundles, or generated files that may capture sensitive values.
9. Review recovery and response:
   - Identify what happens if a secret is exposed.
   - Look for missing rotation steps, notification paths, or invalidation practice.
   - Note whether the project can replace a leaked credential without major disruption.
10. Summarize the highest-impact exposure and rotation risks first, then list hygiene improvements.

## Output Format

Return a Markdown report with the following structure:

- **Secret Surface Summary**: a short description of the secrets and environment values under review.
- **Findings Table**: one row per issue using these columns:

| Severity | Location | Issue | Evidence | Suggested Fix |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| Critical | The project has a likely path to expose, leak, or fail to rotate a sensitive credential. |
| High | The project has a meaningful exposure, rotation, or scanning gap. |
| Medium | The project has a hygiene or process weakness worth closing. |
| Low | A best-practice improvement with limited direct exposure risk. |

- **Exposure and Handling Notes**: for each High and Critical item, describe the concrete fix, such as redacting a field, narrowing a secret’s reach, improving a template, or defining a rotation step.
- **Rotation and Recovery Notes**: call out credentials that lack a replacement path or are hard to rotate.
- **Positive Notes**: mention existing redaction, scanning, or separation that is already done well, if specific and useful.

## Guardrails & Anti-Patterns

- Do not reconstruct, guess, or display real secrets.
- Do not assume a secret is safe because it is only in a template or example.
- Do not recommend logging more detail about a credential for debugging.
- Do not treat secret scanning as complete if ignore rules or path coverage are weak.
- Do not invent a leak event; tie concerns to likely exposure paths and handling gaps.
- Do not hide uncertainty about which values are sensitive; ask or flag the ambiguity.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please run the secrets-and-env-auditor skill on our repo. We have a `.env.example`, several services that load API keys and DB credentials, and log output that sometimes includes request bodies. We also use a secret scanner with a few ignore rules. Here are the env templates, the logging helpers, and the scanner config.

### Expected Output Summary

A concise report starting with a secret surface summary, then a findings table sorted by severity. The top items should be concrete: for example, a log helper that may emit body content with credentials, an env template that uses overly realistic placeholders, and a secret scanner ignore rule that is too broad. Each High or Critical item should include a concrete fix, and the rotation notes should call out any credential that lacks a clear renewal path.

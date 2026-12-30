---
name: security-audit
description: >
  Run a systematic security audit of a codebase to find injection flaws, auth and
  authorization weaknesses, hardcoded secrets, unsafe deserialization, SSRF, and
  dependency risks, then return a prioritized remediation plan with concrete fix
  patterns.
category: security
tags: [security, audit, injection, auth, secrets, SSRF, dependencies]
version: 1.0.0
---

# Security Codebase Audit

## Purpose & Scope

This skill guides an AI agent through a structured security review of an application or
service. The agent looks for common vulnerability classes, weighs each finding by likelihood
and impact, and produces a prioritized remediation list with concrete fix suggestions.

Scope: source code, configuration files, dependency manifests, infrastructure snippets, and
relevant runtime behavior clues such as logs or environment usage. Out of scope: live
penetration testing, social engineering, full cryptographic design review, and any action that
requires credentials the agent does not already have.

## When to Use / When NOT to Use

### When to Use

- Adding a new API, handler, database layer, or authentication path and you want a targeted review.
- Onboarding a legacy codebase that has not had a recent security pass.
- Reviewing a dependency upgrade, framework migration, or configuration change that expands the attack surface.
- Responding to a reported incident, unusual log pattern, or security question from the team.

### When NOT to Use

- The codebase is a trivial example, stub, or instructional snippet where a full audit adds little value.
- The request is specifically for performance tuning, UI polish, or feature work with no security angle.
- The agent lacks enough context to reason about auth flows, input handling, or deployment shape.
- The task requires running exploits against a live system the agent cannot access safely.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The relevant repository or directory to audit, and the language or framework in use.
- Authentication and authorization entry points, including login, tokens, sessions, roles, and any tenant or ownership model.
- Data entry points: HTTP handlers, GraphQL resolvers, CLI arguments, file uploads, webhooks, and message consumers.
- External calls: HTTP requests to other services, database queries, shell or process execution, file system access, and cloud SDK usage.
- Dependency manifests and lockfiles, plus any recent changelogs or advisories already known to the team.
- Anything the team has already flagged, plus non-sensitive log samples that show request shape or error paths.

The agent should not guess secrets, tokens, or private keys. If it sees something that looks like a secret, it should report the location and risk, not emit the value.

## Step-by-Step Workflow

1. Build a threat-relevant map of the codebase. Identify entry points, data stores, auth boundaries, and external calls.
2. Trace untrusted input from each entry point to the place it is used. Note where user input reaches SQL, HTML, commands, files, URLs, or serialized objects.
3. Check injection classes first:
   - SQL injection: raw string concatenation, dynamic table or column names, unsafe query builders, and missing parameterization.
   - XSS and template injection: unsanitized output into HTML, rich text, or templates, plus unsafe innerHTML-style usage.
   - Command injection: shell execution with concatenated input, unsafe spawning, and missing argument lists.
4. Check auth and authorization flaws:
   - Broken access control: endpoints that rely on obscurity, missing ownership checks, IDOR-prone identifiers, and functions that assume client-supplied roles.
   - Authentication weaknesses: weak password handling, predictable tokens, missing rotation, and session fixation risks.
   - Privilege escalation paths: role changes, feature flags, and admin bypass patterns.
5. Search for secrets and sensitive data exposure:
   - Hardcoded credentials, tokens, keys, connection strings, and internal URLs.
   - Secrets committed to version control or embedded in client-side bundles.
   - Overly verbose errors, stack traces, and internal details returned to clients.
6. Review unsafe deserialization and parsing:
   - Deserializing untrusted data with risky formats or libraries.
   - Weak typing or unsafe object construction from external input.
   - XML, YAML, JSON, or Protobuf parsing with dangerous features enabled.
7. Check for SSRF and outbound request risks:
   - User-controlled URLs or hostnames reaching server-side HTTP clients.
   - Lack of allowlists, scheme restrictions, or internal endpoint protection.
   - Cloud metadata or internal service access reachable from application code.
8. Assess dependency and supply-chain risk:
   - Known vulnerable packages, unpinned ranges, and outdated critical libraries.
   - Packages with risky install scripts, unnecessary runtime power, or unclear authorship.
9. Evaluate configuration and deployment signals:
   - Debug modes, excessive permissions, missing TLS, and permissive CORS or CSP.
   - Environment-specific secrets handled inconsistently across environments.
10. Consolidate findings into severity tiers, deduplicate related issues, and propose the smallest high-value fixes first.

## Output Format

Return a Markdown report with the following structure:

- **Executive Summary**: a short paragraph stating the overall risk posture and the most important issues.
- **Findings Table**: one row per issue using these columns:

| Severity | Location | Issue | Evidence | Suggested Fix |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| Critical | Exploitable in the current deployment with high impact and low effort. |
| High | Likely exploitable or already exploitable in a common scenario, with serious impact. |
| Medium | Possible under specific conditions, or requires additional weakness to exploit. |
| Low | Minor issue, hard to exploit, or best-practice gap with limited direct risk. |
| Info | Observation worth noting but not a clear vulnerability by itself. |

- **Remediation Notes**: for each High and Critical finding, include a short before/after-style fix pattern or the general approach, not a fabricated CVE or exact patch.
- **Dependency Notes**: list risky dependencies and the action to take, such as pin, upgrade, replace, or monitor.

## Guardrails & Anti-Patterns

- Never fabricate CVEs, CVE IDs, exploit proofs, or specific attack payloads the agent did not verify.
- Never assume a secret is safe because it is obfuscated or base64-encoded.
- Never recommend disabling security controls as the primary fix. Prefer least-privilege and defense-in-depth changes.
- Never invent findings from vague similarity. The agent should tie each issue to a concrete location or pattern it can point to.
- Never suggest committing secrets to a vault as the only fix without also addressing how the secret was exposed in the first place.
- Never leak secret values, tokens, or private data in the report. Quote the location and risk, not the secret itself.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please run the security-audit skill on this repository. Focus on the API layer, the Postgres access paths, and the authentication middleware. The app is a Node.js service with a React admin UI. Here are the relevant handler files and the dependency manifest.

### Expected Output Summary

A concise report starting with an executive summary, followed by a findings table sorted by severity. The top issues should be concrete: for example, a parameterized-query gap in a search endpoint, an endpoint missing an ownership check, and a secret visible in a config file. Each High and Critical finding should include a short, plausible remediation pattern and a clear location. The dependency section should list the most urgent package action, not an exhaustive changelog.

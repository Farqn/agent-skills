---
name: auth-and-session-reviewer
description: >
  Audit JWT, cookie, OAuth, and session flows for token lifetime, rotation, revocation,
  CSRF protection, and session fixation risks, then return concrete hardening actions.
category: security
tags: [auth, JWT, OAuth, session, cookie, CSRF, token-rotation, revocation]
version: 1.0.0
---

# Auth and Session Reviewer

## Purpose & Scope

This skill guides an AI agent through a structured review of authentication and session
mechanisms. The agent looks at how tokens are issued, stored, refreshed, rotated, and revoked,
and whether session state is protected against common misuse.

Scope: JWT handling, cookie behavior, OAuth/OIDC flows, token lifetime and refresh strategy,
CSRF defenses, session fixation and hijacking risks, and revocation paths. Out of scope: full
identity provider configuration review, social login UX design, and password policy design
unless the auth mechanism itself is the focus.

## When to Use / When NOT to Use

### When to Use

- A service issues JWTs, sessions, or OAuth tokens and the team wants a security pass.
- Token lifetime, refresh, or revocation behavior may be too broad or too narrow.
- The app uses cookies or browser storage for auth and the team wants to verify safe defaults.
- A change touches authentication, token handling, or session lifecycle.

### When NOT to Use

- The request is only about user interface copy or signup flow wording.
- There is no auth mechanism, token, or session to review.
- The real concern is business role design, not the auth transport or session handling.
- The agent has no access to the relevant auth code, config, or flow description.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The token, cookie, and session handling code or configuration under review.
- The auth flow being used: JWT, opaque token, session cookie, OAuth, OIDC, or a custom scheme.
- Token lifetime, refresh behavior, and any rotation or binding signals.
- How sessions are created, stored, compared, and revoked.
- CSRF defenses and any same-site, HttpOnly, or secure cookie settings in use.
- The client environments affected, such as browser, mobile, or server-to-server calls.

The agent should not assume a token is safe because it is signed. If the trust model is unclear,
the agent should ask or flag the ambiguity before recommending a change.

## Step-by-Step Workflow

1. Inventory the auth surface. Identify token types, session stores, cookie usage, and the boundaries they cross.
2. Review token issuance:
   - Check how identities are asserted and whether claims are minimal and appropriate.
   - Look for over-broad claims, leaked internal details, or mutable trust assumptions.
   - Note whether token creation depends on any insecure or user-controllable input.
3. Review token lifetime and refresh:
   - Assess whether access token lifetimes are reasonable for the risk and usage pattern.
   - Identify refresh token behavior, rotation, and reuse protection.
   - Flag lifetimes that are too long for the exposure or too short for the workflow.
4. Review revocation and invalidation:
   - Identify whether tokens or sessions can be revoked when needed.
   - Look for missing server-side invalidation after password change, logout, or compromise.
   - Note any reliance on pure client-side expiration when revocation matters.
5. Review storage and transport:
   - Check cookie flags such as Secure, HttpOnly, and SameSite where relevant.
   - Identify unsafe storage of tokens in client-accessible locations with sensitive scope.
   - Flag exposure through URLs, logs, or overly broad reading contexts.
6. Review CSRF protections:
   - Identify state-changing actions that rely on cookies alone.
   - Look for missing or weak CSRF tokens, double-submit patterns, or origin checks.
   - Note cases where same-site protections are used as the only defense without understanding their limits.
7. Review session fixation and hijacking risks:
   - Check whether session identifiers are regenerated after login or privilege changes.
   - Look for predictable session IDs or reuse of old sessions.
   - Flag binding gaps, such as missing user-agent or attendance signals when they are appropriate.
8. Review OAuth and federation boundaries:
   - Identify redirect handling, state parameters, and code or token exchange safety.
   - Look for open redirectors, mismatched redirect URIs, or token confusion risks.
   - Note where the app trusts a provider claim without appropriate verification.
9. Review privilege changes and edge cases:
   - Identify what happens during role change, account recovery, and device change.
   - Look for stale sessions that survive a meaningful security event.
   - Flag gaps between authentication and authorization state updates.
10. Summarize the highest-impact improvements first, with concrete settings or code changes where possible.

## Output Format

Return a Markdown report with the following structure:

- **Auth Surface Summary**: a short description of the auth and session mechanisms under review.
- **Findings Table**: one row per issue using these columns:

| Severity | Location | Issue | Evidence | Suggested Fix |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| Critical | The auth or session design creates a likely account takeover, token abuse, or session hijack risk. |
| High | The design is fragile or over-permissive in a way likely to matter in practice. |
| Medium | The design is workable but has a clear hardening gap. |
| Low | A best-practice improvement with limited direct risk. |

- **Fix Recommendations**: for each High and Critical finding, describe the concrete change, such as shortening lifetime, adding rotation, tightening cookie flags, or improving revocation.
- **Flow Notes**: call out which auth paths are affected and what changes are needed in each.
- **Positive Notes**: mention existing protections already done well, if they are specific and useful.

## Guardrails & Anti-Patterns

- Do not invent a breach scenario and present it as a discovered vulnerability.
- Do not assume signed tokens are inherently safe to trust in every context.
- Do not recommend disabling CSRF or session protections for convenience.
- Do not treat cookie flags as a complete defense without understanding the flow.
- Do not invent provider behavior or OAuth details the code does not expose.
- Do not hide uncertainty about token trust, revocation, or flow details.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please run the auth-and-session-reviewer skill on our web API. It uses short-lived JWT access tokens, refresh tokens in HttpOnly cookies, and a session table for logout. We are concerned about token lifetime, refresh rotation, and CSRF on state-changing endpoints. Here are the auth middleware, cookie settings, and the logout path.

### Expected Output Summary

A concise report starting with an auth surface summary, then a findings table sorted by severity. The top items should be concrete: for example, missing refresh token rotation, a logout path that does not invalidate server sessions, CSRF gaps on cookie-authenticated mutations, and cookie flag settings that could be tightened. Each High or Critical item should include a targeted fix and the flow it affects.

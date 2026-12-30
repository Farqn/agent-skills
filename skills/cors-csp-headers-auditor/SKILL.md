---
name: cors-csp-headers-auditor
description: >
  Review CSP, HSTS, frame guards, CORS allowlists, and referrer and permissions headers for
  over-broad or missing protections, then return concrete header and policy changes.
category: security
tags: [CSP, HSTS, CORS, X-Frame-Options, headers, referrer, permissions-policy, security]
version: 1.0.0
---

# CORS, CSP, and Headers Auditor

## Purpose & Scope

This skill guides an AI agent through reviewing browser-facing security headers and policies.
The agent checks whether the headers are present, appropriately strict, and consistent with the
site’s real traffic and integrations.

Scope: Content-Security-Policy, Strict-Transport-Security, framing controls, CORS policy,
Referrer-Policy, Permissions-Policy, and related response headers. Out of scope: full backend
hardening, network infrastructure review, and judging business product choices unless they
directly affect the header or policy behavior.

## When to Use / When NOT to Use

### When to Use

- A web app, API, or static site is served with browser-visible headers and the team wants a review.
- CSP or CORS policies are too permissive, too restrictive, or inconsistent across paths.
- The site uses framing, embeds, or cross-origin calls and the policy should match that usage.
- The team wants to improve transport security or reduce accidental data leakage through headers.

### When NOT to Use

- The project does not serve browser-facing responses or has no headers to review.
- The issue is only about backend logic with no header or policy impact.
- The agent cannot see the headers, server config, or route behavior in question.
- The request is about a non-web component with no HTTP response surface.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The headers or server configuration applied to the site or API.
- The routes, pages, or endpoints that differ in policy, if any.
- Known cross-origin callers, embed use, or third-party script and asset sources.
- Whether the site is served over HTTPS and how transport security is enforced.
- Any existing reporting, monitoring, or breakages caused by header changes.

The agent should not assume a header is safe because it is present. If the policy is broader than
the site’s actual needs, the agent should flag that as a risk rather than treating presence as
proof of safety.

## Step-by-Step Workflow

1. Inventory the header set. List the security-relevant response headers and where they apply.
2. Review Content-Security-Policy:
   - Check whether the policy matches the scripts, styles, images, fonts, and other sources the site actually uses.
   - Look for wildcards or overly broad sources that weaken the policy.
   - Identify missing directives that matter for the site’s behavior.
   - Note whether reporting or enforcement mode is appropriate.
3. Review Strict-Transport-Security:
   - Check whether HSTS is set, whether the max-age is reasonable, and whether includeSubDomains or preload are appropriate.
   - Look for missing HSTS on sites that should be HTTPS-only.
   - Flag configurations that are too short or too aggressive for the current rollout state.
4. Review framing controls:
   - Identify whether the site should be embeddable or blocked from framing.
   - Compare X-Frame-Options or frame-ancestors behavior against the intended use.
   - Flag missing framing protection where clickjacking is a real concern.
5. Review CORS policy:
   - Check whether allowlists are specific and limited to trusted origins.
   - Look for overly broad `Access-Control-Allow-Origin` values or reflectors that echo any origin.
   - Identify whether credentials, methods, or headers are exposed more widely than needed.
   - Note differences between simple requests and credentialed or preflighted requests.
6. Review Referrer-Policy:
   - Check whether referrer leakage is limited appropriately for the site.
   - Look for policies that may expose sensitive path or query information to third parties.
   - Flag mismatches between the site’s privacy needs and the chosen policy.
7. Review Permissions-Policy:
   - Identify which browser features the site actually needs.
   - Look for overly broad feature allowances that are not required.
   - Note where feature gating could reduce unnecessary exposure.
8. Review consistency across routes and environments:
   - Check whether headers differ unexpectedly between pages, APIs, or environments.
   - Look for missing headers on error responses, static assets, or edge cases.
   - Flag accidental relaxations in fallback or error paths.
9. Review interaction with real usage:
   - Match the policies to the known callers, embeds, and third-party services.
   - Identify likely breakages if the policy were tightened.
   - Suggest a rollout or reporting step where strictness may affect legitimate traffic.
10. Summarize the highest-impact header and policy changes first, with specific directives or values where possible.

## Output Format

Return a Markdown report with the following structure:

- **Header Summary**: a short description of the current header set and the site’s exposure.
- **Findings Table**: one row per issue using these columns:

| Severity | Header/Policy | Issue | Evidence | Suggested Change |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| Critical | A missing or over-broad header creates a likely framing, transport, or cross-origin abuse risk. |
| High | The header set is weak or inconsistent in a way likely to matter in practice. |
| Medium | A policy is too loose, too tight, or incomplete but not immediately dangerous. |
| Low | A refinement or hygiene improvement with limited direct risk. |

- **Policy Recommendations**: for each High and Critical item, describe the concrete change, such as narrowing a source list, tightening CORS origins, adding framing protection, or adjusting HSTS.
- **Usage Notes**: call out which routes, embeds, or callers are affected by each change.
- **Positive Notes**: mention protections already in place, if they are specific and useful.

## Guardrails & Anti-Patterns

- Do not assume a header is effective just because it is present.
- Do not recommend wildcards or broad reflection as a convenience fix.
- Do not treat CSP or CORS as interchangeable; they solve different problems.
- Do not invent traffic patterns the site does not have.
- Do not hide breakage risk when tightening a policy; say what may need to change.
- Do not ignore error responses or edge routes when reviewing headers.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please run the cors-csp-headers-auditor skill on our web app. It uses a permissive CSP with broad script sources, has CORS configured for a few frontend origins, and may be missing framing and referrer protections. Here are the current response headers, the known cross-origin callers, and the pages that embed third-party widgets.

### Expected Output Summary

A concise report starting with a header summary, then a findings table sorted by severity. The top items should be concrete: for example, a CSP with unnecessary wildcards, a CORS setup that may be too broad or reflect origins, and missing framing or referrer controls. Each High or Critical item should include a specific suggested change and the routes or callers it affects. The usage notes should flag any likely breakage from tightening the policy.

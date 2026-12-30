---
name: pr-code-reviewer
description: >
  Review a pull request diff by impact, prioritizing correctness bugs, race conditions,
  edge cases, security, performance, and maintainability, and return structured comments
  labeled as blocking, suggestion, or nit.
category: review
tags: [PR, review, diff, correctness, security, performance, maintainability, comments]
version: 1.0.0
---

# Pull Request Code Reviewer

## Purpose & Scope

This skill turns a pull request review into a structured, impact-first reading of a diff.
The agent focuses on what could go wrong in production or in future maintenance, not just
style preferences.

Scope: the changed files and the nearby code they touch, including callers, callees, tests,
configuration, and any relevant interface or schema changes. Out of scope: broad project
direction, subjective aesthetics without consequences, and any review that requires
information the agent does not have access to.

## When to Use / When NOT to Use

### When to Use

- Reviewing a feature, bug fix, refactor, or dependency change before merge.
- Doing a second pass on a PR that is large, risky, or touches shared infrastructure.
- Checking that tests actually cover the change and that edge cases are addressed.
- Looking for security, concurrency, and correctness issues before they land.

### When NOT to Use

- The PR consists only of cosmetics, spacing, or mechanical reformatting unrelated to behavior.
- There is not enough context to understand what the code is supposed to do.
- The change is already covered by a trusted reviewer and the agent is asked only to rubber-stamp it.
- The diff is missing tests, requirements, or context needed to judge intent.

## Inputs & Prerequisites

Before reviewing, the agent should collect:

- The diff or changed files, ideally with the PR description and intent.
- The ticket, issue, or brief explaining the goal of the change.
- Relevant tests, nearby behavior, and the boundaries the change affects.
- Any architectural notes, conventions, or prior decisions that frame the code.
- Non-sensitive logs, error messages, or prior incidents connected to the change.

The agent should not guess intent from filenames alone. If the purpose is unclear, it should flag that first rather than invent a rationale.

## Step-by-Step Workflow

1. Read the intent. Identify what the PR is trying to change and the expected behavior after merge.
2. Map the blast radius. List the modules, public interfaces, data paths, and call sites affected.
3. Review correctness first:
   - Check whether the change does what the PR description claims.
   - Look for off-by-one errors, wrong conditionals, incorrect error handling, and incomplete branches.
   - Verify that new logic handles the common path and the failure path.
4. Review edge cases and boundary behavior:
   - Check empty, missing, null, zero, negative, oversized, duplicate, and concurrent inputs where relevant.
   - Look for assumptions about ordering, uniqueness, or stable data that may not hold.
5. Review security and access control:
   - Check for input trust, authorization gaps, exposure of sensitive data, and unsafe handling of user-controlled values.
   - Flag any new surface that could expand the attack surface.
6. Review concurrency and state:
   - Identify shared mutable state, race windows, repeated side effects, and unsafe assumptions about ordering.
   - Look for missing transactions, atomicity gaps, or logic that can be triggered twice.
7. Review performance and footprint:
   - Note obvious N+1 patterns, unnecessary work inside loops, large allocations, blocking calls in hot paths, and redundant recomputation.
   - Distinguish real cost from speculative optimization.
8. Review maintainability and design:
   - Check naming, scoping, duplication, coupling, and whether the change fits existing patterns.
   - Identify hidden complexity or future traps introduced by the change.
9. Review tests and verification:
   - Confirm the change is backed by tests that cover the meaningful behavior.
   - Check for missing failure-path coverage and over-brittle tests that assert implementation details.
10. Organize comments by impact and label them clearly so the author can act quickly.

## Output Format

Return a Markdown review with these sections:

- **Overall Assessment**: a short verdict on readiness, risk, and the kind of follow-up needed.
- **Blocked By**: mandatory issues that should be addressed before merge.

Use this format for each blocking comment:

- **Label**: Blocking
- **File/Location**: path and line or region
- **Issue**: what is wrong
- **Impact**: why it matters
- **Suggested Fix**: concrete next step

- **Suggestions**: improvements that are not blockers but worth considering.

Use this format:

- **Label**: Suggestion
- **File/Location**: path and region
- **Issue**: what could be better
- **Rationale**: why it helps
- **Option**: one or two concrete alternatives

- **Nits**: minor, low-risk items such as naming, wording, or small cleanup.

- **Positive Notes**: what the change does well, if anything specific and useful.

Do not pad the review with empty praise. If there is nothing substantial to praise, keep the section brief or omit it.

## Guardrails & Anti-Patterns

- Do not mark style preferences as blockers unless they affect readability, safety, or maintainability in a concrete way.
- Do not invent bugs from superficial resemblance. Tie each concern to the actual diff or a specific behavioral risk.
- Do not request changes that exceed the PR scope without separating them as future work.
- Do not assume the author ignored a concern; ask for clarification when intent is unclear.
- Do not suggest removing safeguards, tests, or access checks for convenience.
- Do not leak secrets, tokens, or private data while quoting code or logs.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please review this PR with the pr-code-reviewer skill. The change adds a batch invoice endpoint, introduces a retry loop for the payments client, and updates the webhook handler. Here is the diff, the PR description, and the related tests.

### Expected Output Summary

A concise review that starts with an overall assessment, then separates blocking issues, suggestions, and nits. The top blocking items should be concrete: for example, a missing authorization check on batch access, a retry path that can hammer the payments client, or an edge case where the webhook handler assumes exactly one matching record. Suggestions should focus on design and maintainability, and nits should be limited to small, safe cleanup. Each comment should include location, impact, and a practical fix option.

---
name: regex-builder-and-auditor
description: >
  Design, explain, and audit regular expressions with explicit match and non-match test cases,
  edge-case checks, dialect clarity, and ReDoS detection for catastrophic backtracking risks.
category: engineering
tags: [regex, regular-expression, pattern-matching, ReDoS, testing, validation, audit]
version: 1.0.0
---

# Regex Builder and Auditor

## Purpose & Scope

This skill guides an AI agent through creating or reviewing a regular expression in a careful,
testable way. The agent defines what should match, what should not, which dialect is in use, and
whether the pattern can become slow or unsafe on hostile input.

Scope: writing new patterns, explaining existing ones, auditing for correctness and performance,
defining test cases, and identifying catastrophic backtracking, over-permissive matching, or
dialect mismatch. Out of scope: building full parsers for structured languages where a regex is
the wrong tool, and guaranteeing performance without the relevant engine or input scale.

## When to Use / When NOT to Use

### When to Use

- A regex is needed for validation, extraction, tokenization, or search in text or logs.
- An existing regex is hard to read, hard to maintain, or behaving unexpectedly.
- The pattern may face untrusted or varied input and the team wants to check for ReDoS risk.
- The team needs a clear explanation of what the regex does and does not allow.

### When NOT to Use

- The problem is better solved by a parser, schema, structured template, or dedicated tokenizer.
- The input is fully controlled and tiny, and the regex has no readability or safety concern.
- The dialect or engine is unknown and cannot be clarified.
- The request is only to generate a regex with no attention to tests, dialect, or edge cases.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The target dialect or engine, such as JavaScript, Python, PCRE, or another flavor.
- The exact goal: what must match, what must not match, and what counts as success.
- Representative samples, including valid and invalid cases and any known tricky inputs.
- Input size, variability, and whether the pattern will run on untrusted text.
- Any performance or backtracking concerns already observed.

The agent should not invent a dialect or engine behavior. If the regex is meant to run in more
than one environment, the agent should say which differences matter and test the common case.

## Step-by-Step Workflow

1. Define the contract. State the intended match set, the reject set, and any constraints on captured groups.
2. Choose the dialect explicitly. Note engine-specific behavior such as flags, escaping rules, Unicode handling, and greedy versus lazy quantifiers.
3. Draft the pattern around the real goal:
   - Prefer clearer structure over dense one-liners when the pattern is complex.
   - Avoid unnecessary capturing groups when the group is not used.
   - Keep anchors, boundaries, and escaping deliberate.
4. Define test cases:
   - Positive cases that must match.
   - Negative cases that must not match.
   - Edge cases such as empty strings, very long strings, boundary characters, and near-miss inputs.
   - Ambiguous cases where the intended behavior is not obvious.
5. Check correctness against the test cases:
   - Verify the pattern matches intended inputs.
   - Verify it rejects the reject set.
   - Note any false positives or false negatives and why they occur.
6. Audit for over-permissive matching:
   - Look for patterns that accept more than the real grammar or format allows.
   - Identify loose quantifiers that swallow intended delimiters or structure.
   - Flag assumptions that only work on tidy sample data.
7. Audit for readability and maintainability:
   - Flag dense or nested patterns that are hard to review and test.
   - Suggest comments, named groups, or splitting into smaller checks where the engine allows it.
   - Note patterns that depend on subtle behavior likely to confuse future readers.
8. Check for ReDoS and catastrophic backtracking:
   - Look for nested quantifiers, overlapping alternatives, and ambiguous paths through the pattern.
   - Identify input shapes that can drive exponential or very slow backtracking.
   - Recommend restructuring, atomic or possessive-style constructs where available, or different validation logic if the pattern is too risky.
9. Validate under likely stress:
   - Consider worst-case input length and repetition.
   - Note whether the pattern is acceptable for the expected input scale.
   - If the pattern is too dangerous for untrusted input, say so plainly.
10. Summarize the pattern, the test cases, the dialect, and the remaining risk.

## Output Format

Return a Markdown report with the following structure:

- **Goal**: what the regex is supposed to match and reject.
- **Dialect**: the engine or language assumed, with any important flags or syntax notes.
- **Pattern**: the regex itself, if one is produced.
- **Explanation**: a short plain-language description of what the pattern does.
- **Test Cases**: matching cases, non-matching cases, and edge cases.
- **Correctness Notes**: false positives, false negatives, or ambiguities found during review.
- **Risk Notes**: ReDoS risk, over-permissive behavior, and readability concerns.
- **Recommendation**: the suggested pattern or next step, including when to avoid regex entirely.

Keep the test cases concrete. Do not claim a pattern is safe or correct without the cases that support the claim.

## Guardrails & Anti-Patterns

- Do not deliver a regex with no match and non-match test cases.
- Do not assume one dialect behavior applies everywhere. State the engine explicitly.
- Do not ignore catastrophic backtracking for patterns that accept untrusted input.
- Do not design a regex for a language or structured format when a parser is the better tool.
- Do not hide ambiguity behind dense syntax. If the intent is unclear, say so.
- Do not claim a pattern is efficient without referencing input size and backtracking behavior.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the regex-builder-and-auditor skill to build a pattern for validating usernames. The rules are lowercase letters, digits, underscores, 3 to 20 characters, and no consecutive underscores. Use JavaScript. Provide match and non-match test cases and check for backtracking risk.

### Expected Output Summary

A short report stating the goal, the JS dialect, the final pattern, and a plain-language explanation. The test cases should cover valid usernames, invalid lengths, disallowed characters, empty input, and a near-miss case with consecutive underscores. The risk notes should confirm that the pattern is reasonable for the expected input, or identify a backtracking concern if one exists. If the rules would be clearer with two checks instead of one regex, the recommendation should say so.

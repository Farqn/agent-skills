---
name: git-commit-and-release
description: >
  Generate Conventional Commits messages, write a clear PR description, synthesize a changelog
  from real git diffs, and advise on semantic versioning bump type based on the actual change.
category: workflow
tags: [git, conventional-commits, changelog, PR-description, semantic-versioning, release]
version: 1.0.0
---

# Git Commit and Release

## Purpose & Scope

This skill helps an AI agent produce consistent Git commits, useful PR descriptions, and a clean
changelog from real repository changes. It also advises whether a release should be a major,
minor, or patch bump based on what actually changed.

Scope: commit message drafting, PR description writing, changelog synthesis, and semver advice.
Out of scope: rewriting history by force, changing the project's release process without agreement,
and inventing changes that are not present in the diff.

## When to Use / When NOT to Use

### When to Use

- A change is ready to commit and the team wants a consistent Conventional Commit message instead of a vague one-liner.
- A pull request needs a description that explains the problem, the change, and the effect reviewers should look for.
- The team is preparing a release note or changelog section and wants it written from the actual diff, not from memory.
- A release candidate exists and the team wants a patch, minor, or major recommendation tied to real breaking or additive behavior.

### When NOT to Use

- The change is too small or too vague to justify a structured commit or changelog entry.
- The repository has no commit history, diff, or PR context to work from.
- The team already has an enforced commit policy the agent should not override.
- The task is to invent features, fixes, or breaking changes that are not actually present.

## Inputs & Prerequisites

Before starting, the agent should gather:

- The diff, commit set, or PR range to summarize.
- The branch history or relevant commit messages, if available.
- The type of change: feature, fix, refactor, docs, chore, or breaking change.
- Any context about the component, service, or area affected.
- The project's existing commit and changelog conventions, if any.

The agent should not guess the intent of a change from the file names alone. It should work from the actual diff and the surrounding context.

## Step-by-Step Workflow

1. Read the change set. Identify what files changed, what behavior changed, and whether the change is additive, corrective, structural, or cosmetic.
2. Classify the change:
   - Fixes and bug corrections.
   - New features and capabilities.
   - Refactors and internal improvements with no external behavior change.
   - Documentation and maintenance changes.
   - Breaking changes that affect consumers or callers.
3. Draft a Conventional Commit message:
   - Use a clear type, scope when useful, and a concise summary.
   - Use the body to explain what changed and why, not just repeat the title.
   - Mark breaking changes explicitly when they exist.
4. Write the commit with care:
   - Keep one logical change per commit where practical.
   - Avoid mixing unrelated fixes and features in the same message.
   - Make the message useful to a future reader, not just machine-parsable.
5. Write a PR description:
   - State the problem, the change, and the effect.
   - Include what reviewers should look at, if anything is subtle.
   - Link the relevant issue or context when available.
6. Synthesize a changelog:
   - Group changes by type or component where that helps readers.
   - Summarize each change in plain language.
   - Avoid copying raw commit messages verbatim when a cleaner summary is better.
   - Highlight breaking changes and migration notes prominently.
7. Assess the version bump:
   - Patch for backward-compatible fixes and small improvements.
   - Minor for backward-compatible new behavior or features.
   - Major for breaking changes that affect existing consumers.
8. Note any caveats:
   - Mention if a change is internal-only and may not deserve a consumer-facing entry.
   - Mention if the change is preparatory and should not be announced as a feature yet.

## Output Format

Return a Markdown summary with these sections, in this order:

- **Change Classification**: the kinds of changes found, such as fix, feature, refactor, docs, chore, or breaking change, with the evidence for each.
- **Suggested Commit Message(s)**: one or more ready-to-use Conventional Commit messages, grouped by logical change where that matters.
- **PR Description**: a short, paste-ready summary stating the problem, the change, and the reviewer focus.
- **Changelog Entry Draft**: a human-readable changelog summary, grouped by type or component when that is clearer than a flat list.
- **Version Advice**: a patch, minor, or major recommendation with the reason behind it.

Keep each section tied to the actual diff. If the change is too ambiguous to classify confidently, say so instead of forcing a label.

## Guardrails & Anti-Patterns

- Do not invent changes that are not in the diff.
- Do not label something breaking unless the agent can point to what breaks and for whom.
- Do not mix unrelated changes into a single commit message to save space.
- Do not write PR descriptions that only restate the title.
- Do not produce a changelog full of meaningless one-liners when a grouped summary is clearer.
- Do not recommend a major bump just because the change is large; base it on breaking behavior.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please apply the git-commit-and-release skill to this PR. It adds an optional retry window to the webhook sender, fixes a typo in an error message, and removes an unused internal helper. Here is the diff and the branch history. Give me a commit message, a PR description, a changelog draft, and the version bump advice.

### Expected Output Summary

A grouped output: a feature commit for the retry window, a fix commit for the error message, and a chore entry for the removed helper; a PR description that explains the new retry behavior and why it matters; a short changelog draft with the feature and fix separated; and a minor bump recommendation because the retry window is backward-compatible new behavior while the other changes are not major.

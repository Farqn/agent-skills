---
name: <skill-folder-name>
description: >
  One concise, keyword-rich paragraph between 60 and 350 characters explaining exactly
  what this skill does and when an AI agent should trigger it. State the action, the
  context, and the outcome. Avoid marketing fluff.
category: security | engineering | review | testing | debugging | documentation | performance | database | workflow
tags: [tag1, tag2, tag3]
version: 1.0.0
---

# <Human-Readable Skill Title>

## Purpose & Scope

Explain the problem this skill solves and the boundaries around it. Say what the agent
should accomplish end to end, and what is explicitly out of scope. Keep this grounded and
specific.

## When to Use / When NOT to Use

### When to Use

- Trigger signal one
- Trigger signal two
- Trigger signal three

### When NOT to Use

- Situation where this skill should not fire
- Situation where a different skill is a better fit
- Case where the requested task is too vague or missing prerequisites

## Inputs & Prerequisites

List what the agent should ask for or read first before acting. Examples:

- The relevant file paths, diff, or logs
- The language, framework, and approximate scope of the change
- Any constraints such as existing conventions, access levels, or freeze windows
- What the agent should NOT assume

## Step-by-Step Workflow

Write deterministic, numbered steps the agent can follow in order. Each step should be
actionable, not vague.

1. Read or request the specific inputs listed above.
2. Perform the first concrete analysis or action.
3. Continue with the next step, and so on.
4. ...
5. ...

Keep the workflow bounded. If a step depends on a prior result, say so explicitly.

## Output Format

Define the exact structure the agent must return. For example:

- A Markdown report with these sections in this order
- A table with these columns
- A severity rating scale with these definitions
- The exact file annotations or comments to produce

Be specific enough that two agents following this skill produce comparable output.

## Guardrails & Anti-Patterns

State what the agent must NOT do. Examples:

- Never fabricate facts, citations, CVEs, or metrics the agent did not verify.
- Never modify behavior outside the stated scope.
- Never leak secrets, tokens, or private data in output.
- Never introduce a change that cannot be explained by the steps above.

## Example Prompt & Expected Output Summary

### Example Prompt

One realistic prompt a developer can copy and paste, for example:

> Please apply the <skill-name> skill to the current repository. Here is the context...

### Expected Output Summary

A short preview of what good output looks like. Keep it concrete: mention the sections,
the level of detail, and the kind of recommendations or artifacts the agent should produce.

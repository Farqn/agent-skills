---
name: docs-writer
description: >
  Write clear technical documentation for READMEs, quickstarts, API references, and ADRs,
  with scannable structure, working copy-paste snippets, explicit prerequisites, and no filler.
category: documentation
tags: [documentation, README, quickstart, API-reference, ADR, technical-writing, scannable]
version: 1.0.0
---

# Documentation Writer

## Purpose & Scope

This skill helps an AI agent write documentation that developers can actually use. The agent
organizes information so readers can scan it quickly, copy working snippets, and understand what
they need before they start.

Scope: READMEs, onboarding guides, quickstarts, API references, Architecture Decision Records
(ADRs), and other developer-facing technical writing. Out of scope: marketing copy, essays,
creative writing, and documentation that should be written in a different tone or purpose.

## When to Use / When NOT to Use

### When to Use

- Writing or improving a README or project guide.
- Creating a quickstart or getting-started path for a new tool, library, or service.
- Documenting an API, command, or configuration surface.
- Recording a decision in an ADR with the context, options, and rationale.
- Clarifying prerequisites, setup, and common failure points for users.

### When NOT to Use

- The audience is non-technical or the content is promotional rather than instructional.
- There is no real subject matter to document yet.
- The request is only for tone polishing without structural improvement.
- The documentation should be extremely brief, such as a short comment, and a full document is overkill.

## Inputs & Prerequisites

Before writing, the agent should gather:

- The reader's assumed knowledge and goal.
- The subject: project, feature, API, command, or decision being documented.
- Prerequisites, dependencies, versions, and access requirements.
- Concrete examples, commands, configurations, or request/response samples that should appear.
- Constraints: supported environments, known gaps, or things not yet available.
- Any existing documentation to preserve, update, or avoid contradicting.

The agent should not invent version numbers, commands, or API behavior it has not seen. If something is uncertain, it should mark it clearly.

## Step-by-Step Workflow

1. Decide the document's purpose and audience. Say what the reader should be able to do after reading it.
2. Sketch the structure first:
   - READMEs usually need purpose, prerequisites, quick setup, usage, and reference pointers.
   - Quickstarts need a minimal path from zero to a working result.
   - API references need consistent descriptions of operations, inputs, outputs, errors, and examples.
   - ADRs need context, options considered, the decision, and the consequences.
3. List prerequisites explicitly. Include required tools, accounts, permissions, versions, and startup steps that are easy to forget.
4. Write scannable content:
   - Use headings, short paragraphs, and lists.
   - Put the most important information near the top.
   - Keep one idea per section where possible.
5. Provide working snippets:
   - Make examples copy-pasteable and syntactically valid for the target language or shell.
   - Show the smallest useful example first, then expand only if needed.
   - Avoid placeholder scaffolding that will mislead the reader.
6. Show both success and common failure points:
   - Mention likely mistakes, missing setup steps, and environment differences when relevant.
   - Keep warnings concrete and actionable.
7. Use consistent terminology. Avoid switching between synonyms for the same concept.
8. Trim filler:
   - Remove restatements of the obvious.
   - Remove long introductions that do not help the reader act.
   - Keep explanations tied to decisions or usage.
9. Cross-link where helpful. Point to deeper docs, source, or related guides instead of cramming everything into one page.
10. Review for completeness and clarity:
    - Could a reader follow the instructions without guessing?
    - Are the examples consistent with the surrounding text?
    - Is anything missing that a reader would need?

## Output Format

Return the requested document in the appropriate format, plus a short Markdown note covering:

- **Audience**: who the document is for.
- **Goal**: what the reader should accomplish.
- **Structure**: the sections included and why.
- **Assumptions**: any versions, environments, or prerequisites assumed.
- **Open Questions**: anything not yet known or still needing review.

For READMEs and quickstarts, prefer a top section that answers "what is this" and "how do I try it" quickly. For ADRs, use a stable structure: context, options, decision, consequences, and status.

## Guardrails & Anti-Patterns

- Do not write fake commands, endpoints, or output that was not provided or inferred safely.
- Do not pad the document with vague motivation or repeated summaries.
- Do not hide prerequisites at the end of the document.
- Do not use different names for the same concept within one document.
- Do not overcomplicate an example just to show more syntax.
- Do not claim a workflow is complete when it depends on missing steps.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please write a README and quickstart for a small CLI tool that validates JSON schemas, using the docs-writer skill. Include prerequisites, installation, a minimal working example, common errors, and links to the full flag reference. The tool is written in Rust and published as a single binary.

### Expected Output Summary

A README that opens with a one-line description, a short "why this exists" note, prerequisites, installation, a quickstart that gets the reader from zero to a working validation command, a few realistic examples, and a common-errors section. The snippets should be copy-pasteable and the document should move quickly into usable content without filler.

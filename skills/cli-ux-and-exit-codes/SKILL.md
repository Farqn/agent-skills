---
name: cli-ux-and-exit-codes
description: >
  Audit CLI flags, --json output, TTY versus non-TTY behavior, and standard exit codes so command-
  line tools behave predictably, are easy to script, and fail in conventional ways.
category: engineering
tags: [CLI, command-line, UX, exit-codes, --json, TTY, scripting, flags]
version: 1.0.0
---

# CLI UX and Exit Codes

## Purpose & Scope

This skill guides an AI agent through reviewing a command-line tool’s user experience and scripting
behavior. The agent checks whether flags are sensible, output modes are clear, interactive behavior
is appropriate, and exit codes follow conventional expectations.

Scope: CLI flags and arguments, output formatting, `--json` or machine-readable modes, TTY and
non-TTY behavior, interactive prompts, and exit code conventions. Out of scope: full terminal UI
design, visual styling, and platform-specific packaging unless it directly affects CLI behavior.

## When to Use / When NOT to Use

### When to Use

- A CLI tool is being reviewed or designed and scripting friendliness matters.
- The tool has unclear flags, inconsistent output, or surprising interactive behavior.
- Users or scripts need reliable exit codes and machine-readable output.
- The tool behaves differently in terminals and pipes in ways that should be audited.

### When NOT to Use

- The tool is not command-line based or has no CLI interface.
- The issue is only about internal implementation with no user-facing CLI impact.
- The agent cannot run, read, or reason about the CLI behavior.
- The request is to redesign the entire tool without focusing on CLI UX or exit behavior.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The CLI interface, including commands, flags, arguments, and subcommands.
- The output formats the tool can produce, including human-readable and machine-readable modes.
- The interactive behavior, prompts, and TTY-dependent behavior, if any.
- The exit codes used by the tool and the situations they represent.
- The ways users or scripts are expected to call the tool.

The agent should not assume a CLI is script-friendly just because it prints text. If output format,
error handling, or exit codes are inconsistent, the agent should flag that as a usability problem.

## Step-by-Step Workflow

1. Inventory the CLI interface. List commands, subcommands, flags, and arguments.
2. Review flag design:
   - Check whether flags are named clearly and consistently.
   - Look for overlapping flags, ambiguous shorthand, or unexpected interactions.
   - Flag options that are hard to discover or easy to misuse.
3. Review argument handling:
   - Identify required versus optional arguments.
   - Look for unclear positional arguments or hidden required inputs.
   - Flag argument patterns that are confusing or error-prone.
4. Review output modes:
   - Assess whether human-readable and machine-readable output are both useful.
   - Check whether `--json` or similar modes are stable and complete.
   - Flag output that changes shape in ways that break consumers.
5. Review TTY and non-TTY behavior:
   - Identify where the tool changes behavior based on terminal presence.
   - Look for interactive prompts that break in pipes or scripts.
   - Flag behavior that is surprising when the tool is used non-interactively.
6. Review interactive prompts:
   - Check whether prompts are necessary, clear, and cancelable.
   - Look for prompts that assume a terminal when one may not be available.
   - Flag interactive behavior that should be controllable through flags.
7. Review exit codes:
   - Identify what exit codes the tool uses and what each means.
   - Check whether success and failure are distinguished clearly.
   - Flag missing or inconsistent exit codes for common failure modes.
8. Review error messages and usage help:
   - Assess whether errors are understandable and actionable.
   - Look for help text that explains flags, output modes, and common use cases.
   - Flag errors or help that leave the user guessing.
9. Review scripting friendliness:
   - Determine whether the tool can be used reliably in scripts and pipelines.
   - Check for stable output, predictable failure, and controllable behavior.
   - Flag features that make automation harder than necessary.
10. Summarize the UX and exit-code improvements that would make the tool clearer and more scriptable.

## Output Format

Return a Markdown review with the following structure:

- **CLI Summary**: the tool, its main commands, and the interface under review.
- **Findings Table**: one row per issue using these columns:

| Severity | Area | Issue | Evidence | Suggested Improvement |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| High | The CLI behavior is likely to confuse users or break scripts in a meaningful way. |
| Medium | The CLI has a usability, output, or exit-code gap worth fixing. |
| Low | A refinement or consistency improvement with limited direct impact. |

- **Exit Code Notes**: the exit codes used and the recommended conventions.
- **Output and TTY Notes**: the machine-readable and interactive behavior that needs attention.
- **Positive Notes**: existing CLI strengths, if specific and useful.

## Guardrails & Anti-Patterns

- Do not assume a CLI is good because it works for one interactive use case.
- Do not recommend interactive prompts for behavior that should be flag-controlled.
- Do not treat machine-readable output as optional if scripting is a goal.
- Do not ignore exit code conventions; they matter for automation.
- Do not invent flag names or behaviors that do not match the tool.
- Do not hide uncertainty about how the tool behaves in non-TTY contexts.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please run the cli-ux-and-exit-codes skill on our deployment CLI. It has several flags, a `--json` output mode, interactive prompts when run in a terminal, and inconsistent exit codes on failure. Here are the commands, flags, output examples, and the current exit behavior.

### Expected Output Summary

A concise review with a CLI summary, a findings table sorted by severity, exit code notes recommending clearer failure codes, output and TTY notes on the `--json` mode and interactive prompts, and a few positive notes where the CLI already behaves well. The review should focus on making the tool easier to script and more predictable in both interactive and non-interactive use.

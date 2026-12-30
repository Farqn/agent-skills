---
name: test-generator
description: >
  Generate edge-case-driven unit and integration tests using Arrange-Act-Assert, mocking
  only at real boundaries, boundary value analysis, and failure-path coverage, while avoiding
  brittle tests that assert implementation details.
category: testing
tags: [testing, unit-test, integration-test, TDD, edge-cases, mocking, Arrange-Act-Assert]
version: 1.0.0
---

# Test Generator

## Purpose & Scope

This skill helps an AI agent generate meaningful tests for existing or new code. The agent
focuses on what the behavior should guarantee, not on mirroring the implementation line by
line.

Scope: unit tests for functions, classes, and modules; integration tests for boundaries such
as HTTP handlers, repositories, and adapters; and targeted edge-case coverage. Out of scope:
replacing a test strategy wholesale without context, generating meaningless coverage spam, and
writing tests that assert private implementation details.

## When to Use / When NOT to Use

### When to Use

- The code already has a clear behavior, contract, or failure mode worth protecting, and no acceptable test covers it.
- A function, module, or endpoint is changing and the team wants evidence that the change preserves the important behavior.
- A bug, edge case, or failure path is known and the repo has no durable coverage for it.
- The task is to write characterization tests before a refactor so later changes stay safe.

### When NOT to Use

- The code is trivial, declarative, or already well tested for the same behavior.
- The goal is to inflate coverage numbers without improving confidence.
- There is no stable spec, contract, or expected behavior to target.
- The agent is asked to test private fields, internal state, or unrelated implementation choices.

## Inputs & Prerequisites

Before generating tests, the agent should collect:

- The code under test and the public interface it exposes.
- The intended behavior, invariants, and failure modes, if documented or inferable.
- Relevant dependencies and which ones are real boundaries worth mocking.
- Existing tests to avoid duplicating or contradicting them.
- Any framework, runner, or assertion style already used in the project.

The agent should not assume a mocking strategy without identifying the boundary. If a dependency
is in-process logic, it is usually better to test it directly or split the design than to mock
it blindly.

## Step-by-Step Workflow

1. Identify what the code is supposed to do. Extract the contract: inputs, outputs, side effects, errors, and invariants.
2. List the meaningful scenarios:
   - Happy path with representative input.
   - Boundary values: empty, zero, one, maximum, near-limit, and just-over-limit.
   - Invalid input: missing fields, wrong types, out-of-range values, and malformed data.
   - State-dependent cases: repeated calls, interleaved operations, and idempotent behavior.
   - Failure paths: network or dependency errors, timeout, partial failure, and recovery behavior.
3. Decide what to mock and what to keep real:
   - Mock only true external boundaries such as HTTP calls, file I/O, process execution, clocks, and infrastructure adapters.
   - Keep pure logic, in-memory transformations, and internal collaborators real where practical.
   - Avoid mock-heavy tests that verify the mock setup more than the behavior.
4. Write each test using Arrange-Act-Assert:
   - Arrange: set up input, state, and collaborators.
   - Act: invoke the behavior under test once, clearly.
   - Assert: verify the outcome, error, or side effect, not the internal steps.
5. Keep tests narrow and readable:
   - One behavior per test.
   - Clear names that describe the scenario and expected outcome.
   - Minimal setup; avoid giant fixtures that obscure intent.
6. Add characterization tests when stabilizing legacy code:
   - Capture the current observable behavior before changing it.
   - Prefer testing public behavior, not the current internal shape.
7. Choose integration tests where the contract crosses a boundary:
   - Use a real or realistically isolated adapter for HTTP handlers, database access, queues, or external services when feasible.
   - Keep integration tests focused on the crossing point, not the entire system.
8. Review for brittleness:
   - Remove assertions that depend on exact call order, private fields, or unrelated implementation details.
   - Replace fragile string matching or whitespace assertions with behavior-level checks where possible.
9. Verify the tests are useful:
   - They should fail when behavior regresses and stay stable when irrelevant details change.
   - They should communicate intent to a future reader.
10. Document any assumptions or limitations in the test file or nearby notes.

## Output Format

Return the generated tests plus a short Markdown summary containing, in this order:

- **Scope**: what was tested and what was intentionally not tested.
- **Scenarios Covered**: the behaviors and edge cases included, with one line each.
- **Test Cases**: the key test names or descriptions, if they help a reader navigate.
- **Mocks and Boundaries**: which dependencies were mocked as real boundaries and why.
- **Assumptions**: any inferred behavior, fixtures, or contract details the agent relied on.
- **Limitations**: behavior not covered or cases left for a human decision.

Each test should be self-contained and follow the project's conventions for imports, runners, and assertions. Avoid dumping large blocks of placeholder assertions.

## Guardrails & Anti-Patterns

- Do not generate tests that assert private fields, private methods, or internal data structures unless that is the only viable contract and the agent explains why.
- Do not create a test for every line of code just to raise coverage.
- Do not mock a dependency that is actually part of the behavior under review.
- Do not hardcode output values derived from the current implementation if the test should instead express the spec.
- Do not write tests that are likely to break on harmless refactors.
- Do not fabricate edge cases the code does not actually encounter; tie them to real input or state possibilities.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please generate tests for the pricing calculator module using the test-generator skill. The module takes a cart, applies tax rules, and returns totals. Include edge cases for empty carts, zero prices, missing tax rules, and rounding behavior. Use the project's existing test framework and mock only the tax rule service.

### Expected Output Summary

A small, focused test suite covering the main success path and the requested edge cases, plus a short summary of scope and assumptions. The tests should use Arrange-Act-Assert, mock only the tax rule service, and assert on returned totals, error handling, and rounding outcomes rather than internal steps. The summary should note the behaviors covered and any case left for human review, such as exact rounding policy.

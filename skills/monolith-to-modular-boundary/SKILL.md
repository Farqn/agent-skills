---
name: monolith-to-modular-boundary
description: >
  Carve module boundaries, break circular dependencies, and tighten public APIs so a large codebase
  can be split or understood in smaller, safer pieces.
category: engineering
tags: [monolith, modular, boundaries, dependencies, public-API, refactoring, architecture]
version: 1.0.0
---

# Monolith to Modular Boundary

## Purpose & Scope

This skill guides an AI agent through finding and improving module boundaries in a large codebase.
The agent looks for where responsibilities blur, where dependencies loop back on themselves, and
where public APIs leak too much internal detail.

Scope: boundary identification, dependency analysis, public API design, circular dependency
breakage, and incremental separation planning. Out of scope: full system rewrite, complete
microservice migration, and product redesign unless the boundary work directly supports that move.

## When to Use / When NOT to Use

### When to Use

- A codebase is large, tangled, or hard to split because modules depend on too much.
- There are circular or wide dependencies that make changes risky.
- The team wants to carve out modules, libraries, or services with clearer boundaries.
- The public API of a module leaks internals and makes reuse awkward.

### When NOT to Use

- The codebase is already small, clear, and well-separated.
- The issue is only about naming or formatting with no boundary impact.
- The agent cannot see the dependency structure or module responsibilities.
- The request is to split everything at once without analyzing boundaries first.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The modules, packages, or layers under review and their current dependencies.
- The responsibilities each module is supposed to have, if known.
- The public interfaces, types, or APIs each module exposes.
- The circular or wide dependencies that cause friction.
- Any planned split, extraction, or restructuring goals.

The agent should not assume a boundary is good because a folder exists. If dependencies cross the
boundary in both directions or leak internals, the agent should flag that as a boundary problem.

## Step-by-Step Workflow

1. Inventory the current structure. List the modules, layers, or packages and what each is supposed to do.
2. Identify responsibility blur:
   - Look for modules that do too many unrelated things.
   - Identify features or concerns that are split awkwardly across modules.
   - Flag responsibilities that belong together but are scattered.
3. Map dependencies:
   - Identify which modules depend on which.
   - Look for dependency chains that are too long or too broad.
   - Flag modules that pull in far more than they need.
4. Find circular dependencies:
   - Identify cycles where modules depend on each other directly or indirectly.
   - Determine whether the cycle is structural or accidental.
   - Flag cycles that make separation or testing difficult.
5. Review public API surfaces:
   - Assess whether each module exposes only what others need.
   - Look for internals leaking through public interfaces, types, or contracts.
   - Flag overly broad APIs that invite tight coupling.
6. Identify boundary violations:
   - Spot cases where one module reaches into another’s internals or bypasses its interface.
   - Look for shared mutable state, hidden coupling, or back-channel dependencies.
   - Flag violations that weaken the intended boundary.
7. Propose boundary adjustments:
   - Suggest where to split, merge, or redirect responsibilities.
   - Recommend narrower public APIs and cleaner dependency direction.
   - Prefer changes that reduce coupling without rewriting the whole system.
8. Plan cycle breakage:
   - Identify the smallest dependency to cut, abstract, or move.
   - Suggest interfaces, events, or indirection where direct coupling is too tight.
   - Avoid breaking cycles by introducing another tangled layer.
9. Plan incremental separation:
   - Order the work so each step reduces coupling without destabilizing the system.
   - Start with the boundaries that give the most clarity for the least risk.
   - Avoid trying to separate everything in one move.
10. Document the intended boundary model so future changes stay aligned.

## Output Format

Return a Markdown report with the following structure:

- **Boundary Summary**: the modules or layers under review and their intended responsibilities.
- **Dependency Map Notes**: the current dependency direction, cycles, and wide dependencies.
- **Findings Table**: one row per issue using these columns:

| Severity | Module/Area | Issue | Evidence | Suggested Boundary Change |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| High | The boundary or dependency structure makes the codebase hard to split, test, or change safely. |
| Medium | The boundary has a meaningful violation or leak worth fixing. |
| Low | A refinement or API tightening with limited direct impact. |

- **Boundary Recommendations**: the proposed module splits, API tightening, and dependency direction changes.
- **Cycle-Breaking Notes**: the specific dependencies to cut or abstract.
- **Incremental Plan**: the order of steps that reduces coupling with the least risk.
- **Positive Notes**: existing boundaries or clean separations already done well, if specific and useful.

## Guardrails & Anti-Patterns

- Do not recommend splitting a system before the boundaries are understood.
- Do not add another layer just to hide a cycle.
- Do not treat every dependency as a problem; focus on the ones that create real coupling.
- Do not recommend leaking more internals just to make a split easier.
- Do not assume a module boundary is correct because it already exists.
- Do not hide the cost of incremental separation; plan it in a realistic order.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the monolith-to-modular-boundary skill on our application core. The billing, user, and notification modules depend on each other in several places, some public APIs expose internal types, and there are a few circular dependencies. We want clearer boundaries before we extract a service. Here are the module list, the dependency map, and the current public interfaces.

### Expected Output Summary

A concise report with a boundary summary, dependency map notes on the current cycles and wide dependencies, a findings table with boundary violations and API leaks, and boundary recommendations that tighten public APIs and redirect dependencies. The incremental plan should order the changes so the team can reduce coupling step by step without rewriting the whole core at once.

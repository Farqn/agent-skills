---
name: performance-profiler
description: >
  Analyze performance with evidence first: state measurement criteria, then examine algorithmic
  complexity, N+1 queries, redundant re-renders, blocking I/O, memory leaks, bundle bloat, and
  caching pitfalls before proposing optimizations.
category: performance
tags: [performance, profiling, algorithmic-complexity, N+1, I/O, memory, caching, measurement]
version: 1.0.0
---

# Performance Profiler

## Purpose & Scope

This skill helps an AI agent investigate performance concerns in a disciplined, evidence-first
way. The agent defines what "better" means before suggesting changes, then finds the likely hot
spots and the cost behind them.

Scope: identifying waste, bottlenecks, and risky patterns in application code, data access,
rendering, I/O, memory usage, and delivery size. Out of scope: blind micro-optimization, guessing
bottlenecks without measurement, and changes that should be treated as architecture redesigns
without first quantifying the problem.

## When to Use / When NOT to Use

### When to Use

- A page, request, job, or workflow is slow, heavy, or scaling poorly.
- Reviewing code for common performance antipatterns before they become incidents.
- Investigating memory growth, repeated work, or excessive network or database traffic.
- Checking whether a change introduces avoidable cost.

### When NOT to Use

- The goal is to optimize everything preemptively without a defined problem.
- There is no way to say what is slow, for whom, or under what load.
- The real issue is product behavior or UX design, not runtime cost.
- The agent does not have enough information to reason about the hot path.

## Inputs & Prerequisites

Before profiling, the agent should gather:

- What is slow or expensive: endpoint, action, screen, job, or operation.
- The measurement criteria: latency, throughput, memory, CPU, bundle size, or cost.
- The load and conditions under which the problem appears.
- Relevant profiles, traces, logs, query plans, heap information, or timing data if available.
- The code path, data access pattern, rendering tree, or delivery artifact being examined.

The agent should not claim a bottleneck without some basis. If the evidence is thin, it should say what measurement would help next.

## Step-by-Step Workflow

1. State the measurement target. Define what is being optimized and how success will be recognized.
2. Identify the hot path. Locate the operation that dominates the cost under the observed conditions.
3. Check algorithmic complexity:
   - Look for unnecessary nested loops, repeated scans, quadratic work, or operations that grow badly with input size.
   - Ask whether the current approach is appropriate for the data volume.
4. Check data access:
   - Look for N+1 query patterns, fan-out across records, and per-item fetches that could be batched.
   - Review join behavior, query shape, and repeated work across a loop or render cycle.
   - Check for missing or misused indexes where database access is involved.
5. Check I/O and blocking:
   - Identify synchronous work inside hot paths, calls that wait unnecessarily, and serialization or parsing that happens too often.
   - Look for redundant network calls, duplicate fetches, and blocking operations that could be deferred or parallelized safely.
6. Check rendering and rework:
   - Identify unnecessary re-renders, repeated computation of the same value, and diffing or layout work that can be reduced.
   - Look for work tied to stale state, frequent invalidation, or excessive refresh.
7. Check memory behavior:
   - Look for growing collections, retained references, unbounded caches, and allocations that scale with load.
   - Identify leaks, leaks-in-progress, and patterns that keep data alive longer than needed.
8. Check delivery size where relevant:
   - Look for bundle bloat, unused dependencies, oversized payloads, and excessive client-side work.
   - Ask whether the cost is worth the feature it enables.
9. Check caching and invalidation:
   - Review cache keys, staleness, invalidation timing, and overly broad caching that hides bugs or creates inconsistency.
   - Identify missed caching opportunities and dangerous cache assumptions.
10. Compare proposed changes to the measurement criteria:
    - Prefer fixes that reduce the dominant cost, not just any change that looks clever.
    - Separate real gains from speculative improvements.
    - Note trade-offs such as complexity, memory for speed, or freshness for performance.

## Output Format

Return a Markdown report with these sections:

- **Focus**: the operation or surface being profiled and the measurement criteria.
- **Observations**: the evidence gathered, including the likely hot spots and their cost.
- **Suspects**: specific patterns found, such as N+1 queries, blocking I/O, redundant re-renders, or memory growth.
- **Analysis**: why each suspect matters under the observed conditions.
- **Recommendations**: ranked changes tied to the dominant cost, with expected effect and trade-offs.
- **Measurement Plan**: what to monitor before and after the change to confirm improvement.

Avoid vague advice. Each recommendation should reference the behavior it changes and the cost it targets.

## Guardrails & Anti-Patterns

- Do not optimize without saying what is being measured and why.
- Do not assume the slowest-looking code is the actual bottleneck without evidence.
- Do not recommend aggressive caching as a universal fix without discussing staleness and invalidation.
- Do not treat every loop as a problem; focus on loops that matter under real load.
- Do not suggest unsafe parallelism or risky rewrites just to chase speed.
- Do not ignore memory, network, or delivery cost while focusing only on CPU time.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the performance-profiler skill on our product listing page. It gets slower as catalog size grows, and the backend shows repeated database calls per item. State the measurement criteria, the likely hot spots, and the first changes worth trying.

### Expected Output Summary

A report that defines latency and database load as the criteria, identifies the per-item fetch pattern as the dominant suspect, and recommends batching or joining the data access before micro-optimizing rendering. It should also note any secondary issues such as redundant computation or missing caching, and suggest how to measure the effect before and after the change.

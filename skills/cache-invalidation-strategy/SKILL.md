---
name: cache-invalidation-strategy
description: >
  Choose TTLs, write-through and write-behind patterns, stampede guards, and consistency trade-offs
  so caches help performance without silently serving stale or inconsistent data.
category: performance
tags: [caching, cache-invalidation, TTL, write-through, write-behind, stampede, consistency]
version: 1.0.0
---

# Cache Invalidation Strategy

## Purpose & Scope

This skill guides an AI agent through designing or reviewing a cache strategy so it improves
performance without creating stale data, stampedes, or hidden inconsistency. The agent focuses on
when data should expire, how writes should flow, and how to protect the system when cache is miss
heavy or under load.

Scope: TTL design, cache eviction, write-through, write-behind, cache-aside patterns, stampede or
thundering-herd protection, and consistency trade-offs between cache and source of truth. Out of
scope: complete distributed system consistency theory, and hardware or network-level caching
unless it directly affects the application cache design.

## When to Use / When NOT to Use

### When to Use

- A system uses caching and the team wants a clearer invalidation and consistency plan.
- Cache staleness, stampedes, or inconsistent reads are causing problems.
- The team is choosing between cache-aside, write-through, or write-behind patterns.
- A hot key or heavy cache miss pattern is creating performance risk.

### When NOT to Use

- The system does not use caching or does not need it.
- The issue is only about raw computation speed with no cache behavior involved.
- The agent cannot see the cache usage, write paths, or consistency requirements.
- The request is to cache everything without considering staleness or cost.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The data being cached and the source of truth it comes from.
- The read and write patterns, including frequency, hotspots, and update behavior.
- The current TTL, eviction, and invalidation approach, if any.
- The tolerance for staleness and the cost of a stale read.
- Any cache stampede, burst, or consistency issues already observed.

The agent should not assume caching always helps. If the cache adds complexity without clear
benefit, or if staleness is unacceptable, the agent should say so before recommending a strategy.

## Step-by-Step Workflow

1. Identify the cached data and its source of truth. State what is being cached and what generates the authoritative value.
2. Classify the data by change behavior:
   - Determine whether the data changes rarely, frequently, or unpredictably.
   - Identify whether staleness is tolerable and for how long.
   - Separate read-heavy stable data from rapidly changing data.
3. Choose the caching pattern:
   - Compare cache-aside, write-through, write-behind, and passive expiry approaches.
   - Match the pattern to the write frequency, consistency needs, and failure behavior.
   - Flag patterns that are too complex for the actual benefit.
4. Design TTL and expiry:
   - Set TTLs based on data change rate and staleness tolerance.
   - Consider short TTLs for volatile data and longer ones for stable data.
   - Avoid one universal TTL for all data shapes.
5. Design invalidation:
   - Decide when cache entries should be cleared, updated, or marked stale.
   - Identify event-based invalidation, dependency-based invalidation, or time-based expiry.
   - Flag invalidation paths that are easy to miss or easy to bypass.
6. Review consistency trade-offs:
   - State whether the cache is allowed to be eventually consistent or must be closer to the source.
   - Identify the cost of a stale read versus the cost of a cache miss.
   - Note where strong consistency is necessary and where it is not.
7. Protect against stampedes:
   - Identify hot keys or heavy miss scenarios that can overwhelm the source.
   - Consider request coalescing, lock or lease patterns, probabilistic early expiry, or fallback values.
   - Flag thundering-herd risks when many waiters refetch the same key at once.
8. Review write behavior:
   - Check how updates flow to the cache and the source of truth.
   - Look for write paths that bypass the cache or leave it inconsistent.
   - Flag cases where the cache can become outdated after a write.
9. Review failure and fallback behavior:
   - Determine what happens when the cache is unavailable or returns errors.
   - Decide whether the system should fall back to the source, serve stale data, or fail.
   - Flag behavior that could cause sudden load spikes when the cache drops.
10. Summarize the chosen strategy, the trade-offs, and the safeguards needed to keep it healthy.

## Output Format

Return a Markdown design note with the following structure:

- **Cached Data Summary**: the data, source of truth, and access pattern.
- **Pattern Choice**: the selected caching pattern and why it fits.
- **TTL and Invalidation Table**: one row per data category using these columns:

| Data Category | TTL / Expiry | Invalidation Trigger | Consistency Expectation | Notes |

- **Staleness and Consistency Notes**: the acceptable staleness and the trade-offs involved.
- **Stampede and Hot-Key Notes**: the guards chosen for miss-heavy or hot-key scenarios.
- **Failure and Fallback Notes**: behavior when the cache is unavailable or inconsistent.
- **Open Questions**: any areas where the strategy depends on unresolved requirements.

Keep the strategy tied to the real data and access patterns. If a choice introduces more risk than benefit, say so.

## Guardrails & Anti-Patterns

- Do not assume a long TTL is always better for performance.
- Do not ignore write paths when designing cache invalidation.
- Do not treat all cached data as equally consistency-sensitive.
- Do not add complex invalidation without a clear need.
- Do not forget stampede protection for hot or miss-heavy keys.
- Do not hide the cost of staleness; state what a stale read can cause.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the cache-invalidation-strategy skill to design a caching plan for a product catalog service. Catalog data changes occasionally, some entries are hot during launches, and stale data during a sale would be bad. Here are the read and write patterns, the current TTL usage, and the known hot-key behavior.

### Expected Output Summary

A concise design note with a cached data summary, a pattern choice that fits the catalog’s change rate, a TTL and invalidation table for stable, volatile, and hot data, staleness and consistency notes, stampede protections for hot keys, and fallback behavior for cache outages. The design should balance performance with the risk of stale sale data and avoid a one-size-fits-all TTL.

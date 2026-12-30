---
name: queue-and-worker-health-check
description: >
  Inspect queue dead-letter queues, poison messages, consumer lag, concurrency, and graceful
  shutdown behavior to find reliability and processing health problems before they grow.
category: performance
tags: [queue, worker, DLQ, poison-message, consumer-lag, concurrency, shutdown, backpressure]
version: 1.0.0
---

# Queue and Worker Health Check

## Purpose & Scope

This skill guides an AI agent through reviewing a queued-work system and its workers. The agent
looks for buildup, stuck messages, unhealthy concurrency, and shutdown or recovery gaps that can
hide reliability problems.

Scope: queues, dead-letter queues, poison or stuck messages, consumer lag, worker concurrency,
backpressure, and shutdown or restart behavior. Out of scope: full message broker architecture
review, complete workflow redesign, and business logic review unless it directly affects queue
health.

## When to Use / When NOT to Use

### When to Use

- A worker system is falling behind, reprocessing failed messages, or showing growing lag.
- Dead-letter queues or repeated failures are increasing and the cause is unclear.
- The team wants to check concurrency, backpressure, or shutdown behavior.
- There is concern about poison messages, lost work, or unbalanced load across workers.

### When NOT to Use

- The system does not use queues or background workers.
- The issue is only about the business logic of the work items, with no queue health angle.
- The agent cannot see the queue, worker, or processing behavior in question.
- The problem is purely external and not reflected in the worker or queue behavior.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The queue or broker setup and the worker architecture consuming it.
- Current lag, throughput, failure rate, and dead-letter behavior, if available.
- The processing model: prefetch, batching, concurrency, retries, and timeouts.
- The failure and retry policy for failed or poison messages.
- Any shutdown, restart, redeploy, or scaling behavior that affects processing.

The agent should not assume a queue is healthy just because messages are moving. If lag, failures,
or retries are growing, the agent should treat that as a signal worth investigating.

## Step-by-Step Workflow

1. Inventory the queue and worker topology. Identify producers, queues, consumers, and any DLQ or retry channels.
2. Review consumer lag:
   - Check whether the queue is building up and whether workers are keeping up.
   - Look for growing lag, stalled processing, or sudden drops in throughput.
   - Flag lag that is not explained by a temporary spike.
3. Review dead-letter and failure behavior:
   - Identify how failed messages move to DLQs or retry paths.
   - Look for repeated failures on the same messages or message classes.
   - Flag poison messages or bad payloads that block healthy processing.
4. Review retry and backoff:
   - Check whether retries are sensible and not overwhelming the queue or downstream.
   - Look for tight retry loops, missing backoff, or retry storms.
   - Flag retry behavior that hides a real processing problem.
5. Review concurrency and capacity:
   - Assess whether worker concurrency matches the workload and infrastructure.
   - Look for too little parallelism, too much parallelism, or unbalanced consumption.
   - Flag settings that cause overload, idle workers, or contention.
6. Review backpressure and flow control:
   - Identify how the system behaves when the queue grows or downstream slows.
   - Look for missing backpressure, unbounded prefetch, or uncontrolled fetching.
   - Flag behavior that can make a transient problem worse.
7. Review graceful shutdown and restart:
   - Check whether workers finish or safely park work during shutdown.
   - Look for lost messages, abrupt stops, or repeated reprocessing after restart.
   - Flag shutdown behavior that creates duplicates or drops work.
8. Review visibility, timeouts, and locking:
   - Identify how in-flight work is tracked and reclaimed if a worker fails.
   - Look for timeout misconfiguration, lock contention, or messages stuck in processing.
   - Flag settings that cause double processing or stalled messages.
9. Review monitoring and alerting:
   - Check whether lag, DLQ growth, retry rate, and error signals are visible.
   - Look for missing alerts on buildup or poison message accumulation.
   - Flag gaps that let queue health degrade without notice.
10. Summarize the highest-impact health issues and the concrete changes that would improve processing stability.

## Output Format

Return a Markdown report with the following structure:

- **Queue and Worker Summary**: the topology and current processing health.
- **Findings Table**: one row per issue using these columns:

| Severity | Area | Issue | Evidence | Suggested Fix |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| Critical | The queue or worker behavior is causing message loss, dangerous buildup, or repeated processing failures. |
| High | The system has a meaningful lag, retry, concurrency, or shutdown problem. |
| Medium | The system has a health or visibility gap worth closing. |
| Low | A refinement or hygiene improvement with limited direct impact. |

- **Processing Health Notes**: the lag, DLQ, retry, and concurrency concerns most worth addressing.
- **Shutdown and Recovery Notes**: the shutdown, restart, and visibility issues that affect reliability.
- **Positive Notes**: existing monitoring or control behavior already done well, if specific and useful.

## Guardrails & Anti-Patterns

- Do not assume lag is harmless just because messages are still moving.
- Do not recommend raising concurrency without considering downstream load and backpressure.
- Do not ignore poison messages or repeated failures; they often point to a real bug.
- Do not treat retries as always beneficial; check whether they mask a deeper issue.
- Do not assume shutdown is safe without checking for lost or duplicated work.
- Do not hide uncertainty about lag, visibility, or failure causes.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please run the queue-and-worker-health-check skill on our background job system. Consumer lag has been growing, a DLQ is filling with failed payment events, and workers sometimes restart without draining in-flight work. Here are the queue config, worker concurrency settings, retry policy, and recent lag and failure trends.

### Expected Output Summary

A concise report with a queue and worker summary, a findings table sorted by severity, processing health notes on lag and DLQ growth, and shutdown and recovery notes on in-flight work handling. The top items should be concrete: for example, poison payment events causing repeated failures, retry behavior that may be too aggressive, and a shutdown gap that risks lost or duplicated work. Each High or Critical item should include a concrete suggested fix.

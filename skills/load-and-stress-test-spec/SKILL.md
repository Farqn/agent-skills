---
name: load-and-stress-test-spec
description: >
  Define realistic load profiles, concurrency targets, bottleneck hypotheses, and pass/fail gates
  for load and stress testing, so results measure the right system behavior under real pressure.
category: testing
tags: [load-testing, stress-testing, concurrency, throughput, bottleneck, pass-fail, performance-test]
version: 1.0.0
---

# Load and Stress Test Spec

## Purpose & Scope

This skill guides an AI agent through designing a load or stress test that measures the right
thing. The agent defines the profile, the target load, the system boundaries, and the pass/fail
gates so the test is meaningful rather than just intense.

Scope: load profile design, concurrency and throughput targets, bottleneck hypotheses, metric
selection, and pass/fail criteria. Out of scope: full performance tuning, infrastructure sizing,
and blind stress destruction without a measurement goal.

## When to Use / When NOT to Use

### When to Use

- The team wants to test how a service behaves under realistic or peak load.
- There is a need to define success and failure criteria before running the test.
- The test should focus on a specific operation, workflow, or bottleneck.
- The team wants to avoid a load test that is dramatic but uninformative.

### When NOT to Use

- The goal is to tune the system without a load target or measurement question.
- There is no system, workload, or metric baseline to test against.
- The request is only to “break it” without defining what breakage means.
- The agent cannot define the workload or identify the relevant metrics.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The system or service under test and the operation to stress.
- The expected or desired load patterns, including peak and typical behavior.
- The relevant metrics, such as latency, throughput, error rate, saturation, or resource usage.
- The boundaries of the test, including what is in scope and what is external.
- Any known bottlenecks, limits, or previous performance observations.

The agent should not assume a load test is successful just because the system survives it. If the
test goal is unclear, the agent should define the question first and then design the profile.

## Step-by-Step Workflow

1. Define the measurement question. State what the test should reveal, such as peak throughput, latency under load, or failure behavior at pressure.
2. Choose the workload:
   - Model the requests, jobs, or transactions the system actually handles.
   - Include the important mix of operations, not just one easy request type.
   - Keep the workload realistic enough to answer the measurement question.
3. Define the load profile:
   - Specify the target concurrency, request rate, or job rate.
   - Define ramp-up, steady state, and optional peak or spike phases.
   - Avoid arbitrary intensity; tie load to the system’s expected use.
4. Set concurrency and batching assumptions:
   - Identify how much parallelism the test uses and why.
   - Note connection pooling, batch size, or session behavior that affects the result.
   - Flag assumptions that may artificially help or hurt the system.
5. Identify bottleneck hypotheses:
   - List the likely limits, such as CPU, memory, I/O, database access, locks, or downstream services.
   - State which bottleneck the test is meant to expose or stress.
   - Distinguish a real bottleneck from a test artifact.
6. Select metrics:
   - Choose latency, throughput, error rate, queue depth, saturation, or resource use as appropriate.
   - Include both success metrics and failure signals.
   - Avoid measuring only the easiest number to collect.
7. Define pass/fail gates:
   - Set concrete thresholds for success, degradation, and failure.
   - Define what should happen if latency rises, errors increase, or a resource saturates.
   - Make the gates specific enough to judge the result objectively.
8. Define safety and stop conditions:
   - Identify when the test should stop early, such as excessive errors or dangerous saturation.
   - Set bounds that protect the system from unintended harm.
   - Flag destructive stress tests separately from realistic load tests.
9. Plan observation and analysis:
   - Describe what to record during the test and how to interpret it.
   - Include warmup, steady-state, and recovery behavior where relevant.
   - Note what evidence would support or refute the bottleneck hypothesis.
10. Write the spec as a clear, repeatable test description.

## Output Format

Return a Markdown test spec with the following structure:

- **Measurement Goal**: the question the test is meant to answer.
- **Workload Summary**: the operations, mix, and assumptions in the test.
- **Load Profile**: concurrency, rate, ramp-up, steady state, and any spike or stress phase.
- **Bottleneck Hypotheses**: the suspected limits and why they matter.
- **Metrics**: the measurements to collect and why each matters.
- **Pass/Fail Gates**: the thresholds and conditions that define success, degradation, and failure.
- **Safety and Stop Rules**: when the test should pause or stop.
- **Analysis Plan**: what to look for in the results and how to conclude.

Keep the spec concrete. If a threshold or target is not yet known, say what would define it instead of inventing one.

## Guardrails & Anti-Patterns

- Do not design a load test without a clear measurement goal.
- Do not set pass/fail gates purely by intuition; tie them to the system’s needs.
- Do not ignore warmup, steady state, or recovery behavior.
- Do not treat extreme stress as equivalent to realistic load.
- Do not select metrics only because they are easy to collect.
- Do not hide the assumptions that shape the test result.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the load-and-stress-test-spec skill to design a load test for our search endpoint. We want to know how latency and error rates behave at peak concurrency, and we suspect database query cost is the bottleneck. Here is the endpoint, the expected peak traffic pattern, and the metrics we can collect.

### Expected Output Summary

A concise spec with a measurement goal, a workload summary, a load profile with ramp-up and steady state, bottleneck hypotheses focused on database cost, the metrics to collect, concrete pass/fail gates for latency and errors, safety stop rules, and an analysis plan. The spec should be specific enough to run and judge, without inventing arbitrary thresholds the team has not agreed on.

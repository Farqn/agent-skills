---
name: backup-restore-drill-planner
description: >
  Plan RPO- and RTO-aligned backups, integrity checks, and restore drills so recovery is verified
  before a real disaster forces it.
category: database
tags: [backup, restore, RPO, RTO, disaster-recovery, drill, integrity-check, database]
version: 1.0.0
---

# Backup Restore Drill Planner

## Purpose & Scope

This skill guides an AI agent through planning backups and restore verification so the team knows
what can be recovered, how fast, and with what integrity. The agent focuses on recovery objectives,
backup coverage, and drill design rather than pretending recovery is guaranteed.

Scope: backup strategy, recovery point and recovery time objectives, integrity verification, restore
drill design, and gaps that affect real recovery. Out of scope: full disaster-recovery program
design, complete infrastructure failover planning, and vendor-specific operational runbooks unless
the project provides that context.

## When to Use / When NOT to Use

### When to Use

- A system needs backups and the team wants to verify they are usable, not just present.
- The team has RPO and RTO expectations that backups must meet.
- Restore drills have not been run recently or have never been validated.
- There is concern about stale backups, missing data, or untested recovery steps.

### When NOT to Use

- The system does not need backups or the team has no recovery objectives.
- There is no backup mechanism or restore process to plan around.
- The request is only about backup tooling without any recovery goal.
- The agent cannot reason about the data, backup method, or restore process.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The data and systems that need protection.
- The desired or required RPO and RTO, if known.
- The current backup method, schedule, retention, and storage location.
- The restore process, including who performs it and what steps are involved.
- Any known risks, such as partial backups, dependency gaps, or untested restores.

The agent should not assume a backup is good because it exists. If the restore process has not been
tested, the agent should treat that as a major uncertainty.

## Step-by-Step Workflow

1. Identify the data and recovery scope. List what must be protected and what “recovered” means for the system.
2. Define recovery objectives:
   - Clarify the acceptable data loss window, or RPO.
   - Clarify the acceptable downtime or recovery time, or RTO.
   - Tie the objectives to the real business or operational impact.
3. Review backup coverage:
   - Check whether the backup includes all data and state needed for recovery.
   - Look for missing tables, files, configs, or external dependencies.
   - Flag partial coverage that would leave the system unrecoverable.
4. Review backup timing and frequency:
   - Assess whether the backup schedule matches the RPO.
   - Look for gaps between backups that are too large for the data loss tolerance.
   - Flag schedules that are too infrequent for the system’s change rate.
5. Review backup storage and isolation:
   - Check whether backups are stored safely and separately from the primary system.
   - Look for risks that could corrupt or erase both primary and backup together.
   - Flag weak isolation that undermines recovery.
6. Review integrity and completeness checks:
   - Identify whether backups are verified for correctness, not just created.
   - Look for missing checksums, size checks, sample restores, or consistency checks.
   - Flag backups that are assumed good without verification.
7. Design the restore drill:
   - Define the scenario, target system, and success criteria.
   - Choose a restore target that does not endanger production.
   - Decide what “successful recovery” means for the drill.
8. Plan the drill steps:
   - Include backup selection, transfer, restore, validation, and re-sync if needed.
   - Include the manual steps, permissions, and dependencies involved.
   - Note where the drill may differ from a real disaster recovery scenario.
9. Plan validation after restore:
   - Verify data integrity, record counts, relationships, and critical application behavior.
   - Check whether the restored system is actually usable, not just populated.
   - Flag validation steps that are too shallow to confirm recovery.
10. Document gaps and follow-ups:
    - List the weaknesses found in backup coverage, verification, or drill readiness.
    - Recommend the fixes needed before the next real recovery event.
    - Set a cadence for drills and re-verification.

## Output Format

Return a Markdown plan with the following structure:

- **Recovery Objectives**: the RPO, RTO, and recovery scope under review.
- **Backup Coverage Summary**: what is backed up, how often, and where it is stored.
- **Findings Table**: one row per issue using these columns:

| Severity | Area | Issue | Evidence | Recommended Fix |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| Critical | The backup or restore plan would likely fail to recover the system when needed. |
| High | The plan has a material gap in coverage, verification, or drill readiness. |
| Medium | The plan has a weaker gap that reduces confidence in recovery. |
| Low | A hygiene or process improvement with limited direct recovery impact. |

- **Drill Plan**: the scenario, steps, validation checks, and success criteria for the restore drill.
- **Verification Notes**: the integrity and usability checks that should follow a restore.
- **Positive Notes**: existing backup or verification practices already done well, if specific and useful.

## Guardrails & Anti-Patterns

- Do not assume backups are recoverable because they exist.
- Do not define RPO and RTO as generic numbers without tying them to the system’s needs.
- Do not ignore dependencies, configs, or state that are needed for recovery.
- Do not skip integrity checks and assume backup creation equals backup validity.
- Do not design a drill that damages production or gives a false sense of safety.
- Do not hide the difference between “backed up” and “restored successfully.”

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the backup-restore-drill-planner skill for our main application database. We back up daily, but we have not restored in over a year, and we are not sure whether the backups include all needed data. Our rough goal is to lose at most a day of data and recover within a few hours. Here are the backup schedule, retention, and current restore steps.

### Expected Output Summary

A concise plan with recovery objectives, a backup coverage summary, a findings table flagging gaps such as untested restores, possible incomplete coverage, and weak integrity checks, and a drill plan describing the restore scenario, steps, validation checks, and success criteria. The plan should focus on proving the system can actually be recovered, not just confirming that backups exist.

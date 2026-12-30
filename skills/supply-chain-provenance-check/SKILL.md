---
name: supply-chain-provenance-check
description: >
  Verify provenance attestations, checksums, pinned digests, and package or action trust so that
  dependencies, builds, and third-party references can be tied back to a known source.
category: security
tags: [supply-chain, provenance, checksums, pinned-digest, attestations, trust, verification]
version: 1.0.0
---

# Supply Chain Provenance Check

## Purpose & Scope

This skill guides an AI agent through checking whether dependencies, builds, and third-party
references are tied to trustworthy sources and verifiable artifacts. The agent looks for missing
proof, mutable references, and weak trust boundaries.

Scope: package provenance, checksums and digests, signed or attested builds where available,
pinned references, third-party action or plugin trust, and build-to-release traceability. Out of
scope: full organizational security program design, and judging trust for systems the agent
cannot inspect.

## When to Use / When NOT to Use

### When to Use

- A project depends on packages, actions, or artifacts and wants stronger provenance guarantees.
- References are pinned by tag, name, or version but not by digest or checksum.
- The team wants to confirm that a build or release can be traced back to a known source.
- There is concern about tampered, swapped, or misleading third-party artifacts.

### When NOT to Use

- The project has no external dependencies, builds, or third-party references to review.
- The artifacts or sources are not inspectable by the agent.
- The task is only about internal naming or folder structure with no provenance angle.
- The team is not trying to verify trust or traceability for the artifacts in question.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The dependency or artifact references under review, including version, tag, digest, or checksum where present.
- The source registry, repository, or publisher for each reference.
- Any provenance, signing, or attestation material available to the project.
- The build and release steps that produce or consume the artifacts.
- Any known trust decisions, exceptions, or manual overrides already in place.

The agent should not assume a reference is trustworthy because it is popular. If provenance is
missing or the reference is mutable, the agent should flag the gap instead of inferring trust.

## Step-by-Step Workflow

1. Inventory the references. List packages, actions, images, or other artifacts the project relies on.
2. Check reference pinning:
   - Identify whether each reference uses a mutable tag, a named version, or a pinned digest or checksum.
   - Look for `latest`, floating versions, or other references that can change without notice.
   - Flag references that should be pinned more tightly for the project’s risk level.
3. Check source identity:
   - Identify the publisher, repository, or registry behind each reference.
   - Look for ambiguous origin, forked copies, or mirrored artifacts with unclear trust.
   - Note where the project depends on a source it has not verified.
4. Check provenance and attestations:
   - Identify whether build provenance, signatures, or attestations are available and used.
   - Look for missing proof where the project would benefit from it.
   - Flag cases where the build chain is unclear or unverifiable.
5. Check checksums and integrity verification:
   - Identify whether downloads or installs verify integrity before use.
   - Look for references that are fetched without checksums, hashes, or equivalent checks.
   - Note where tampering or substitution could go undetected.
6. Check build-to-release linkage:
   - Trace whether the artifact used in the project matches the build or release it claims to come from.
   - Look for mismatches between source, build, and delivered artifact.
   - Flag gaps where the link between commit, build, and release is weak.
7. Check third-party action and plugin trust:
   - Identify external actions, plugins, or scripts that run with significant trust.
   - Look for unpinned or mutable references in places that execute code.
   - Note where the project grants too much trust to an external tool.
8. Check lifecycle and update behavior:
   - Identify how updates are fetched and whether they preserve verification.
   - Look for upgrade paths that silently weaken pinning or provenance.
   - Flag processes that make verification harder over time.
9. Check exceptions and overrides:
   - Identify any manual trust decisions, allowlisted sources, or bypassed checks.
   - Look for exceptions that are too broad or poorly documented.
   - Note where an exception should be narrowed or removed.
10. Summarize the most important provenance gaps first, then list the weaker but still useful improvements.

## Output Format

Return a Markdown report with the following structure:

- **Reference Summary**: a short description of the artifacts and sources under review.
- **Findings Table**: one row per issue using these columns:

| Severity | Reference | Issue | Evidence | Suggested Fix |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| Critical | The project relies on an unverified, mutable, or untrustworthy reference in a way that could enable substitution or tampering. |
| High | The project has a meaningful provenance or verification gap for a material dependency or build. |
| Medium | The project has a weaker pinning, checksum, or traceability issue worth fixing. |
| Low | A hygiene or process improvement with limited direct provenance risk. |

- **Provenance Recommendations**: for each High and Critical item, describe the concrete improvement, such as pinning a digest, adding a checksum check, verifying an attestation, or narrowing a trust exception.
- **Source and Build Notes**: call out references where origin or build linkage is unclear.
- **Positive Notes**: mention existing verification or pinning that is already done well, if specific and useful.

## Guardrails & Anti-Patterns

- Do not assume a reference is safe because it comes from a well-known source.
- Do not treat mutable tags as equivalent to pinned digests or checksums.
- Do not invent provenance or signing claims the project does not actually have.
- Do not ignore build and release linkage when reviewing artifacts.
- Do not recommend trusting an unverified source for convenience.
- Do not hide uncertainty about whether provenance evidence exists.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please run the supply-chain-provenance-check skill on our dependency and build references. Some packages are pinned by version, some actions are referenced by tag, and a few artifacts are fetched without checksums. We also want to know whether our build artifacts can be tied back to source. Here are the dependency file, the action references, and the build/release notes.

### Expected Output Summary

A concise report starting with a reference summary, then a findings table sorted by severity. The top items should be concrete: for example, an action or package referenced by a mutable tag instead of a pinned digest, an artifact without an integrity check, and a build chain where source-to-release linkage is unclear. Each High or Critical item should include a concrete improvement, and the source and build notes should identify the references that need stronger proof.

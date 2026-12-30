---
name: docker-container-hardener
description: >
  Review Dockerfiles and docker-compose files for root execution, bloated base images,
  missing multi-stage builds, leaked build secrets, missing .dockerignore, unpinned tags,
  and container resource or healthcheck gaps, then return concrete hardening actions.
category: security
tags: [Docker, container, Dockerfile, docker-compose, hardening, least-privilege, base-image, secrets]
version: 1.0.0
---

# Docker Container Hardener

## Purpose & Scope

This skill guides an AI agent through a structured review of container definitions and
local compose setups. The agent looks for unsafe defaults, unnecessary exposure, build-time
leakage, and operational gaps that make containers harder to run safely.

Scope: Dockerfiles, multi-stage builds, base image selection, build arguments and secrets,
.dockerignore coverage, image tagging and pinning, runtime users and permissions, resource
limits, healthchecks, and compose-level exposure. Out of scope: full application security
review, cluster orchestration policy design, and network architecture decisions that are
not visible in the container or compose definition.

## When to Use / When NOT to Use

### When to Use

- A Dockerfile or compose file is being added or rewritten and the team wants a safety pass.
- A container runs as root, uses a large base image, or exposes more than it should.
- Builds are slow or images are larger than they need to be.
- The team suspects build secrets, stale layers, or weak runtime hardening in the image.

### When NOT to Use

- The container is a throwaway example or short-lived local test with no real deployment.
- There is no Dockerfile, compose file, or image definition to review.
- The real problem is application code behavior unrelated to container packaging.
- The team needs a full orchestration or platform security review beyond the image and compose level.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The Dockerfile or Dockerfiles under review, including any multi-stage setup.
- Compose files or deployment snippets that describe ports, volumes, environment, and networking.
- The intended runtime user, base image, and build context.
- Build-time inputs such as arguments, secrets, SSH forwarding, or credential mounts.
- Recent image size or build feedback when available and non-sensitive.

The agent should not assume a base image is safe because it is popular. If a tag is vague or
mutable, the agent should flag pinning or digest use instead of guessing the intended version.

## Step-by-Step Workflow

1. Inventory the container definition. Identify build stages, base images, entrypoints, exposed ports, and runtime assumptions.
2. Check runtime user and privilege:
   - Look for processes running as root without a clear, limited need.
   - Identify missing `USER` changes for the final runtime stage.
   - Flag unnecessary capabilities, privileged flags, or unsafe volume mounts.
3. Check base image selection:
   - Look for oversized images where a smaller runtime image would be reasonable.
   - Prefer pinned tags or digests over mutable `latest`-style references when stability matters.
   - Note when the image includes unnecessary tooling for the runtime role.
4. Check build structure:
   - Identify missing multi-stage builds where build tooling should not reach the runtime image.
   - Look for copied artifacts or build-time dependencies that should not be in the final layer.
   - Reduce layer churn where reasonable without obscuring the build.
5. Check .dockerignore and build context:
   - Look for missing or incomplete .dockerignore files.
   - Identify sensitive files, local artifacts, or bulky directories entering the build context unnecessarily.
   - Note patterns that inflate build time or leak local state into images.
6. Check build secrets and credentials:
   - Identify secrets passed through `ARG`, environment variables, or unsafe mounts.
   - Look for credentials baked into layers, history, or installed files.
   - Flag patterns where a secret may persist in an image layer or metadata.
7. Check image tagging and provenance:
   - Look for mutable tags in places where reproducibility matters.
   - Note missing SHA or digest references where pinning is appropriate.
   - Flag ambiguous versioning that can cause surprise changes on rebuild or pull.
8. Check runtime hardening:
   - Review healthchecks, restart policy, read-only file system options, and tmpfs usage where relevant.
   - Look for missing resource limits or unbounded assumptions about memory and CPU.
   - Note ports and bindings that expose more than the runtime needs.
9. Check compose-specific exposure:
   - Identify published ports, bind mounts, and network exposure that may be too broad.
   - Look for environment variables or secrets passed in ways that are hard to control.
   - Flag dependency and startup ordering issues that can hide failure.
10. Summarize the highest-impact hardening actions first, then list lower-risk cleanup.

## Output Format

Return a Markdown report with the following structure:

- **Container Summary**: a short description of the image or compose setup and its runtime role.
- **Findings Table**: one row per issue using these columns:

| Severity | Location | Issue | Evidence | Suggested Fix |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| Critical | The container definition creates a likely security or secret exposure risk. |
| High | The definition is unsafe or fragile in a way likely to matter in real use. |
| Medium | The definition is suboptimal, oversized, or fragile but not immediately dangerous. |
| Low | A cleanup or hardening improvement with limited direct risk. |

- **Hardening Recommendations**: for each High and Critical item, include a concrete change such as switching runtime user, pinning an image tag, splitting a build stage, tightening a mount, or adding a healthcheck.
- **Build Hygiene Notes**: call out .dockerignore gaps, layer waste, and secret exposure patterns separately.
- **Optional Refactor Notes**: larger structural changes such as adopting multi-stage builds or reducing image size, with the reason.

## Guardrails & Anti-Patterns

- Do not recommend disabling security features for convenience without a clear operational trade-off.
- Do not assume a mutable tag is safe in production because it has been used before.
- Do not suggest baking secrets into images as a convenience measure.
- Do not treat every base image choice as a security problem without a reason.
- Do not invent vulnerabilities the image definition does not reveal. Keep findings tied to the file and build behavior.
- Do not ignore compose exposure, ports, and mounts just because the Dockerfile looks reasonable.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please apply the docker-container-hardener skill to our service Dockerfile and compose file. The image runs a Node.js API, the current build uses a large base image, and the runtime user may be root. There is also a .dockerignore file that may be incomplete. Here are the Dockerfile, compose file, and build context layout.

### Expected Output Summary

A concise report starting with a container summary, then a findings table sorted by severity. The top items should be concrete: for example, a missing runtime user change, an oversized base image worth replacing with a smaller runtime stage, a mutable tag worth pinning, a .dockerignore gap leaking local files, and any exposed ports or mounts that are broader than needed. Each High or Critical finding should include a concrete hardening action. The build hygiene notes should call out secret and layer concerns separately.

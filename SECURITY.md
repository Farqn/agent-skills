# Security Policy

## Supported Versions

This repository publishes AI Agent Skills in SKILL.md format. Security support applies to the
repository metadata, validation tooling, and contribution process. The published skill files are
documentation and guidance; they are not executable security controls by themselves.

| Version | Supported |
| --- | --- |
| Current release on `main` | Yes |
| Older released tags | Yes, for a reasonable grace period after a new release is published |
| Skill files copied outside this repository | No direct support; use the latest published version where possible |

If you are unsure which version you are using, check the tag or the `version` field in the skill
frontmatter.

## Reporting a Vulnerability

If you find a security issue in this repository, please report it privately. Do not open a public
issue for a vulnerability that could affect users before it is fixed.

**Preferred way to report:**

- Open a private security advisory on the repository if GitHub supports it for `Farqn/agent-skills`.
- If that is not available, contact the maintainer through a private channel and include
  `Farqn/agent-skills` in the subject line.

**What to include:**

- The description of the issue
- The affected file, path, or workflow, if known
- Steps to reproduce the issue
- The potential impact
- Any suggestion for mitigation, if you have one

**What to avoid:**

- Do not include secrets, tokens, or private data in the report
- Do not publish the vulnerability before it has been acknowledged
- Do not test against systems you do not have permission to test

## What We Cover

Security reports related to this repository may include:

- Leaked credentials, tokens, or sensitive examples in published files
- Vulnerabilities in the validation script or repository automation
- Misleading or unsafe guidance in a published skill that could cause harm if followed literally
- Issue, PR, or workflow abuse that affects the repository itself

## What We Do Not Cover

This policy does not cover:

- Vulnerabilities in third-party tools, agents, frameworks, or services that read these skills
- Issues in your own code, infrastructure, or deployment that merely use these skills
- General security advice without a clear connection to this repository

If your report is about a dependency or external service, we may still help by pointing you to
the right place, but the fix may belong elsewhere.

## Response Expectations

When you report a vulnerability responsibly:

1. We will acknowledge receipt as soon as practical.
2. We will confirm whether the report is accepted for handling under this policy.
3. We will work on remediation and keep you informed of meaningful progress.
4. We will coordinate disclosure so users are not exposed unnecessarily.

We aim to be practical and respectful. Complex reports may need discussion before a fix is
available. Reports that are clear, reproducible, and specific are easiest to act on.

## Public Disclosure

Do not disclose a security issue publicly until it has been resolved or until the maintainer says
public discussion is appropriate. If you are unsure, ask first.

## Copyright and Attribution

This repository is maintained by Farqn and is released under the MIT License. Security reports
and fixes contributed to the project become part of that work and are handled under the same
license terms unless otherwise agreed in writing.

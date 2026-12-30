# Support

## Where to Get Help

This repository publishes reusable AI Agent Skills in SKILL.md format. If you need help using,
reviewing, or contributing a skill, start here.

**Best first step:**

- Read the skill you want to use. Each skill is a single `SKILL.md` file with a clear
  Purpose & Scope, When to Use / When NOT to Use, Inputs & Prerequisites, and Example Prompt.
- If the skill is not doing what you expect, compare your prompt and inputs against the example
  in the skill before asking for help.

## Ask a Question or Propose a Skill

For questions, proposals, and bug reports, use the repository issue tracker.

**Use an issue when:**

- You want to propose a new skill
- You found a bug, ambiguity, or bad trigger in an existing skill
- You want to ask a question that may help other contributors too
- You want to suggest an improvement to a skill, template, or repository file

**Before opening an issue:**

- Search existing issues first
- Use the correct issue template: `new-skill-proposal` or `bug-report`
- Include the skill path, for example `skills/security-audit/SKILL.md`
- Include the prompt, context, or output that shows the problem
- Keep secrets, tokens, and private data out of the issue

## Issue Templates

- `new-skill-proposal` - for proposing a new AI Agent Skill
- `bug-report` - for reporting a broken, ambiguous, or incorrectly triggering skill

If neither template fits exactly, open an issue anyway and describe the situation clearly.

## What We Can Help With

We can help with:

- Understanding what a skill is meant to do
- Clarifying trigger criteria and guardrails
- Reviewing whether a skill is too broad, too narrow, or redundant with another skill
- Improving a skill’s inputs, workflow, output format, or example prompt
- Validating a skill locally with `npm run validate`

## What We Cannot Help With

We cannot help with:

- Running your code, agent, or deployment for you
- Debugging private infrastructure or environments we cannot access
- Writing custom integrations for your internal systems
- Providing guaranteed support SLAs

If your problem is about your own agent, platform, or repository, you will usually get better
results by isolating the issue and sharing only the relevant skill and a minimal reproducible
example.

## Contributing

If you want to add a new skill or improve an existing one, see [CONTRIBUTING.md](CONTRIBUTING.md).
The short version is:

1. Copy the template: `cp templates/SKILL.template.md skills/<your-skill-name>/SKILL.md`
2. Write the skill using the required frontmatter and eight sections
3. Run the validator: `npm run validate`
4. Update the README catalog if the skill is new
5. Open a pull request

## Alternative Contact

If GitHub issues are not usable for some reason, contact the maintainer through the repository’s
usual public channels and include `Farqn/agent-skills` so the message is easy to route.

When in doubt, open an issue. It is the most discoverable way to get help and keep the
conversation useful for other contributors.

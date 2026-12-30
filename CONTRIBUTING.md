# Contributing to Farqn/agent-skills

Thank you for your interest in contributing skills to this repository. This guide walks you through adding a new skill that passes automated validation and earns a merge.

## 1. Copy the template

Start from the annotated blank template:

```bash
cp templates/SKILL.template.md skills/<your-skill-name>/SKILL.md
```

Replace `<your-skill-name>` with a kebab-case folder name, for example `log-analysis`. Create the folder first if it does not exist:

```bash
mkdir -p skills/<your-skill-name>
```

## 2. Write a high-signal skill

Open the copied `SKILL.md` and fill every section. Follow these rules:

- Keep the YAML frontmatter at the top. Set `name` to the exact folder name, `category` to one of `security | engineering | review | testing | debugging | documentation | performance | database | workflow`, `tags` as a YAML list, and `version` as a semver string.
- Write a `description` between 60 and 350 characters. Make it action-oriented: say what the skill does and when an agent should trigger it. Avoid marketing fluff.
- Keep the seven required `##` headings in this exact order: Purpose & Scope, When to Use / When NOT to Use, Inputs & Prerequisites, Step-by-Step Workflow, Output Format, Guardrails & Anti-Patterns, and Example Prompt & Expected Output Summary.
- Write deterministic, numbered steps in the workflow. Avoid vague advice like "check carefully" or "review thoroughly".
- Add concrete guardrails. State what the agent must NOT do.
- Include one realistic copy-paste prompt and a short preview of good output.

Do not include secrets, copyrighted content you do not own, or placeholder text such as TODO, TBD, or lorem ipsum.

## 3. Validate locally

Run the validation script before you commit:

```bash
npm run validate
```

This scans every `skills/*/SKILL.md` and checks folder naming, frontmatter keys, description length, heading order, and placeholder text. Fix every failure it reports. The script exits with code 1 if any skill fails, so CI will reject the PR otherwise.

## 4. Update the README catalog

Add your skill to the Skills Catalog table in `README.md`. Use this row format:

```markdown
| Category | Skill | Purpose | Path |
| --- | --- | --- | --- |
| your-category | your-skill-name | One-line purpose | [./skills/your-skill-name/SKILL.md](./skills/your-skill-name/SKILL.md) |
```

Keep the table sorted by category, then by skill name, so the catalog stays easy to scan.

## 5. Open a pull request

Push your branch and open a PR against `main`. The PR template asks you to confirm that `npm run validate` passes, that frontmatter is accurate, and that examples are realistic. CI runs the same validator on every push and pull request, so a green check marks the PR as ready for review.

## Need a starting point?

Read `templates/SKILL.template.md` for an annotated example that mirrors the required structure line by line. Skim an existing skill such as `skills/security-audit/SKILL.md` to see the depth and tone we aim for.

Thanks for your pull request. Before we review it, please confirm the following:

- [ ] `npm run validate` passes locally with zero errors.
- [ ] Every new or changed `SKILL.md` has accurate frontmatter: `name` matches the folder name, `description` is between 60 and 350 characters, `category` is valid, `tags` is a list, and `version` is set.
- [ ] All eight required `##` headings are present and in order: Purpose & Scope, When to Use / When NOT to Use, Inputs & Prerequisites, Step-by-Step Workflow, Output Format, Guardrails & Anti-Patterns, and Example Prompt & Expected Output Summary.
- [ ] The skill contains no TODO, TBD, or lorem ipsum placeholders.
- [ ] The skill contains no secrets, API keys, or copyrighted content you do not have permission to publish.
- [ ] The example prompt is realistic and the expected output summary is concrete, not vague.
- [ ] The README Skills Catalog has been updated if the skill is new.

CI runs the same validator on every push and pull request. A green check is required before merge.

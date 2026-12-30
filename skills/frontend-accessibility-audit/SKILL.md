---
name: frontend-accessibility-audit
description: >
  Audit HTML, JSX, and UI components against WCAG basics: semantic landmarks, keyboard
  navigation, focus management, ARIA misuse, color contrast, form labels and errors, alt
  text, and screen-reader announcements, then return prioritized fixes.
category: engineering
tags: [accessibility, WCAG, a11y, HTML, JSX, ARIA, keyboard, focus, contrast, forms]
version: 1.0.0
---

# Frontend Accessibility Audit

## Purpose & Scope

This skill guides an AI agent through a structured accessibility review of user interface
markup and components. The agent checks whether the interface is usable by keyboard and screen
reader users, whether semantics are correct, and whether common accessibility gaps are present.

Scope: HTML, JSX, templates, component structures, focus behavior, keyboard interaction,
ARIA usage, labels, errors, images, color and contrast cues, and live region announcements.
Out of scope: full UX design critique, legal compliance certification, and automated audit
tooling configuration unless the agent has enough context to reason about the interface itself.

## When to Use / When NOT to Use

### When to Use

- A new page, component, or flow is being built or reviewed before release.
- Users or testers report keyboard, screen reader, or focus issues.
- The team wants a practical accessibility pass on forms, navigation, or dynamic UI.
- A component uses ARIA or custom interaction patterns and those patterns need verification.

### When NOT to Use

- The interface is only a visual mock or a non-interactive prototype with no reachable behavior.
- There is no markup, component code, or reachable interaction to review.
- The request is only about branding or visual style with no accessibility angle.
- The agent cannot reason about interaction behavior because the relevant code or context is missing.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The page or component markup, including HTML or JSX and any reused component primitives.
- Interactive behaviors: menus, dialogs, tabs, modals, dropdowns, and custom controls.
- Form structure, validation, error rendering, and submission flow.
- Dynamic behavior such as client-side routing, focus changes, and content updates.
- Any accessibility annotations, design notes, or known issues already discussed by the team.

The agent should not assume a screen reader will read markup the way the browser renders it.
If behavior depends on focus order or dynamic updates, the agent should reason about the likely
result and flag the uncertainty.

## Step-by-Step Workflow

1. Inventory the interface. Identify landmarks, regions, navigation, forms, dialogs, and dynamic areas.
2. Check semantic structure:
   - Look for meaningful landmarks and region structure where appropriate.
   - Identify headings used in a logical order and sections that carry real grouping meaning.
   - Flag generic containers used in place of more meaningful elements when it matters.
3. Check keyboard navigation:
   - Verify interactive elements are reachable and operable by keyboard alone.
   - Look for missing or broken focus handling in custom components.
   - Note traps, unreachable controls, or keyboard shortcuts that conflict with normal use.
4. Check focus management:
   - Review focus movement during open, close, route change, and content update.
   - Identify focus loss, jumping focus, or focus placed on the wrong element.
   - Flag cases where focus is not announced or guided after a state change.
5. Check ARIA usage:
   - Look for missing or incorrect roles, states, and properties on custom controls.
   - Identify ARIA used to paper over missing semantics rather than to complement them.
   - Flag unnecessary ARIA that adds noise or contradicts the underlying markup.
6. Check images and non-text content:
   - Review alt text decisions for meaningful and decorative images.
   - Identify missing text alternatives where the image carries information.
   - Note cases where icon-only controls lack accessible names.
7. Check forms and errors:
   - Verify labels, field associations, and accessible error messaging.
   - Look for instructions that assume visual cues only.
   - Flag validation errors that are not communicated clearly to assistive technology.
8. Check color and contrast cues:
   - Identify information conveyed by color alone without a secondary cue.
   - Review contrast-sensitive elements such as text, icons, and active states where visible.
   - Note reliance on subtle visual differences that may fail for many users.
9. Check dynamic announcements:
   - Review live regions and status changes where content updates matter.
   - Identify important changes that are not announced or are announced inconsistently.
   - Flag client-rendered changes that may leave assistive technology out of sync.
10. Summarize issues by severity and component, with the easiest high-impact fixes first.

## Output Format

Return a Markdown report with the following structure:

- **Interface Summary**: a short description of the page or component set under review.
- **Findings Table**: one row per issue using these columns:

| Severity | Component/Region | Issue | Evidence | Suggested Fix |

- **Severity Ratings**:

| Rating | Meaning |
| --- | --- |
| Critical | A control is unusable by keyboard or screen readers in a common path. |
| High | A meaningful accessibility gap affects real interaction or comprehension. |
| Medium | A gap reduces usability or clarity but does not fully block a task. |
| Low | A best-practice improvement or minor polish with limited direct impact. |

- **Component Notes**: for each High and Critical issue, describe the fix in concrete terms, such as adding a label, restoring focus, correcting a role, or improving an announcement.
- **Positive Notes**: call out accessible patterns already in place, if they are specific and useful.
- **Verification Notes**: any areas where the agent could not fully judge behavior and would need testing with assistive technology or a real keyboard flow.

## Guardrails & Anti-Patterns

- Do not claim a page is fully accessible based on markup alone. State what can be judged from code and what needs interaction testing.
- Do not invent WCAG success criteria numbers unless the agent can tie them to the issue carefully. Prefer plain-language impact when unsure.
- Do not recommend ARIA as a first resort when a native semantic element would be clearer.
- Do not reduce accessibility to color contrast alone. Keep structure, focus, labels, and announcements in view.
- Do not assume decorative images should always be silent, or meaningful images should always have long descriptions, without context.
- Do not write generic advice like "make it accessible" without a concrete change.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please run the frontend-accessibility-audit skill on our checkout form and confirmation panel. The form has custom input styling, client-side validation, and a modal that appears after submission. The team has heard that keyboard users sometimes lose focus. Here are the relevant JSX components and the form layout.

### Expected Output Summary

A concise report starting with an interface summary, then a findings table sorted by severity. The top items should be concrete: for example, a submit button missing an accessible name, a modal that does not return focus on close, a validation error not announced to assistive technology, and a control relying on color alone. Each High or Critical finding should include a concrete fix tied to the component. The verification notes should say where keyboard or screen-reader testing would still be needed.

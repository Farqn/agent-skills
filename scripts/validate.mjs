#!/usr/bin/env node
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, basename, extname } from "node:path";
import { fileURLToPath } from "node:url";

const REPO_ROOT = join(fileURLToPath(import.meta.url), "..");
const SKILLS_DIR = join(REPO_ROOT, "..", "skills");

const REQUIRED_FRONTMATTER_KEYS = ["name", "description", "category", "tags", "version"];

const REQUIRED_HEADINGS = [
  "## Purpose & Scope",
  "## When to Use / When NOT to Use",
  "## Inputs & Prerequisites",
  "## Step-by-Step Workflow",
  "## Output Format",
  "## Guardrails & Anti-Patterns",
  "## Example Prompt & Expected Output Summary",
];

const VALID_CATEGORIES = new Set([
  "security",
  "engineering",
  "review",
  "testing",
  "debugging",
  "documentation",
  "performance",
  "database",
  "workflow",
]);

const KEBAB_CASE_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export function parseFrontmatter(text) {
  if (!text.startsWith("---\n") && !text.startsWith("---")) {
    return null;
  }
  let endIndex = text.indexOf("---\n", 3);
  if (endIndex === -1) {
    endIndex = text.indexOf("---\r\n", 3);
  }
  if (endIndex === -1) {
    return null;
  }
  const block = text.slice(3, endIndex);
  const result = {};
  const lines = block.split(/\r?\n/);
  let currentKey = null;
  let currentValue = null;
  let folded = false;

  function save() {
    if (currentKey !== null) {
      result[currentKey] = currentValue;
    }
  }

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const trimmed = raw.trim();

    if (trimmed === "" || trimmed.startsWith("#")) {
      if (folded) continue;
      continue;
    }
    if (trimmed.startsWith("---")) continue;

    if (folded) {
      if (trimmed === "") {
        save();
        currentKey = null;
        currentValue = null;
        folded = false;
        continue;
      }
      if (!raw.startsWith(" ") && !raw.startsWith("\t")) {
        const nextIdx = raw.indexOf(":");
        if (nextIdx !== -1 && raw.slice(0, nextIdx).trim().length > 0) {
          save();
          currentKey = raw.slice(0, nextIdx).trim();
          currentValue = raw.slice(nextIdx + 1).trim();
          folded = false;
          continue;
        }
      }
      if (currentValue) currentValue += " ";
      currentValue += trimmed;
      continue;
    }

    const idx = raw.indexOf(":");
    if (idx === -1) continue;
    const key = raw.slice(0, idx).trim();
    const rest = raw.slice(idx + 1).trim();

    if (rest.startsWith("[") && rest.endsWith("]")) {
      save();
      result[key] = rest.slice(1, -1).split(",").map((v) => v.trim()).filter(Boolean);
    } else if (rest === ">" || rest.startsWith("> ")) {
      save();
      currentKey = key;
      currentValue = rest.startsWith("> ") ? rest.slice(2).trim() : "";
      folded = true;
    } else {
      save();
      result[key] = rest;
    }
  }

  save();
  return result;
}

function getHeadingsInOrder(text) {
  const seen = [];
  const lines = text.split(/\r?\n/);
  for (const line of lines) {
    const heading = REQUIRED_HEADINGS.find((h) => line === h);
    if (heading) {
      seen.push(heading);
    }
  }
  const missing = REQUIRED_HEADINGS.filter((h) => !seen.includes(h));
  if (missing.length > 0) {
    return { seen, missing };
  }
  return { seen, missing: [] };
}

function validateSkill(skillDir) {
  const folderName = basename(skillDir);
  const errors = [];
  const skillPath = join(skillDir, "SKILL.md");

  if (!statSync(skillDir).isDirectory()) {
    errors.push(`SKIP: ${skillDir} is not a directory`);
    return { folderName, errors, passed: true };
  }

  let text;
  try {
    text = readFileSync(skillPath, "utf8");
  } catch {
    errors.push(`FAIL: SKILL.md not found at ${skillPath}`);
    return { folderName, errors, passed: false };
  }

  if (!KEBAB_CASE_RE.test(folderName)) {
    errors.push(`FAIL: folder name "${folderName}" is not valid kebab-case`);
  }

  if (!text.startsWith("---\n") && !text.startsWith("---\r\n")) {
    errors.push("FAIL: SKILL.md does not start with YAML frontmatter delimited by ---");
  }

  const frontmatter = parseFrontmatter(text);
  if (!frontmatter) {
    errors.push("FAIL: could not parse YAML frontmatter block");
  } else {
    for (const key of REQUIRED_FRONTMATTER_KEYS) {
      if (!(key in frontmatter)) {
        errors.push(`FAIL: missing required frontmatter key "${key}"`);
      }
    }

    if ("name" in frontmatter && frontmatter.name !== folderName) {
      errors.push(`FAIL: frontmatter "name" is "${frontmatter.name}" but folder is "${folderName}"`);
    }

    if ("description" in frontmatter) {
      const desc = frontmatter.description;
      if (typeof desc === "string") {
        if (desc.length < 60) {
          errors.push(`FAIL: description is too short (${desc.length} chars, minimum 60)`);
        } else if (desc.length > 350) {
          errors.push(`FAIL: description is too long (${desc.length} chars, maximum 350)`);
        }
      } else {
        errors.push("FAIL: description is not a string");
      }
    }

    if ("category" in frontmatter) {
      const category = typeof frontmatter.category === "string" ? frontmatter.category : "";
      if (!VALID_CATEGORIES.has(category)) {
        errors.push(`FAIL: category "${category}" is not valid`);
      }
    }

    if ("tags" in frontmatter) {
      if (!Array.isArray(frontmatter.tags)) {
        errors.push('FAIL: frontmatter "tags" is not a list');
      }
    } else {
      errors.push('FAIL: missing required frontmatter key "tags"');
    }

    if ("version" in frontmatter) {
      const version = typeof frontmatter.version === "string" ? frontmatter.version : "";
      if (!/^\d+\.\d+\.\d+/.test(version)) {
        errors.push(`FAIL: frontmatter "version" is not semver: "${version}"`);
      }
    } else {
      errors.push('FAIL: missing required frontmatter key "version"');
    }
  }

  const headingCheck = getHeadingsInOrder(text);
  if (headingCheck.missing.length > 0) {
    for (const h of headingCheck.missing) {
      errors.push(`FAIL: missing required heading "${h}"`);
    }
  }
  const ordered = REQUIRED_HEADINGS.filter((h) => headingCheck.seen.includes(h));
  if (ordered.join("\n") !== REQUIRED_HEADINGS.join("\n")) {
    const badIndex = headingCheck.seen.findIndex((h, i) => h !== REQUIRED_HEADINGS[i]);
    if (badIndex >= 0) {
      errors.push(`FAIL: heading order is wrong; expected "${REQUIRED_HEADINGS[badIndex]}" at position ${badIndex + 1}`);
    }
  }

  const placeholderPattern = /\b(TODO|TBD|lorem ipsum)\b/i;
  if (placeholderPattern.test(text)) {
    errors.push("FAIL: file contains TODO, TBD, or lorem ipsum placeholders");
  }

  const passed = errors.length === 0;
  const status = passed ? "PASS" : "FAIL";
  return { folderName, errors, passed, status };
}

function main() {
  if (!statSync(SKILLS_DIR).isDirectory()) {
    console.error(`ERROR: ${SKILLS_DIR} not found. Run this script from the repository root.`);
    process.exit(1);
  }

  const entries = readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => join(SKILLS_DIR, e.name));

  if (entries.length === 0) {
    console.log("No skills found under skills/.");
    process.exit(0);
  }

  const results = entries.map(validateSkill);
  const failed = results.filter((r) => !r.passed);

  for (const r of results) {
    console.log(`[${r.status}] ${r.folderName}`);
    for (const err of r.errors) {
      console.log(`  - ${err}`);
    }
  }

  console.log("");
  console.log(`Summary: ${results.filter((r) => r.passed).length}/${results.length} skills passed validation.`);

  if (failed.length > 0) {
    console.log(`Failed: ${failed.map((r) => r.folderName).join(", ")}`);
    process.exit(1);
  }

  process.exit(0);
}

function runMain() {
  main();
}

if (process.argv[1] && import.meta.filename === process.argv[1]) {
  runMain();
}

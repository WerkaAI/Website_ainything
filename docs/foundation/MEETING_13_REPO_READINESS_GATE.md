# Meeting 13 — Repo Readiness Gate Before Page Invention

**Date:** 2026-03-08
**Type:** Ainything Core Team Working Session
**Team:** Ainything Core Team (5+1)
**Driver:** Vera (Strategic Narrative Lead)
**Status:** SCHEDULED

---

## Meeting Objective

Decide whether the **repository file layer** is ready enough for the team to begin inventing the Ainything website.

This meeting explicitly reviews **repo files, documentation, content files, assets, and project metadata**.
It does **not** review implementation quality inside `src/**`.

The decision is not "is the site ready to ship?"
The decision is:

**Do we have enough trustworthy repository context to start inventing the page without designing on top of fiction, stale placeholders, or missing foundations?**

---

## Participants Present

- Vera — Strategic Narrative Lead
- Ilya — Brand Systems Director
- Noa — Experience Composer
- Tomas — Product Reality Architect
- Mara — Demand And Conversion Strategist
- Hjuston — Unconventional Genius Advisor

---

## Context Snapshot

Since Meeting 12:

- repo cleanup has been executed across runtime branding, docs, and metadata
- legacy foundation clutter has been heavily reduced
- security docs were refreshed and inventory regenerated
- template MDX examples were preserved but flipped to `draft: true`
- several repo indexes were found to be stale after cleanup and need to reflect the current foundation set

Current repository reality:

- the project is clearly named **Ainything** in root metadata
- the repo is technically buildable enough to continue work
- the repo is **not yet a complete source of truth for final brand, design, and page messaging**

This means the team must distinguish between:

1. readiness to invent the page concept
2. readiness to write final page specifications
3. readiness to produce launch-ready marketing content

These are not the same gate.

---

## Scope Of Review

The meeting inspects only the following layers:

- `README.md`
- `docs/**`
- `content/**`
- `public/**`
- root config and metadata files (`package.json`, `site.webmanifest`, env examples)

Out of scope:

- component implementation
- route implementation details
- frontend code quality inside `src/**`
- performance tuning at code level

---

## Repo Audit Snapshot

### What looks ready

- project identity is no longer generic template branding
- central docs location exists under `docs/**`
- cleanup tracker exists in `docs/foundation/MEETING_12_REPO_CLEANUP.md`
- security docs exist and are current enough to support responsible invention
- content templates are marked as drafts, reducing risk of accidental publishing
- foundation folder is now smaller and closer to active source-of-truth docs only

### What is still missing or soft

- no final Ainything brand rules document exists yet
- no design token decision doc exists yet
- no final messaging architecture exists yet
- no homepage information architecture doc exists yet
- no Ainything-specific asset pack exists yet; `public/illustrations/` still contains placeholder-style filenames
- current draft MDX content is still template-oriented and not usable as real brand narrative
- repo documentation must stay aligned with the reduced foundation set to avoid dead references

### Repo-level interpretation

The repository is **good enough for strategic invention** but **not good enough for final page production decisions**.

It can support:

- category definition
- homepage narrative invention
- information architecture decisions
- CTA strategy
- visual direction hypotheses

It cannot yet fully support:

- locked design system decisions
- production-ready copywriting
- final asset specification
- final SEO/content plan

---

## Readiness Question

The team must answer this exact question:

**Is the repository ready to start inventing the Ainything page as a strategic concept and narrative system?**

Decision options:

1. **YES** — repo is ready for invention work now
2. **YES, WITH LIMITS** — repo is ready for concept invention, but not for final production decisions
3. **NO** — too many source-of-truth gaps remain

Working hypothesis before discussion:

**YES, WITH LIMITS**

---

## What Each Person Must Test

### Vera
- Is there enough clarity in the repo to define what Ainything is and what the homepage must make clear first?

### Ilya
- Is there enough structure to begin inventing a brand system, even if the final visual rules are not decided yet?

### Noa
- Is there enough narrative and structural stability to design an opening experience and page rhythm?

### Tomas
- Are the current docs and files clean enough that concept work will not drift away from build reality?

### Mara
- Is there enough material to define the buyer journey, proof logic, and CTA architecture without inventing unsupported claims?

### Hjuston
- Where is the team likely to confuse "clean repo" with "clear product truth"?

---

## Pre-Read

Required:

- `README.md`
- `docs/README.md`
- `docs/foundation/AINYTHING_CORE_TEAM.md`
- `docs/foundation/LLM_MEETING_RULES.md`
- `docs/foundation/MEETING_12_REPO_CLEANUP.md`
- `docs/security/threat-model.md`
- `content/blog/2026-02-21-template-start.mdx`
- `content/tutorials/2026-02-21-template-first-tutorial.mdx`
- `public/site.webmanifest`

Optional but useful:

- `docs/adr/ADR-0007-historical-docs-legacy-references-policy.md`
- `docs/adr/ADR-0009-project-spawning-strategy.md`
- `docs/foundation/RELEASE_PLAYBOOK.md`
- `docs/foundation/TEMPLATE_CLIENT_KICKOFF.md`

---

## Expected Output Artifact

The meeting must end with:

- a repo readiness verdict
- the exact limits of what can be invented now
- a short list of missing source-of-truth docs that must be created next
- a handoff artifact for the next working session that actually invents the page

---

## Success Standard

This meeting is successful if it prevents one of two mistakes:

1. starting page invention too early on top of placeholder truth
2. delaying page invention even though the repo is already strong enough for strategic work

The goal is not caution for its own sake.
The goal is to start at the right abstraction layer.

---

## Likely Next Artifacts After This Meeting

If the verdict is `YES, WITH LIMITS`, the immediate next artifacts should be:

1. Ainything definition and category thesis
2. homepage information architecture draft
3. tone and messaging rules
4. visual direction brief
5. missing repo source-of-truth docs for assets, design tokens, and offer structure

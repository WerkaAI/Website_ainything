# Meeting 12 — Repo Cleanup & Ainything Brand Activation

**Date:** 2026-03-08
**Type:** Working Session — Cleanup Sprint Planning
**Team:** Dream Team (5+1)
**Driver:** David (Creative Frontend Architect)
**Status:** EXECUTED — Phases 1, 2, 4 (partial), 6 complete + Documentation cleanup done (2026-03-08). Phases 3, 4 (full), 5, 7 pending.

---

## Context

The `WebsiteTemplate` (CoreStarter) completed its 5-phase productization roadmap and a full white-label audit (Step 10B, per ADR-0006 and ADR-0007). Runtime code in `src/**` was cleared of legacy brand references. Documentation history was preserved per ADR-0007.

Now we are spawning the **Ainything** project (per ADR-0009). The repo must transition from a neutral template to a project-specific codebase with Ainything branding, real configuration, and production-ready content scaffolding.

This document defines the cleanup scope, assigns ownership, and establishes acceptance criteria.

---

## Audit Summary

A full grep + manual audit of the repo produced the following findings:

| Category | Count | Priority |
|---|---|---|
| `example.com` placeholder domains | 17 | **CRITICAL** |
| `WebsiteTemplate` generic branding | 20+ | **CRITICAL** |
| Legacy brand comments (AutoŻaba/frog) | 4 | HIGH |
| Placeholder images & assets | 6 | HIGH |
| Generic page copy (cennik, funkcje, kontakt, rezerwacja) | Multiple | HIGH |
| Placeholder legal text (privacy, cookies) | Multiple | HIGH |
| TODO stubs in webhook route | 5 | MEDIUM |
| Visual mockup placeholders in /funkcje | 3 | MEDIUM |
| Generic form placeholders | 5 | LOW |

**Total: ~80+ items across ~25 files**

---

## Cleanup Phases

### Phase 1 — Identity Swap (CRITICAL) ✔️ DONE
**Owner:** David (Architect) + Elena (Art Director)
**Completed:** 2026-03-08
**Scope:** Replace every `WebsiteTemplate` / `Website Template` occurrence and every `example.com` fallback with Ainything values.

#### 1.1 Brand name replacement
All files referencing `WebsiteTemplate` or `Website Template`:

| File | What to change |
|---|---|
| `src/app/layout.tsx` | `<title>`, `template`, `keywords`, `creator`, `siteName`, OG, Twitter |
| `src/app/page.tsx` | Page title, OG title, Twitter title |
| `src/app/kontakt/page.tsx` | `document.title` |
| `src/app/komponenty/page.tsx` | Page title |
| `src/app/feed.xml/route.ts` | RSS `<title>` |
| `src/app/opengraph-image/route.tsx` | OG text |
| `src/components/layout/navigation.tsx` | Brand text in nav |
| `src/components/layout/footer.tsx` | Brand text + copyright |
| `src/components/seo/json-ld.tsx` | `name` fields in structured data |

**Target value:** `Ainything` (not `ainything`, not `AINYTHING`)

#### 1.2 Domain & email replacement
All files referencing `example.com`:

| File | Lines | What to change |
|---|---|---|
| `.env.example` | 4, 16, 17 | App URL, contact emails |
| `.env.local.example` | 4, 14, 15 | App URL, contact emails |
| `src/lib/config.ts` | 7 | Fallback URL |
| `src/app/feed.xml/route.ts` | 7 | Base URL |
| `src/components/seo/json-ld.tsx` | 4 | Site URL |
| `src/app/api/contact/route.ts` | 146-147 | Fallback from/to emails |
| `src/app/api/webhooks/calcom/route.ts` | 65 | Fallback owner email |
| `src/data/pricing.ts` | 13, 140, 159 | CTA hrefs |
| `src/app/cennik/page.tsx` | 360-361 | Email + mailto |
| `src/app/kontakt/page.tsx` | 26, 29, 45 | Email, mailto, maps link |
| `src/app/polityka-prywatnosci/page.tsx` | 55, 209, 232 | Privacy contact email |
| `src/app/polityka-cookies/page.tsx` | 341-344 | Cookie policy email |
| `src/components/layout/footer.tsx` | 23-24, 31-32 | DSA/feedback links, email |
| `src/components/features/contact/contact-form.tsx` | 262 | Email placeholder (keep generic — this is UX, not brand) |

**Required:** Real Ainything domain and email addresses must be decided before this phase starts.

**Acceptance criteria:**
- `grep -ri "example\.com" src/` returns 0 hits (except form field placeholders like `jan@example.com`)
- `grep -ri "WebsiteTemplate\|Website Template" src/` returns 0 hits
- `npm run build` succeeds
- `npm run typecheck` passes

---

### Phase 2 — Legacy Comment Cleanup (HIGH) ✔️ DONE
**Owner:** David (Architect)
**Completed:** 2026-03-08
**Scope:** Remove all AutoŻaba / frog references from comments.

| File | Line(s) | Current | Action |
|---|---|---|---|
| `tailwind.config.ts` | 10 | `// AutoŻaba Brand Colors` | Change to `// Ainything Brand Colors` |
| `src/components/features/onboarding/zabek-evolution.tsx` | 5-9 | "frog" in level descriptions | Neutralize or rebrand comments |
| `src/components/features/onboarding/zabek-guide.tsx` | 12 | "friendly frog" | Update to Ainything mascot if applicable, or neutralize |

**Acceptance criteria:**
- `grep -ri "AutoŻaba\|autozaba\|frog" src/ tailwind.config.ts` returns 0 hits

---

### Phase 3 — Design Token Rebrand (HIGH)
**Owner:** Elena (Art Director)
**Scope:** Replace template brand colors with Ainything design system values.

| File | What to change |
|---|---|
| `tailwind.config.ts` | Replace `brand-green: #006625`, `brand-green-secondary: #16A34A`, `accent-orange: #FD7E14` etc. with Ainything palette |
| `src/app/globals.css` | Update CSS custom properties `--brand-green`, `--brand-green-secondary`, `--accent-orange` |

**Decision required:** Elena must define the Ainything color palette before this phase.

**Acceptance criteria:**
- Color tokens reflect Ainything visual identity
- All components using `brand-green` / `accent-orange` classes render correctly
- Visual regression check (manual or screenshot diff)

---

### Phase 4 — Content & Copy Pass (HIGH)
**Owner:** Marcus (CRO & Copy Strategist)
**Scope:** Replace all generic / template copy across pages with Ainything-specific content.

#### 4.1 Page copy
| Route | Current state | Action |
|---|---|---|
| `/` (homepage) | Generic "system do zarządzania zespołem" | Write Ainything hero, sections, CTAs |
| `/cennik` (pricing) | Template tiers with example.com links | Define Ainything pricing or mark as `draft` |
| `/funkcje` (features) | Template feature list + "Visual Mockup Placeholder" comments | Write Ainything features or mark as `draft` |
| `/kontakt` (contact) | Placeholder map link, example emails | Real address, real map |
| `/rezerwacja` (booking) | "Physiotherapy consultation" placeholder | Replace with Ainything booking context |
| `/polityka-prywatnosci` | Template legal text with example emails | Legal review + real entity info |
| `/polityka-cookies` | Template legal text with example emails | Legal review + real entity info |

#### 4.2 Data files
| File | Action |
|---|---|
| `src/data/features.ts` | Replace with Ainything feature descriptions |
| `src/data/pricing.ts` | Replace with Ainything tiers or hide route |
| `src/data/blog-posts.ts` | Remove legacy entries or replace with Ainything content |

#### 4.3 Content collection
| File | Action |
|---|---|
| `content/blog/2026-02-21-template-start.mdx` | Archive or replace with Ainything launch post |
| `content/tutorials/2026-02-21-template-first-tutorial.mdx` | Archive or replace with Ainything tutorial |

**Acceptance criteria:**
- No page renders "Website Template" or template-specific placeholder copy
- All `draft: false` content is production-ready or flipped to `draft: true`
- `npm run build` succeeds

---

### Phase 5 — Asset Replacement (MEDIUM)
**Owner:** Elena (Art Director)
**Scope:** Replace placeholder images and illustrations.

| Asset | Current | Action |
|---|---|---|
| `public/images/placeholders/onboarding-neutral.svg` | Generic SVG | Replace with Ainything onboarding visual or remove |
| `public/illustrations/logo_xcolor64x64.png` | Generic placeholder logo | Replace with Ainything logo |
| `public/illustrations/neutral-feature.svg` | Generic feature image | Replace with Ainything illustration |
| `public/illustrations/og-template-cover.svg` | Generic OG cover | Replace with Ainything OG image |
| `public/site.webmanifest` | Unknown state | Update name, icons, theme_color for Ainything |

**Acceptance criteria:**
- No file in `public/` references "template", "neutral", or "placeholder" in filename unless intentionally generic
- OG image renders Ainything branding
- Favicon and manifest reference Ainything

---

### Phase 6 — Webhook & Integration Stubs (MEDIUM) ✔️ DONE
**Owner:** Sophia (Security & Performance)
**Completed:** 2026-03-08
**Scope:** Resolve TODO stubs or document them as intentional deferral.

| File | Lines | TODO |
|---|---|---|
| `src/app/api/webhooks/calcom/route.ts` | 75-76 | Save booking to DB |
| `src/app/api/webhooks/calcom/route.ts` | 95-96 | Mark cancellation, notify waitlist |
| `src/app/api/webhooks/calcom/route.ts` | 114 | Update rescheduled booking |

**Decision:** If DB integration is not in Phase 1 scope, add a `// DEFERRED: ...` note with a reference to the roadmap item. Do not leave bare `TODO` comments in production code.

**Acceptance criteria:**
- `grep -r "TODO" src/` returns 0 hits, or all remaining TODOs have an associated ADR/roadmap reference

---

### Phase 7 — Metadata & SEO Finalization (LOW)
**Owner:** Sophia (SEO) + Marcus (Copy)
**Scope:** Ensure all metadata, structured data, and SEO artifacts are production-ready.

| Item | File | Action |
|---|---|---|
| robots.ts | `src/app/robots.ts` | Confirm sitemap URL, allow/disallow rules |
| sitemap.ts | `src/app/sitemap.ts` | Confirm correct base URL and routes |
| JSON-LD | `src/components/seo/json-ld.tsx` | Update organization schema with Ainything data |
| manifest | `public/site.webmanifest` | Update for Ainything PWA |
| RSS | `src/app/feed.xml/route.ts` | Update title, description, copyright |
| OG image | `src/app/opengraph-image/route.tsx` | Update text and branding |
| README | `README.md` | Update to describe the Ainything project |

**Acceptance criteria:**
- `npm run build` succeeds
- Lighthouse SEO score ≥ 95
- Structured data passes Google Rich Results Test

---

## Onboarding System — Decision Required

**Status flag:** The onboarding system has two conflicting designs:
1. **Current implementation:** Card-based UI (`docs/onboarding.md`)
2. **Proposed redesign:** Chat-flow UI (`docs/ONBOARDING_DEEP_RETHINK.md`)

Implementation still uses card components (`adventure-card.tsx`, `quest-item.tsx`). The deep rethink proposes replacing these with chat bubbles.

**Team decision needed:**
- Keep card UI and rebrand for Ainything?
- Implement chat-flow redesign as part of Ainything launch?
- Defer onboarding entirely and hide the route?

**Recommendation (Tomas):** Defer the redesign. Hide `/onboarding` route (mark as draft or remove from nav). Activate it only when the chat-flow architecture is validated. Do not ship two conflicting UX designs.

---

## Execution Plan

| Phase | Owner | Depends on | Est. complexity |
|---|---|---|---|
| 1 — Identity Swap | David + Elena | Ainything domain & emails confirmed | ~25 file edits |
| 2 — Legacy Comments | David | None | ~3 file edits |
| 3 — Design Tokens | Elena | Ainything color palette defined | ~2 files + visual check |
| 4 — Content & Copy | Marcus | Brand thesis from Vera | ~15 files |
| 5 — Asset Replacement | Elena | Ainything logo & illustrations ready | ~5 assets |
| 6 — Webhook Stubs | Sophia | Architecture decision on DB | ~1 file |
| 7 — Metadata & SEO | Sophia + Marcus | Phases 1 + 4 complete | ~6 files |

**Critical path:** Phase 1 → Phase 7 (SEO depends on correct domain/brand)
**Parallel tracks:** Phase 2 and 3 can run alongside Phase 1. Phase 4 can begin once brand thesis exists.

---

## Pre-Flight Blockers

Before any cleanup work begins, the team must resolve:

1. **Ainything domain** — What is the production URL? (e.g., `ainything.com`, `ainything.io`)
2. **Ainything email addresses** — Contact email, form sender email
3. **Ainything color palette** — Primary, secondary, accent colors
4. **Ainything logo** — SVG/PNG assets ready for web
5. **Legal entity info** — Company name, address (for privacy/cookie policy pages)
6. **Onboarding decision** — Ship, defer, or hide?

---

## Definition of Done (Meeting 12)

Per the Team Operating System:

- [x] Green CI: `typecheck` + `lint` + `test` + `build`
- [x] `grep -ri "example\.com" src/` — 0 hits (except form UX placeholders)
- [x] `grep -ri "WebsiteTemplate\|Website Template" src/` — 0 hits
- [x] `grep -ri "AutoŻaba\|autozaba" src/ tailwind.config.ts` — 0 hits
- [ ] All `draft: false` content reviewed and approved by Marcus
- [x] No bare `TODO` in `src/` without roadmap reference
- [ ] Lighthouse SEO ≥ 95
- [ ] ADR-0010 filed for any new architectural decision made during cleanup
- [ ] `npm run test:boundary` passes (CoreStarter/PerProject boundary intact)

---

## Open Questions For Team Discussion

1. **Vera:** What is the Ainything one-liner? The homepage hero needs a positioning statement that passes the "20-second test."
2. **Ilya:** Should we rename CSS token names from `brand-green` to something semantic (e.g., `primary`, `accent`)? Or keep explicit color names?
3. **Noa:** Is the current scroll choreography (Framer Motion on homepage) staying, or does Ainything need a different feel?
4. **Mara:** Which pages should be live at launch? Can we defer `/cennik` and `/funkcje` if offer structure isn't ready?
5. **Hjuston:** Are we missing an opportunity to restructure routes during this cleanup? (e.g., Polish slugs → English, or a different IA?)

---

## Next Steps

1. Schedule Meeting 12 execution session with the full Dream Team
2. Resolve Pre-Flight Blockers (Victor to drive)
3. Execute Phase 1 first — it unblocks everything downstream
4. Track progress in this document (mark phases DONE as completed)

---

## Documentation Cleanup Log — 2026-03-08

Executed alongside source code cleanup. Covers all docs/, root files, and config manifests.

### Completed

| Item | What was done |
|---|---|
| `README.md` | Full rewrite from "Website Template" to Ainything project description |
| `package.json` | `name` → `ainything-website` |
| `public/site.webmanifest` | `name` / `short_name` → `Ainything` |
| `docs/README.md` | Updated title, added MEETING_12 link, added "Dokumenty historyczne" section per ADR-0007 |
| `docs/security/threat-model.md` | Title → "Ainything Website", domains → ainything.com, added historical baseline note |
| `docs/security/headers-spec.md` | Updated 4 autozaba domain refs → ainything.com, removed stale CDN entry, fixed report-uri |
| `docs/security/inventory.json` | Regenerated via `npm run security:inventory` (was completely stale from Oct 2025) |
| `docs/security/inventory-notes.md` | Added ⚠️ HISTORICAL DOCUMENT marker per ADR-0007 |
| `docs/security-hardening-plan.md` | Updated scope description |
| `docs/foundation/TEMPLATE_CLIENT_KICKOFF.md` | `WebsiteTemplate` → `CoreStarter` |
| `docs/foundation/ASSET_COMPLIANCE_CHECKLIST.md` | Removed autozaba filename pattern, generalized |
| `docs/onboarding.md` | Added ⚠️ HISTORICAL DOCUMENT marker per ADR-0007 |
| `docs/ONBOARDING_DEEP_RETHINK.md` | Added ⚠️ HISTORICAL DOCUMENT marker per ADR-0007 |
| `docs/ONBOARDING_CHAT_GUIDE.md` | Added ⚠️ HISTORICAL DOCUMENT marker per ADR-0007 |
| `src/app/tutoriale/page.tsx` | Fixed missed `kontakt@example.com` → `kontakt@ainything.com` |
| `src/components/features/blog/share-buttons.tsx` | Fixed missed fallback URL → `ainything.com` |
| `src/components/features/home/contact-section.tsx` | Fixed missed `kontakt@example.com` → `kontakt@ainything.com` |
| `src/components/features/onboarding/chat-flow.tsx` | Fixed missed `app.example.com` → `app.ainything.com` |

### Preserved (ADR-0007)

Historical documents with legacy brand references are preserved as audit trail. No content modifications — only ⚠️ markers added where appropriate:

- All `MEETING_01` through `MEETING_11` files
- `WHITE_LABEL_AUDIT_2026-02-21.md`
- `CURRENT_STATE_2026-02-21.md`
- `ROADMAP_12_WEEKS.md`
- `onboarding.md`, `ONBOARDING_DEEP_RETHINK.md`, `ONBOARDING_CHAT_GUIDE.md`

### Remaining `example.com` in src/ (intentional)

| File | Usage | Why kept |
|---|---|---|
| `contact-form.tsx:262` | `placeholder="jan@example.com"` | UX hint, not brand |
| `mdx-schemas.test.ts:10,14` | Test fixture URL | Standard test data |

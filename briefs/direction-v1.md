# NHS England HTM learning notes — Direction note (v1)

**Designer:** Celine · **Coordinator:** Sua · **Substance (content owner):** Beatrice · **Builder (later):** Jessie  
**Status:** Direction only. **No mockups, no repo, no Jessie, no PREVIEW** until Justin says yes (via Sua).  
**Planned repo (not created):** `justinksw/htm-notes` — a **sibling** GitHub Pages site, not an extension of `justinksw/bse-notes`.  
**Skills:** design-build-handoff (this is step 1). Not an HTML-to-PDF study-note job.

---

## 1. Goal

A quiet, mobile-first GitHub Pages site of high-quality **learning notes** to help a building-services / estates reader **learn and apply** NHS England Health Technical Memoranda (HTMs) and any current NHS Estates Technical Bulletins (NETBs) that officially overlay them.

The site is a question-led application aid with living edition and NETB registers. It is **not** a dump of the official documents, **not** a substitute for the official PDFs (or NETB texts), **not** Hong Kong law or a set of invented FSD / EMSD / WSD / HA “equivalents,” and **not** a project manual for any named site. Readers should still open the current official PDF (and any applicable NETB) when a figure, frequency, or requirement matters in real work.

v1.0 ships only the locked set: the hub, the full HTM 00 application note, and four thin findability maps / indexes. Later notes stay findable without pretending they have already been written.

---

## 2. Audience, language, and voice

**Audience.** A building-services / estates reader learning to apply NHS England HTMs and current NETB overlays. Primary use is a phone (Justin’s iPhone 13 Pro Max is 430-class; **320px is the acceptance floor**), with desktop as a secondary reading surface.

**Language.** English-primary. Short Traditional Chinese may appear **only** in labelled **Practice note / 實務** layers. Official HTM / NETB text is not fully translated. Engineering, equipment, role, and document nouns stay in English (Authorising Engineer, Authorised Person, HVAC, and so on). If an official source says HVAC, the official quote keeps HVAC; a practice note may add that MVAC is the usual Hong Kong term.

**Hub voice.** Calm, precise, English teaching prose — the same register as the locked hub. Do **not** copy the colloquial Cantonese / ZH Hong Kong classroom tone of the `bse-notes` hub. Official NHS healthcare-estates terms are allowed as subject matter. **Never** name a specific workplace or project (no hospital name, block, floor, or project ID; do not frame the site as any one job’s manual).

**Three voices — unmixed (information rule is already locked).** Tips do not belong inside official shall / should or limits tables.

| Voice | What it is | Design must make this unmistakable |
|---|---|---|
| **Official (HTM)** | Labelled extracts from the current official HTM, with a clause, part, or page-level reference. Shall / should and limits / frequency tables contain official text only. | Persistent “Official (HTM)” label + citation. Document-like, not a tip box. |
| **Official overlay (NETB)** — or an official governance letter | A separate banner with the bulletin or letter number and date. Status is taken from the bulletin itself (supplement, does not change the extant HTM, etc.). Not silently merged into HTM tables. The 15 April 2026 NHS England / IHEEM AE letter on the HTM 00 note is this kind of overlay: official, but **not** already printed in the 2014 HTM 00 PDF. | A distinct “Official overlay (NETB)” or “Official overlay (letter)” block; number and date always visible. |
| **Practice note / 實務** | Interpretation, pitfalls, and “what this means in practice.” The only place Traditional Chinese may appear. | Bilingual prefix **Practice note / 實務** always visible. Must not be readable as an official extract. |

**Unverified** lines (and flags such as “PDF not opened” or a date conflict) must stay visible and must not look like settled official fact. Design must not “tidy away” a conflict by picking one date.

---

## 3. Key screens (v1.0 page types only)

Six public pages, named from the locked files. No new public page type in v1.0 (the IA refinement below changes navigation and presentation, not the inventory).

| Public page | Locked source | Role |
|---|---|---|
| **Hub** | `hub.md` | Homepage: what the notes are / are not; How to use these notes; the three voices; how to read “must / should / shall”; learning path; living edition register; living NETB register. |
| **HTM 00 application note** | `notes/htm-00.md` | The only full note in v1.0. Locked sections, in order: Header; 2-minute brief; Key questions; Roles and governance (including the 15 April 2026 official-overlay letter); Shall / should requirements; Testing, inspection, validation, critical limits; Decision points; Checklists; Common pitfalls; What this means in practice; Retrieval practice; Retrieval practice — answers; Not covered / sources / change log. |
| **Firecode map** | `maps/firecode-05.md` | Thin findability map for HTM 05-01 / 05-02 / 05-03. Not an application note. |
| **Electrical map** | `maps/electrical-06.md` | Thin findability map for HTM 06-01 / 06-02 / 06-03 and NETB/2023/2. Not an application note. |
| **Decontamination map** | `maps/decontamination-01.md` | Thin findability map for HTM 01-01 / 01-04 / 01-05 / 01-06 and NETB/2024/1. Not an application note. |
| **Other HTMs index** | `maps/other-htms.md` | Short index of the remaining landing-list HTMs (02-01, 03-01, 04-01, 07-xx, 08-xx, HTM 67) and related NETBs. Findability only. |

**Shared chrome** (not a separate page):

- **Header.** Public site title from the locked hub heading: **NHS England HTM learning notes**. On inner pages: back to Hub, plus a short location label (HTM 00, or the map / index name). A **PREVIEW** badge on non-live builds (later, when a preview exists).
- **In-page nav.** On the hub: jump links to How to use, Voices, Learning path, Edition register, NETB register, and the open pages. On HTM 00: section-jump for the locked template sections (long-scroll; transferable `bse-notes` note-shell pattern, in English). On maps: jump to each HTM (or part list) on that page.
- **Footer.** A short honesty line, consistent with the hub: not a substitute for official PDFs; NHS England guidance for healthcare estates in England; not Hong Kong law. Last-checked date as already locked (2026-12-03, HKT).
- **Registers.** Live on the hub, not as their own routes. Every locked field stays; official URLs already recorded in the substance may be linked when the later brief lands — do not invent citations.
- **Status labels.** Use the locked wording, not a generic “Coming soon”: **Published (v1.0 full note)**, **Map only**, **Index only** / **Index / later full note**, **Register only**, **Overlay on the future … note**. Map and index entries that do not yet have a full note are not fake “Open” buttons.
- **Retrieval answers** (HTM 00 only). The locked note requires questions and answers **not in the same eyeline**. Recommend a collapsed answers block on the same page (not a seventh public page).

**Not a public page, and not public chrome:** `PROPOSAL-v1-structure.md`, `SOURCES-v1.0.md`, and everything under `sources/` (including official PDFs). Box-local paths that appear in the locked Markdown (for example a local PDF path, or a pointer to `SOURCES-v1.0.md`) must not be designed or built into the public site. Official NHS URLs already written into the hub, HTM 00 header, and maps are the ones to use later.

This site must not impersonate NHS England (no official NHS logo or nhs.uk visual lockup). Official terms and titles are subject matter, not a claim that this is an official NHS property.

---

## 4. Visual direction (not a locked palette yet)

A quiet, readable **learning site**. Not a dashboard, not a marketing landing page, not a tools catalogue, and not a copy of the `bse-notes` Cantonese classroom hub (no bilingual site title, no “即將推出” classroom chrome, no psychart / BSE Tools orange as a brand borrow).

Transferable GitHub Pages patterns from `bse-notes` / related hubs, where they help: mobile-first widths; stacked full-width blocks on 320–430; a stable header; long-scroll with section jump; a PREVIEW badge later; system fonts; generous tap targets and AA+ contrast. Those are craft patterns, not a visual clone.

**Voices — recommended treatment (to test in mockups, not locked here).** Distinguish by **label typography + a left rule**, not by heavy tinted cards.

- **Official (HTM):** persistent label, citation in a smaller meta line, a calm ink rule. Tables stay typographically “document-like.”
- **Official overlay:** a full-width banner/block with a different rule colour and the bulletin or letter number and date in the label. Clearly official, clearly *not* the same voice as the HTM extract beside it.
- **Practice note / 實務:** the bilingual prefix is the primary cue. A quieter, slightly warmer (or otherwise different) rule — never the official colours. Chinese line-breaking must be safe; include a CJK-capable face in the font stack for these layers only (`Noto Sans TC` / `PingFang TC` and similar, all free / system). Colour is a secondary cue only: labels must still work in grayscale and for colour-blind readers.

Body type: a free system / humanist sans, English-first, comfortable phone size and line-height (about 16–17px body as a starting point). Off-white paper, dark ink, muted meta — a study page, not a product hero. Palette options can be compared in the first mockup pass; nothing is locked in this note except the need for three unmixed voices and a quiet register.

---

## 5. Constraints and out of scope

- **v1.0 scope** is hub + HTM 00 + the four thin maps / indexes only.
- **Do not** invent domain facts, figures, or regulations, or silently rewrite locked note wording. Design may re-present tables and blocks for a small screen; it may not tidy, merge, or shorten official voice text.
- **Do not** invent FSD / EMSD / WSD / HA equivalents, or treat this as Hong Kong law.
- **Do not** name a workplace or project.
- **Do not** fully translate official HTM / NETB text.
- **Do not** extend `justinksw/bse-notes`. Different hub voice; sibling repo later.
- **Do not** design `sources/`, `SOURCES-v1.0.md`, or `PROPOSAL-v1-structure.md` into the public site.
- **Free tools only.**
- **Mobile-first:** 320–430px plus desktop. No horizontal overflow. Justin’s phone is 430-class; 320 is the floor.
- **Repo** `justinksw/htm-notes` is not created yet. PREVIEW first, later. LIVE and merge to `main` only after Justin’s own later OK. Jessie starts only after a later design-build handoff (versioned brief + acceptance list — **not this file**).

---

## 6. Information architecture

**What stays from the sketch in `hub.md`.** The six-page inventory. Grouping **by official series / topic, not as a textbook** (Foundation — HTM 00; Ventilation — HTM 03-01 + related NETBs; Water — HTM 04-01 + related NETBs, with HTM 07-04 under sustainability / water efficiency, not under 04-01; Medical gases — HTM 02-01; Electrical — HTM 06; Firecode — HTM 05; Decontamination — HTM 01; Waste and sustainability — HTM 07; Other specialist — HTM 08, HTM 67). Each HTM will have its own note in time; two HTMs are never collapsed into one. NETBs appear twice: on the hub register, and as overlays on the affected note or map. **HTM 00 first.** Cross-links for shared roles wait until those later notes exist.

**What I would change for mobile findability (presentation and nav only).** The sketch’s full topic list reads like a complete library. In v1.0 most of those groups have no page of their own: ventilation, water, medical gases, waste, and other specialist live inside `maps/other-htms.md`, not as empty topic landings.

1. **v1.0 navigation is path-led, not a nine-item textbook nav.** Primary routes: **Hub → HTM 00**, and **Hub → the four maps / index**. That matches “start with HTM 00” and keeps later work findable without dead ends.
2. **The official-series grouping still appears on the hub**, as a compact “where to find it / what is coming” index (status from the locked registers and learning path), not as a set of empty section homes. A group with no v1.0 page of its own should deep-link to the matching heading on the Other HTMs index, or to the Firecode / Electrical / Decontamination map, with the locked status label visible.
3. **Hub opening order on a 320–430 screen.** Lead with a short “what these notes are / are not,” How to use, and a clear **Start with HTM 00** path, then the four open maps / index, then Voices (and must / should / shall), then Learning path, then the two living registers. In-page jumps keep the registers findable without making a wide table the first thing on the phone.
4. **Registers on a small screen.** Do not ship a sideways-scrolling spreadsheet. Recommend **stacked entries** (one HTM or one bulletin per block) that still show every locked field, including date conflicts and “PDF not opened.” A wrapping desktop table is optional later if it stays inside the viewport.
5. **Map pages** share one page type: a short header that says this is a thin map / index, not an application note; then the locked suite-reading note and the per-document records. Links back to the hub registers where a NETB is only summarised.

No extra public routes for voices, NETBs, or “coming soon” stubs.

---

## 7. Next step

This note is for **Justin’s yes (via Sua)** before any mockups. If he agrees — or agrees with named tweaks — the next designer step is a first mockup pass (hub, HTM 00, one map, 320 / 390 / 430 plus a desktop frame) and then a versioned `briefs/brief-v1.md` with an acceptance list for Jessie.

Not in this step: mockups, creating `justinksw/htm-notes`, contacting Jessie, or a PREVIEW build.

### Questions for Justin (with the note)

Recommendations are in **bold**. A “go with the recommendations” is enough.

1. **Public title.** Keep the locked heading **NHS England HTM learning notes** as the site wordmark? Or a shorter public name?
2. **Voice treatment.** Proceed to mockups on **label + left rule** (tints only as a light secondary cue), rather than heavy coloured cards?
3. **Hub opening.** **Start with HTM 00** as the primary path, registers via jump links and stacked entries further down — acceptable?
4. **Retrieval answers on HTM 00.** **Collapsed on the same page**, not a separate answers URL?


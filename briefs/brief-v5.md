# NHS England HTM learning notes — Design brief v5

**Designer:** Celine · **Builder:** Jessie (after Justin OK on this pack) · **Substance:** Beatrice · **Coordinator:** Sua  
**Direction:** `/workspace/htm-notes/briefs/direction-v1.md` (site direction, still in force). This pack is a new **HTM 00 concept-summary** edition: a 1–2 minute scan of six core concepts, not the long v4 application-note article.  
**Earlier packs (left unchanged):** `briefs/direction-v1.md`, `briefs/brief-v1.md` through `brief-v4.md`, `mocks-v1/` through `mocks-v4/`, `mocks/shots-v1/` through `shots-v4/`, `NOTES-for-team-v1.md` through `NOTES-for-team-v4.md`, and the locked substance files.  
**Status:** Fifth mockup pass. Layout and visual design only. Beatrice’s public wording was used as written. **Not a handoff to Jessie yet.** No repo, no PREVIEW, no LIVE.  
**Planned repo (not created):** `justinksw/htm-notes`. Do not extend `justinksw/bse-notes`.  
**Skills:** design-build-handoff; pages-acceptance-proof for the shot pass. substance-design-notes used only for typography, voice distinction, and practice-layer labelling (this is a site mock, not an HTML→PDF job).

**Mocks:** `/workspace/htm-notes/mocks-v5/` (HTM 00 concept-summary page only; this page is the template)  
**Shots:** `/workspace/htm-notes/mocks/shots-v5/`  
**Team notes:** `/workspace/htm-notes/NOTES-for-team-v5.md`

Public wording for this pack was read from, and not rewritten:

- `/workspace/htm-notes/study/htm-00-concept-summary.md`

Internal drawing constraints (not site copy; not published, not dropped onto the page):

- `/workspace/htm-notes/figures/htm-00-concept-schematics-lock.md`

Official Figures 1–3 remain locked at `/workspace/htm-notes/figures/htm-00-figures-lock.md`. Tight crops under `figures/renders/` are working references only; official figures are redrawn SVGs, not pasted PDF art.

**Out of scope for v5:** a hub page and the four map / index pages were not mocked in this pass.

A **real iPhone Safari or iOS Chrome** pass was **not** available. Do not call this pack iPhone-ready. Desktop WebKit + touch emulation is not a device pass.

---

## 1. Goal

A clean, scannable GitHub Pages learning note so a building-services / estates reader can grasp HTM 00’s core concepts in **1–2 minutes**. Chinese-primary typography, with technical terms left in English as Beatrice wrote them. Not a long article, not official NHS guidance, not a substitute for the official PDF, not Hong Kong law.

This pack mocks only the HTM 00 concept-summary page, as the template for later pages.

---

## 2. Locked decisions

v1–v4 locks that still apply: no official NHS logo or nhs.uk lockup; no workplace or project names (including QEH, Block T, hospital OT); official extracts unrewritten; no design-idea / AI-tone wording on the page; MOCKUP on designer mocks only; 320–430 plus desktop; 44×44 targets; no page overflow; jump styles the list only when `.jump-mobile` is `[open]`; figure UX as locked in v4 (complete in-page fit, native `<dialog>`, pinch/pan primary on a phone, zoom buttons hidden below 880px and on `(pointer: coarse)`, no “Pinch to zoom” copy, vanilla `figures.js`, painted desktop dialog frame `rgba(28, 27, 24, 0.96)`, dialog image `max-width: none` and transform origin 0 0).

v5-specific:

| Item | Lock |
|---|---|
| Edition | Concept-summary scan of six concepts, in the public order, not the long v4 notes. Do not carry over removed meta sections (What these notes are, How to use, Three voices explainers, Retrieval practice design copy). |
| Concepts 1 and 4 schematics | New **study aids**, labelled as such. Do not caption them “Figure …”. Do not present them as official extracts. |
| Concepts 2, 3, 5 | Official Figures 1–3, redrawn from the official lock + tight crops. No arrowheads on 1–2. Figure 2 keeps **Trust Senior Operational Manager** on the drawing; the page also keeps the body-text “Senior Operational Manager”. Figure 2 typography: light titles, dark descriptions. Figure 3: same values and bands; no invented colour key; word **Probability**. |
| Concept 6 | Short text only. Do not invent a schematic. |
| 2026 AE overlay | Do not draw the overlay into Figures 1 or 2. Do not describe a public searchable IHEEM AE register interface as verified. |
| References | Official publication page and main PDF URLs from Beatrice’s public copy remain visible. |
| Typography | Chinese-primary: `"PingFang TC", "Noto Sans CJK TC", "Noto Sans TC", system-ui, sans-serif`. Palette continues Option A (paper `#F3F2EE`, panel `#FAF9F6`, ink `#1C1B18`, muted `#534F49`, link `#2A3F36`, CTA `#24332E`; Official rule `#3A4340`; Official overlay double plum `#4A3C4E`; Practice dashed `#7A5530`). No hierarchy change required a palette shift. |
| Study summary | Beatrice still uses this public label. Quiet frame: thin line, paper fill, no left rule, border-radius 0. No designer essay explaining labels. |
| First screen | Purpose (title + Study summary) and the start of the concept scan are visible without a long scroll. Do not shorten Beatrice’s wording to achieve this. |

---

## 3. Page (this pack)

- `mocks-v5/htm-00.html` — the concept-summary page
- `mocks-v5/styles.css`, `mocks-v5/figures.js` (v4 interaction, defer-loaded on this page only)
- Redrawn official SVGs (carried from the v4 redraw, not edited as official content): `figures/fig1-management-structure.svg`, `fig2-professional-structure.svg`, `fig3-evaluation-matrix.svg`
- New study-aid SVGs: `figures/study-aid-htm-00-and-specialist.svg`, `figures/study-aid-2014-and-2026-overlay.svg`

No hub and no maps in this tree.

---

## 4. First screen (measured, 2026-12-04, Hong Kong time, HKT)

Desktop Chromium and desktop WebKit agreed at 320 / 390 / 430:

- Phone chrome **100px** (header 56 + jump 44) at 320 / 360 / 390 / 430 (viewport heights 694 / 780 / 844 / 932).
- **h1** fully visible. **Study summary** label and the full glance paragraph are fully on the first screen (the glance is short enough in this edition; it was not shortened).
- Concept **01 HTM 00 與專科 HTM** is fully visible on that first screen (title top 545 at 320, 458 at 390, 430 at 430). The 讀圖重點 starts on the first screen at 320 and continues below the fold.
- Desktop 1280: title, full Study summary, and the first concept heading are on the first screen. The desktop jump is a wrapping link row under the header (not the mobile disclosure).

No page overflow at 320 / 360 / 390 / 430 / 1280.

---

## 5. Figure UX (unchanged contract from v4)

In-page: complete redrawn image, `width: 100%; height: auto`; no primary inner sideways scroll. Tap the image or **Open full figure** / **Open full schematic** (study aids) opens a native `<dialog>` of the same redrawn asset. Phone: pinch and one-finger pan; Zoom in / Zoom out / Reset hidden below 880px and on `(pointer: coarse)`; 44px Close remains. Desktop pointer from 880px with `(hover: hover) and (pointer: fine)`: wheel + zoom buttons as fallback. No “Pinch to zoom” copy.

`figures.js` is a small vanilla IIFE, no build. Primary mobile path is `touchstart` / `touchmove` / `touchend` (`{passive: false}`). Pointer events are ignored when `pointerType === "touch"`. While open, `html` and `body` carry `.figure-dialog-open`. Document-level `touchmove` and Safari `gesturestart` / `gesturechange` are prevented.

---

## 6. Out of scope

No repo, no Jessie contact, no PREVIEW or LIVE, no new substance, no hub, no maps, no design of `PROPOSAL-v1-structure.md`, `SOURCES-v1.0.md`, `hub-internal.md`, or `sources/` into the public page. The long v4 HTM 00 article is not replaced on disk; this is a new edition in a new tree.

---

## 7. Acceptance list

Jessie (when later handed this brief) must meet all of the following. This mock pack already follows them on **desktop Chromium** and **desktop WebKit** (`webkit-2358`) at the widths below, including touch-emulated pinch and pan. A real iPhone pass was not available. Do not call the pack iPhone-ready. Mark WebKit **PARTIAL** only if desktop WebKit itself could not be run or failed.

1. **Widths.** Layout holds at **320, 360, 390, 430** and ~1280. No page overflow. Official figures and study-aid schematics are complete in the column (image width equals the wrap, within 2px; no inner horizontal scrollbar as the primary view).
2. **Browsers.** Desktop Chrome required. Desktop WebKit at 320 / 390 / 430, including a touch-emulated pinch and pan inside the open dialog, and a landscape phone frame (e.g. 844×390), required in this pack’s proof. iPhone Safari / iOS Chrome required before LIVE, and is a separate pass from desktop WebKit + emulation. This pack is **not iPhone-ready**.
3. **Contrast and targets.** Body and muted text meet WCAG AA (4.5:1 for small text). Figure 2 white titles on `#3D948B` meet large-text 3:1 (19px / 700). Figure 2 description ink meets 4.5:1. Header wordmark, jump controls, Open full figure / schematic, dialog Close, desktop zoom tools when shown, and reference links (min-height 44px) meet **44×44**. Focus-visible rings are visible.
4. **Voices.** Official (HTM) solid left rule on official figures; Official overlay (double plum) on the 2026 letter paragraph; Study aid frames have no official left rule; Study summary is a quiet frame with no left rule. Locked left rules are not removed to satisfy a “side-tab” lint. No Practice note appears in this public copy; do not invent one.
5. **Wording.** Beatrice’s public lines from `study/htm-00-concept-summary.md` are used as written, including official letter substance and any official “comprehensive” / “robust” if they appear. No “Pinch to zoom”, “START HERE”, “at a glance”, “in one look”, or other design-idea / AI-tone diction on the page. No QEH / Block T / hospital OT.
6. **Six concepts** in the locked order and treatment (study aids for 1 and 4; official Figures 1–3 for 2, 3 and 5; text only for 6). Official publication page and PDF URLs remain visible.
7. **First screen (320 / 390 / 430).** Title and Study summary are visible. The first concept heading is visible. Copy is not shortened to achieve this.
8. **Figure popup.** Same v4 contract: pinch/pan primary on a phone (proved with dispatched touch events, not Zoom in); zoom buttons not primary chrome on 320–430 or coarse pointers; 44px Close; Close, Escape, and backdrop close from 880px up; focus returns to the opener.
9. **Badges.** MOCKUP on these designer mocks only. PREVIEW is for a later Jessie branch. LIVE has neither. **LIVE and merge to main only after Justin’s own later OK.**
10. **Identity.** Public site title remains **NHS England HTM learning notes**. No official NHS logo or nhs.uk visual lockup, including inside the dialog.

### Self-check (contradictions)

- A 1–2 minute scan and unshortened Beatrice wording can both be true: this edition’s Study summary is short enough to sit fully on the first screen, and supporting paragraphs sit under each concept rather than in a long preamble.
- Study aids must not be captioned “Figure …”, while official Figures 1–3 must use the official captions verbatim. The page uses “Open full schematic” on study aids and “Open full figure” on official figures.
- Figure 2’s drawn label **Trust Senior Operational Manager** and the body-text “Senior Operational Manager” both stay visible; they are not collapsed.
- Official left rules may trip an Impeccable “side-tab” warning. The lock wins.
- Desktop WebKit + touch emulation passed; a real iPhone pass did not. Those are not the same thing. The pack is not called iPhone-ready, and WebKit is not marked PARTIAL.
- MOCKUP (this pack) and PREVIEW (later) are different badges.
- Light JS is required for figures; jump remains no-JS.
- Backdrop close remains unavailable on an edge-to-edge 320 overlay; Close and Escape are the methods there.

---

## 8. Next step

Celine reviewed this pack (removed a working-check date from the concept 4 study aid; see NOTES-for-team-v5.md) and reports to Sua. If Justin is happy (or sends one punch list), the next step is a new brief version if needed, then Jessie on a preview branch of `justinksw/htm-notes` once that repo exists. A real iPhone Safari / iOS Chrome pass — including pinch and pan inside the open dialog — should be part of that preview proof. Hub and maps are later work. LIVE only after Justin’s later OK.

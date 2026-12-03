# NHS England HTM learning notes — Design brief v4

**Designer:** Celine · **Builder:** Jessie (after Justin OK on this pack) · **Substance:** Beatrice · **Coordinator:** Sua  
**Direction:** `briefs/direction-v1.md` — Justin yes (via Sua) on all four recommendations, 2026-12-03 (HKT).  
**Earlier packs (left unchanged):** `briefs/direction-v1.md`, `briefs/brief-v1.md`, `briefs/brief-v2.md`, `briefs/brief-v3.md`, `mocks-v1/` through `mocks-v3/`, `mocks/shots-v1/` through `mocks/shots-v3/`, `NOTES-for-team-v1.md` through `NOTES-for-team-v3.md`, and the locked substance files.  
**Status:** Fourth mockup pass, after Justin punched v3 (pinch and pan must be the primary zoom on a phone; Zoom in / Zoom out buttons must not be the primary method — not a visual yes on v3). **Not a handoff to Jessie yet.** No repo, no PREVIEW, no LIVE.  
**Planned repo (not created):** `justinksw/htm-notes` — sibling GitHub Pages site; do not extend `justinksw/bse-notes`.  
**Skills:** design-build-handoff, pages-acceptance-proof. Not an HTML-to-PDF job.

**Mocks:** `mocks-v4/`  
**Shots:** `mocks/shots-v4/`  
**Team notes:** `NOTES-for-team-v4.md`

Public wording for this pack is the same as v2/v3, read from, and not rewritten:

- `study/hub-summary.md`
- `study/htm-00-in-one-look.md` (filename unchanged; public title is **HTM 00 — study summary**)
- `hub.md`
- `maps/firecode-05.md`, `electrical-06.md`, `decontamination-01.md`, `other-htms.md`
- `notes/htm-00.md`

Not published, linked, or dropped into the page body: `hub-internal.md`; HTML comments and file-header working memos; the hub.md bullet labelled **Public-copy rule**.

---

## 1. Goal

Unchanged from v1: a quiet, mobile-first GitHub Pages site of learning notes to help a building-services / estates reader **learn and apply** NHS England HTMs and current official overlays. Question-led; living edition and NETB registers on the hub. Not a dump of official documents, not a substitute for official PDFs or NETB texts, not Hong Kong law, not a project manual for any named site.

v1.0 still ships only: the hub, the full HTM 00 application note, and four map / index pages that list and point to the documents.

v4 is a figure-interaction punch on the v3 substance, not a new IA or a rewrite of Beatrice’s copy.

---

## 2. Locked decisions (Justin, via Sua)

All v1, v2, and v3 locks still hold, including: public title; three voices with label + left rule; Study summary as a short quiet label with no left rule; registers stacked; retrieval answers collapsed on the same page; English-primary; Traditional Chinese only in labelled Practice note / 實務 layers, or in Beatrice’s Study summary Chinese lines inside that frame; 320 floor, 430-class phone, plus desktop; no design-idea or AI-tone wording on the page; official extracts verbatim including official “comprehensive” / “robust”; official Figures 1–3 redrawn (not NHS PDF crops); Figure 2 typography (white titles, dark descriptions, **Trust Senior Operational Manager**); no arrowheads on Figures 1–2; no invented colour key on Figure 3; official captions verbatim; Official (HTM) label; official section order and jump links; in-page figures complete in the column (`width: 100%; height: auto`), no primary inner sideways scroll; native `<dialog>` of the same redrawn figure; 44×44 Close; Escape; backdrop close from 880px up; focus returns to the opener; light vanilla `figures.js` only on HTM 00 pages; jump and retrieval remain no-JS; map layout as v3/v2 except where this figure treatment applies.

v4 additions:

| Item | Lock |
|---|---|
| Primary zoom on a phone | After the figure opens full screen, **pinch and one-finger pan** are the expected way to zoom and pan, in portrait or landscape. Do **not** make Zoom in / Zoom out / Reset the primary method on a phone. |
| Zoom buttons | May stay only as a **secondary fallback for pointer / desktop**, and only if they do not sit on the gesture surface or become the primary chrome on a small screen. On 320–430, and on a coarse pointer (including a phone in landscape, which can be wider than 430), **hide** those buttons. Keep a visible **44px Close**. Do **not** add instructional copy such as “Pinch to zoom.” Gestures should just work. |
| Touch path | A `touchstart` / `touchmove` / `touchend` path with `{passive: false}` (and `preventDefault` where needed) is the primary mobile path. Pointer events stay for desktop / stylus; do not rely on pointer events alone inside a dialog (iOS can be flaky). `touch-action: none` on the zoom viewport. Prevent the page behind from scrolling or browser-pinch-zooming while the dialog is open. |
| Orientation | Re-fit when still at fit-scale; keep relative zoom if the reader has already pinched. |
| Desktop (~1280, pointer) | Click-to-open the same popup still. Wheel and the Zoom in / Zoom out / Reset buttons may remain as the pointer fallback. |
| Proof | Desktop WebKit at 320 / 390 / 430 with touch emulation, plus Chromium with touch / dispatched touch events, must show that a two-finger pinch increases canvas scale and a one-finger pan changes translate — **not** by clicking Zoom in. A real iPhone Safari / iOS Chrome pass is still required before calling the UI iPhone-ready or going LIVE. Desktop WebKit + emulation is not a device pass. |

---

## 3. Pages (this pack)

Same public inventory as v3: hub, HTM 00 (`htm-00.html` and the answers-open review state), and the four maps / index pages, all under `mocks-v4/`. Shared chrome: `styles.css`. Figure interaction: `figures.js` (defer-loaded only on the HTM 00 pages). Redrawn assets unchanged in content: `figures/fig1-management-structure.svg`, `fig2-professional-structure.svg`, `fig3-evaluation-matrix.svg`. The desktop dialog frame remains painted `rgba(28, 27, 24, 0.96)` so page chrome does not leak through the 880px inset gutter.

---

## 4. Information architecture (as mocked)

Unchanged from v3. Hub first-screen order: **Start with HTM 00** (CTA fully visible) then **Study summary** starting on that screen (the glance may continue below the fold) then maps, with long official extracts further down, in full. HTM 00 opens on the page title and the Study summary. Jump lists follow page order and include Study summary and Figures 1–3. Never set `display` on a child of a closed `<details>`.

---

## 5. Visual system

Unchanged from v3 (palette, Study summary frame, three voices, figure typography and caption `#236A63`, Figure 2 large-text 3:1 exception on `#3D948B`). MOCKUP badge on these designer mocks only. No official NHS logo, including inside the figure dialog.

### Figure popup chrome (v4)

- **320–430, and any coarse pointer (phone landscape included):** the bar is the official caption + **Close** (min 44×44). Zoom in / Zoom out / Reset are in the markup but `display: none`. The zoom viewport is the rest of the screen (`touch-action: none`). No “Pinch to zoom” (or similar) copy.
- **Desktop pointer, from 880px with `(hover: hover) and (pointer: fine)`:** the same bar also shows Zoom out / Zoom in / Reset as a fallback. Wheel zoom still works. The dialog is inset, with the painted `rgba(28, 27, 24, 0.96)` frame, so backdrop click can close it.

Measured first-screen chrome is unchanged from v3 (Hong Kong time checks on 2026-12-03):

- **Hub 320 / 390 / 430** (viewports 694 / 844 / 932 CSS px tall): chrome **100px**. Start with HTM 00 fully visible. CTA **Open the HTM 00 note** fully visible and 44px tall. Study summary label fully visible; the glance starts on that screen and, at 320, continues below the fold unshortened.
- **Hub 1280×800:** chrome **63px**. CTA fully visible. Study summary starts on the first screen.
- **HTM 00 320 / 390 / 430:** chrome **147px**. Title, Study summary label, and the first study paragraph fully on the first screen; the rest of the glance continues unshortened.

---

## 6. Interactions

**No JS (unchanged):** jump `<details>` on small screens; retrieval answers as a second `<details>` on the same page, default closed. Style the list only when `.jump-mobile` is `[open]`. Desktop (≥880px) uses `.jump-desktop`.

**Light JS (figures only):** `figures.js` is a small vanilla IIFE, loaded with `defer` on the HTM 00 pages, no build step, no framework.

For Jessie later, the v4 contract is the v3 contract plus:

1. The primary mobile path is **touch events** on `.figure-zoom-viewport` (`touchstart` / `touchmove` / `touchend` / `touchcancel`, `{passive: false}`, `preventDefault`). One finger pans (after the reader has zoomed, and also if they drag at fit). Two fingers pinch around the midpoint. Pointer events are used only when `pointerType` is not `"touch"`, so a finger is not handled twice.
2. While the dialog is open, `html` and `body` carry `.figure-dialog-open` (`overflow: hidden; touch-action: none; overscroll-behavior: none`). Document-level `touchmove` and Safari `gesturestart` / `gesturechange` are prevented so the page behind does not scroll or browser-pinch-zoom.
3. Zoom in / Zoom out / Reset remain in the dialog markup and keep working for pointer / desktop. CSS hides `.figure-dialog-tools` at `max-width: 879px` and at `(pointer: coarse)`, and shows them from 880px when `(hover: hover) and (pointer: fine)`.
4. Resize, `orientationchange`, and `visualViewport` resize re-fit when the reader is still at fit-scale, and keep relative zoom otherwise.
5. Close, Escape, and backdrop click (from 880px up) still work. Focus returns to the opener. `aria-modal`, labelled by the official caption.

---

## 7. Out of scope

Unchanged: no repo, no Jessie contact, no PREVIEW or LIVE, no new substance, no design of `PROPOSAL-v1-structure.md`, `SOURCES-v1.0.md`, `hub-internal.md`, or `sources/` into the public site. Map *layout* is not redesigned this pass.

---

## 8. Acceptance list

Jessie (when later handed this brief) must meet all of the following. This mock pack already follows them on **desktop Chromium** and on **desktop WebKit** (Playwright `webkit-2358`) at the widths below, including touch-emulated pinch and pan. A **real iPhone Safari or iOS Chrome** pass was **not** available for this pack — see `NOTES-for-team-v4.md`. Do not call the pack iPhone-ready. Mark WebKit **PARTIAL** only if desktop WebKit itself could not be run or failed.

1. **Widths.** Layout holds at **320, 360, 390, 430** CSS px and a desktop viewport (~1280). No horizontal overflow of the *page*. Official figures remain complete in the column; do not use inner sideways scroll as the primary view on 320–430.
2. **Browsers.** Desktop **Chrome** is required. **Desktop WebKit** at 320 / 390 / 430, including a touch-emulated pinch and pan inside the open dialog, is required in the proof for this version. **iPhone WebKit** (Safari and iOS Chrome) is required before LIVE, and is a separate pass from desktop WebKit + touch emulation. A pack that passed desktop WebKit but has not been checked on a real iPhone is **not** “iPhone-ready.”
3. **Contrast and targets.** Body and muted text meet WCAG AA (4.5:1 for small text). Figure 2 white titles on `#3D948B` meet large-text 3:1 (19px / 700). Figure 2 description ink meets 4.5:1. Controls in the header (wordmark and Back to Hub), jump nav, primary CTA, Open full figure, dialog Close, desktop zoom tools (when shown), and answers `<summary>` are at least **44×44** CSS px. Focus-visible rings are visible.
4. **Voices.** Official (HTM), Official overlay, and Practice note / 實務 stay visually unmixed. Distinguishable in grayscale. The locked left rules are not removed to satisfy a “side-tab” lint.
5. **Practice / 實務.** Traditional Chinese only in labelled practice layers, or in Beatrice’s Study summary Chinese lines inside that frame. CJK line-breaking is safe. Official wording is not translated in full.
6. **Status wording** uses Beatrice’s locked public lines only. No “Coming soon” / “即將推出.” No “thin map only”, “wave 2”, “v1 core”, “for findability”, “high-quality”, “at a glance”, “in one look”, “START HERE”, or “Pinch to zoom” as marketing or instruction on the page.
7. **Retrieval.** Questions and answers on the **same page**, answers default **collapsed**. No JS required.
8. **Registers.** Stacked entries on 320–430. Locked fields remain visible. No sideways-scrolling spreadsheet.
9. **Public site inventory** is hub + HTM 00 + the four maps / index only. `sources/`, `SOURCES-v1.0.md`, `PROPOSAL-v1-structure.md`, `hub-internal.md`, and box-local paths are absent from public HTML.
10. **Identity.** Public title is **NHS England HTM learning notes**. No official NHS logo or nhs.uk visual lockup, including inside the figure dialog. No named workplace or project. Official NHS URLs already in the locked pages may be linked; no invented citations.
11. **Badges.** Preview branch shows **PREVIEW**. These designer mocks may show **MOCKUP**. LIVE has neither. **LIVE and merge to main only after Justin’s own later OK.**
12. **Hub first screen (320 / 390 / 430).** **Start with HTM 00** and its CTA are fully visible. The **Study summary** label, and the start of Beatrice’s glance, are also on that first screen. The full glance may continue below the fold; it is not shortened.
13. **Study summary.** Short public label only, quiet frame, no left rule. Beatrice’s wording used exactly, including the public title **HTM 00 — study summary**.
14. **Figures — content.** Redrawn, not pasted official PDF art. Official section order and jump links. Official captions verbatim. Figure 2: **Trust Senior Operational Manager**; white titles, dark descriptions. Figures 1–2: no arrowheads. Figure 3: no invented colour key; word **Probability**; Effect row Insignificant … Catastrophic.
15. **Figures — in-page fit.** At 320 / 360 / 390 / 430 and ~1280, each official figure’s in-page image width equals its content column (within 2px). The whole diagram is visible without cropping and without an inner horizontal scrollbar as the primary view.
16. **Figures — popup, pinch primary on mobile.** Tapping the in-page figure or **Open full figure** opens a native fullscreen `<dialog>` of the same redrawn figure, fitted so the whole diagram is visible. On 320–430 (and on a coarse pointer, including phone landscape), **pinch and one-finger pan are the primary zoom / pan method**. Zoom in / Zoom out / Reset are **not** visible as primary chrome and do not sit on the gesture surface. A 44px **Close** remains visible. No instructional “Pinch to zoom” copy. A two-finger pinch-out must increase canvas scale; a one-finger pan must change translate. This must be proved with touch events (or an equivalent touch path), not by clicking Zoom in. Close, Escape, and a sensible backdrop close (from 880px up) still work. Focus returns to the opener.
17. **Figures — desktop pointer fallback.** At ~1280 with a fine pointer, click-to-open still works. Wheel zoom and Zoom in / Zoom out / Reset may be visible and usable as the pointer fallback.

### Self-check (contradictions)

- Zoom buttons may exist in the markup for desktop and still be hidden on a phone. That is one interaction with two presentations, not two methods fighting on a small screen.
- Hiding Zoom out / Reset on a phone does not remove a way to get back to the fitted figure: pinch in, or Close and open again (open still resets to fit).
- 44×44 Close and a compact chrome bar can both be true; this pack’s phone bar is caption + Close only (about 58px), which leaves the rest of the screen as the gesture surface.
- Complete in-page figures on 320 stay small; readable type is in the popup, now via fingers rather than zoom buttons. That matches the v3 fit lock plus this punch.
- Desktop WebKit + touch emulation passed in this pack; a real iPhone pass did not run. Acceptance item 2 does not treat those as the same thing. The pack is not called iPhone-ready. WebKit is not marked PARTIAL, because desktop WebKit ran and passed, including pinch/pan.
- “Gestures should just work” and “do not add instructional copy” are the same lock, not a gap to fill with a “Pinch to zoom” hint.
- MOCKUP (this pack) and PREVIEW (later Jessie branch) are different badges.
- Official extracts that themselves say “comprehensive” are kept; that is not a tone-punch violation.
- The locked Official / Practice left rules may trip an Impeccable “side-tab” warning. The lock wins.
- Light JS is required for the figure popup; jump and retrieval must still work with JS disabled.
- Backdrop close remains unavailable on an edge-to-edge 320 overlay; Close and Escape are the close methods there. From 880px up, the painted inset frame still allows a backdrop click.

---

## 9. Next step

Celine reviews this pack and reports to Sua. If Justin is happy (or sends one punch list), the next step is a new brief version if needed, then Jessie on a preview branch of `justinksw/htm-notes` once that repo exists. A real iPhone Safari / iOS Chrome pass — including pinch and pan inside the open dialog — should be part of that preview proof. LIVE only after Justin’s later OK.

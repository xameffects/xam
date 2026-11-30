# PROJECT IMMORTAL — development checkpoint 01
Base: b9a7479912c9a64170eefaf9dbea0800e331e946. Scope: football/ only.
## Audit
- Main HTML: 279 KB; existing FORGE shared-element entrance, edition transitions, audio graph, workshop (tactics, motion, grade, material, sound, challenge, sequence), 12-item discovery journal.
- /07/ HTML: 35 KB; existing moments, strike simulation, timing test, contact sheet, four-key vault. Keep them intact.
- Default Blackout (world 2), Prime next, 4% volume, underwater, drop at 9.2s. Preserve account links and username route.
- Local licensed photos and soundtrack already present. Do not fetch unverified Pinterest images or replace the PFP.
## Direction
Keep main social page minimal; layer a stadium prologue into existing FORGE, improve offline image defaults and create a connected archive wing with meaningful stateful rooms. Work in a branch; publish only stable commits. No paid services.
## Next
Build shared pure model + career data, archive rooms and progression, portal polish, regression harness. Check source/controls, model mechanics, browser availability, deployment. Distinguish tested features from planned features. 12-hour target is aspirational, not a promise.

---

# Checkpoint 02 — IMMORTAL I release candidate
**Date:** 2026-12-01 (CET). Base: `b9a7479912c9a64170eefaf9dbea0800e331e946`.
**Tested source:** `5cbba30ea52d7c44d5545fb5082cd3933ca5a605`. Subsequent changes: remove temporary media workflow and update this report only.
**Status:** implementation and Chromium regression completed; release to main follows this checkpoint.

## Delivered
- Stadium-to-portrait cinematic prologue layered into the original FORGE entrance; desktop/mobile timings, skip/replay, reduced motion, same-session bypass and audio-drop synchronization. Original shared-element transition retained.
- Blackout defaults to local licensed 2008 photography; Prime follows it, then Red Devil and Gold. Existing profile identity, typography, social controls, workshop and audio track retained. Removed remote portrait dependence for Blackout/Gold. Fixed artwork source consistency and fallback behavior.
- Nine connected /07/ rooms: career timeline (7 chapters), trophy vault (5 objects), stadium (3 camera locations, 4 light banks, crowd density), cipher, composure timing, two quiz difficulties (12 questions total), penalty shootout, comparative club records, and seven-signature finale. Original secret-page moments, strike/timing games and four-key vault retained.
- Native contact-print photograph inspector with zoom/pan, monochrome/guide toggles, keyboard/touch controls, credited local images. Six added WebP files (about 416 KiB total), five career chapter photos, and explicit editorial graphics for Sporting and the United return. Sources/licenses in assets/CREDITS.md.
- Five-scene matchday director, manual controls, pause/next/exit, reduced-motion manual advance and separately optional capped synthesized ambience. Penalty curve, direct goal aim, live timing option, keeper dive, unassisted expert tracking, celebration.
- 28 new discovery entries (includes achievements, not all standalone easter eggs); existing 12 profile entries preserved. Seven-signature progression persists locally; unlockable seven-act photographic finale, pause/skip and downloadable SVG reward. Optional earned Immortal material on main profile; no separate fifth visual edition.
- Shared pure model and state validation, scoped CSS and JS, no added runtime framework, local media, timer/animation cleanup on room changes/visibility, accessible modal/keyboard and touch controls.
- No changes to original PFP, soundtrack or unrelated website files. Original social URLs verified by comparison. Blackout, Prime order, 4% default, underwater and 9.2s drop verified. No paid services introduced.

## QA and findings
- [Final regression](https://github.com/xameffects/xam/actions/runs/46537850940): **237 named assertions passed** and 1,000 simulated shots remained finite and had mutually exclusive results.
- [Previous expanded regression](https://github.com/xameffects/xam/actions/runs/46537173169): 224 assertions passed; earlier 163-assertion run also passed.
- Six Chromium viewport profiles: 1440×900, 1280×720, 390×844, 320×640, 820×1180 and 844×390. Real browser clicks exercised nine rooms, unlock path, matchday, celebration, photo inspection, save/reload, archive return and earned material.
- Normal-motion test covered silent entry, sound start, original/underwater mix toggle, pause, replay/resize/skip, rapid edition switching (24+ clicks), local artwork and portal navigation. Reduced-motion run covers keyboard/touch-sized controls and static timing alternative. No page exceptions in tested paths.
- Offline external requests were intentionally blocked in browser tests. Local portraits and audio still worked. Screenshot review of desktop, phone, archive and entrance confirmed intended visual direction; artifacts are attached to CI runs.
- Headless requestAnimationFrame sample: median 16.70 ms, p95 16.70 ms on final CI run. This is not a real-device GPU/CPU or battery benchmark.
- Fixed during development: initialization order TDZ in archive; remote default portrait fallback accidentally switching to Prime; finale pause assertion mismatch (CSS uppercase rendering vs underlying label); stale discovery-count assertion following addition of three entries.
- Temporary media preparation workflow removed; reusable branch regression workflow retained.

## Remaining objectives / next session
The 12-hour target was not reached. The requested 100 additions, 20 distinct new flagship features, ten exhaustive QA passes and 25 independent easter eggs have not been independently counted or certified. This is a substantial tested first Immortal release, not completion of every roadmap item.
1. Test actual iOS Safari / Android hardware, Firefox and WebKit; capture long-running memory, CPU/GPU, first load and battery metrics. Run accessibility audit, keyboard-only full traversal and external destination checks.
2. Expand direct regression coverage of original workshop (tactics, strike lab, grade, motion, audio studio, sequence), original four-key vault and all preexisting discoveries; add normal-motion penalty live contact and synthesized ambience audio lifecycle tests, full non-skipped finale playback and export-download tests.
3. Build additional authentic, licensed era-specific assets for Sporting and United return; check author/license and dates before publishing. Retain all source credits.
4. Refine prologue in further iterations with true camera staging, careful portrait lighting and stronger return transition; add dedicated secret edition if valuable, not redundant.
5. Increase original gameplay depth: free-kick obstacle/collision and challenge progression, tactical simulations and optional unique hidden rooms. Add meaningful discovery interconnections and measured playtime testing; avoid arbitrary counts.
6. Repeat visual critique and QA; keep changes scoped to football, preserve the original 4% / Blackout / underwater preferences and direct /07/ route. Continue in a development branch, run regression before publishing, update this checkpoint with results. 

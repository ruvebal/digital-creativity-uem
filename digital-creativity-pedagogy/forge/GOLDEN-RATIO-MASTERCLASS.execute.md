# EXECUTE — Golden ratio master class

**Forge:** [`GOLDEN-RATIO-MASTERCLASS-FORGE.mdc`](./GOLDEN-RATIO-MASTERCLASS-FORGE.mdc)
**Date:** 2026-12-17
**Branch:** `codex/golden-ratio-masterclass-2026-12-17`
**Status:** locally forged and projection-checked; professor release and TTOD quote acceptance remain separate decisions.

## Outputs

- EN lesson: `docs/lessons/en/master-lectures/golden-ratio/index.md` — short paragraphs and image-led explanations for a 15-year-old beginner.
- Student deck: `docs/tracks/en/uem/2627-ml/golden-ratio/` — 20 slides, including four Tao inter-idea slides and exactly two portfolio-bound Lab tasks.
- Reproducible source: `forge/golden-ratio-artwork/build.mjs`; 11 content-addressed SVG+PNG pairs, public `figcaption-data.json` and `current.json`, private `proof.json`.
- Existing I.7 Mercadé portrait reused; a public-domain LACMA fashion plate was recovered through the Profield media index and a CC0 sunflower was added from Commons. `golden-ratio-artwork/MEDIA-SOURCES.md` records provenance and rights. The media-embed-forger figure convention was applied.
- Four *Tao of the Golden Ratio* quotes staged through the TTOD bridge under `~/src/.cursor/skills/ttod-bridge/pending/`; **not** merged into `~/src/ttod/ttod.yml`. They are labelled studio proposals in the lesson/deck.

## Research route

1. Checked the official 2026–27 CD I PDF and guía JSON; the lesson is a transversal supplement to I.7, with no new official hours.
2. Read Profield fashion-composition and 2D craft research as teaching-route leads, not public citations.
3. Ran scoped Athanor searches and recorded similarity/source/node/page pointers in [`../grounding/golden-ratio/ATHANOR-AHMES-RECEIPT.md`](../grounding/golden-ratio/ATHANOR-AHMES-RECEIPT.md). Injected missing plant and Pacioli vaults and searched again.
4. Repaired two Ahmes bibliography gaps from PDF title/copyright evidence through `ahmes enrich --meta-curated` (dry run, then apply). The Lidwell and Prusinkiewicz/Lindenmayer nodes now resolve evaluator-safe. Printed p. 102 in the plant PDF corresponds to PDF p. 109.
5. Used `visual-forger` 1.3.0 imagine/diagram grammar: paper/ink/measure accent, short 400/500 labels, formula-led diagrams and SVG+PNG export. Rendered and inspected a six-image contact sheet. Applied `media-embed-forger` to figure semantics and attribution.
6. Used `ttod-bridge` search and proposal methods; TTOD strict validation reports 0 errors, 0 warnings.

## Verification

- Asset source can regenerate ten identical hashed SVGs and PNGs; public index maps every teaching concept to its current delivery path.
- `npm run build`: 30 decks validated with 0 errors; Jekyll, publication safety, citation conformance and NM allocation gates passed. The validator retains 191 pre-existing rights/cache warnings across the repository.
- `DECK_LAYOUT_ONLY=/master-lectures/golden-ratio/ npm run test:browser -- --sizes=1280x720,1920x1080,1024x768`: 74 slide and print views, 0 failures. Full-slide figure captions count as captions; the two Lab timers remain in the viewport.
- Eleven public figure records resolve to the generated SVG and PNG assets; the two recovered images have a separate rights receipt. All deck image paths exist in `_site`.

## Visual correction · 2026-12-17

- Added the missing pre-rendered deck include and `data-base-url`; this removes literal `**` emphasis markers from the live deck.
- Corrected the split bar to exact proportional lengths and traced golden/thirds guides numerically on a real LACMA fashion plate. Replaced the circle crop placeholders; corrected the 62/38 page diagram after margins and gutter.
- Added source photographs with public source and licence attribution; see `golden-ratio-artwork/MEDIA-SOURCES.md`.

## Cover and reading link · 2026-12-17

- Added the requested Wikipedia reading link to the lesson. Used the specified `GoldenSquare 6` Commons file intact in a title-and-image cover; attributed Zilverspreeuw and marked the cover adaptation CC BY-SA 4.0. Source and licence receipt: `golden-ratio-artwork/MEDIA-SOURCES.md`.

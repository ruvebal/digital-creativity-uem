# Golden ratio · discovery and citation receipt

Date: 2026-12-16. Scope: `project_slug=profield-digital-creativity`, `library=scholar`. Athanor is discovery only; student citations are from Ahmes nodes.

## Athanor discovery

Command: `athanor search '<query>' --project-slug profield-digital-creativity --library scholar --top-k 30`. Similarities below are retrieval scores, not claim confidence.

| Query | Similarity | Source coat · node · PDF page | Use |
| --- | ---: | --- | --- |
| `Fibonacci composition golden ratio weak aesthetic preference` | .797 | Lidwell `2d1a2580` · `93323346-201c-5ca3-a567-b4bef3df60a2` · 96 | Neighbour ratios approach φ. |
| same query | .741 | Lidwell `2d1a2580` · `827ae329-1cb8-5773-b9d7-af026e0b12ac` · 121 | Weak evidence for universal aesthetic preference; keep other design aims. |
| same query | .657 | Prusinkiewicz/Lindenmayer `18843e8f` · `bc78cc59-be30-5d91-a137-a174e4473bbe` · 106 | Mathematical relationship in phyllotaxis. |
| `flower head parastichies 34 55 sunflower golden angle Vogel` | .635 | Prusinkiewicz/Lindenmayer `18843e8f` · `7a71c3e0-9742-5edf-91d1-beeeb5c06946` · 109 (printed 102) | Counted sunflower parastichies and field-of-attention limit. |
| `Divina proportione Luca Pacioli proportion` | .851 | Pacioli/Winterberg `52954462` · `78265f6f-d695-5d53-b8f1-240130a2859b` · 1 | Documented title/treatise. |
| same query | .694 | Pacioli/Winterberg `52954462` · `921f38a8-7db5-586d-af06-0c5367c5ca9a` · 51 | Historical text on dividing a line in extreme/mean proportion. |

Before the 2026-12-16 refresh, the plant and Pacioli vaults were not returned in the scoped index. `athanor inject` completed for both: plant `18843e8f`, 1,789 nodes (1,627 embedded); Pacioli `52954462`, 2,118 nodes (2,070 embedded). Search then returned the pointers above. The Lidwell vault was already indexed.

## Ahmes bibliography repair

Curated metadata records: [`lidwell-curated.json`](lidwell-curated.json) and [`plant-curated.json`](plant-curated.json). Both were checked against the vault PDF title/copyright pages and publisher/author records before `ahmes enrich --meta-curated` dry run, then applied.

- Lidwell, Holden and Butler: PDF title page names all three; copyright page says 2015 Rockport Publishers and lists ISBN 978-1-63159-040-5. Six metadata changes applied. `ahmes query --cite … --require-evaluator-safe` now returns `(Lidwell 2015, 96)` and `(Lidwell 2015, 121)`.
- Prusinkiewicz and Lindenmayer: PDF title page names both. PDF p. 2 says the consulted file is a 2004 electronic version of the 1990 Springer-Verlag book. Six metadata changes applied, replacing a corrupted title and removing false editor strings. The node resolves `(Prusinkiewicz 2004, 109)`, evaluator-safe. PDF page 109 carries **printed page 102**, so the lesson uses `(Prusinkiewicz and Lindenmayer 2004, 102)` with that explicit page basis.
- Pacioli/Winterberg already resolved evaluator-safe; p. 1 title node and p. 51 proportional-division node checked.

## Public claim boundary

The lesson cites only these resolved sources. It treats the sunflower SVG as a model; it does not claim that every natural form follows φ. The portrait is a crop comparison, not a claim about Mercadé's historical intent. Profield's fashion-composition and 2D craft runs remain pedagogy routing, not published citations.

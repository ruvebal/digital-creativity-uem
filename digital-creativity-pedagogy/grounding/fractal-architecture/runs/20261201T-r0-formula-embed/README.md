# R0: formula visibility, run 2026-12-01 (fractal-architect retrospective)

**Owner go-ahead:** 2026-12-01 ("Yes, after SX4").

**Command:** Athanor's supported backfill, `athanor embed --missing --project-slug <slug> -L scholar`, at commits
`d675911` to `be82eda` (Phase H follow-ups F1–F5). Each project was run twice.

| Project | Run 1 | Run 2 (gate) |
| --- | --- | --- |
| `profield-formula-driven-visual-systems` | 6,134 selected, **6,134 embedded, 0 failed**, 8 garbled skipped | **0 selected**, 8 skipped |
| `mondrian-project` | 16 selected, **16 embedded, 0 failed** | **0 selected** |

**The gate:** "a probe query returns a formula node".
- **Met on the formula-phrased search.** `athanor search "D = lim log N(S) / log(1/S) box counting dimension formula"`
  on `mondrian-project` returns Bountis eq. (9) (`D = lim_{S→0} log N(S) / log(S⁻¹)`, PDF p.10) at rank 2, similarity
  0.755, and eq. (12) at rank 3.
- **The prose-phrased consensus probe** (`probe/`) returns the Bountis text nodes: Algorithm 1 on p.12, §6 on p.10.
- **Note:** Athanor's `#page=N` locator is a 0-based page index (PDF page = N + 1).

**Files:** `r0.log`, `audit-before-*.json` and `audit-after-*.json`, `embed-run*-*.json`, `probe/`.

**Next:** R1 (rescan the grammar gaps: packing, stochastic growth, dimension) and R2 (the Bountis AFEL pass), both
read-only.

# Request to the Profield development team

**Target implementation:** `/Users/ruvebal/src/profield`
**Requesting repository:** `digital-creativity-uem`
**Upstream plan:** `/Users/ruvebal/src/profield/docs/DEV_PLAN/MEDIA-PROSPECTOR/` (phases MP0–MP5)
**Consumers:** the instructor-facing session prompts in `digital-creativity-pedagogy/forge/session-prompts/`,
the student decks (`STUDENT-SLIDESHOW-FORGE.mdc`), and lesson placeholders (`MEDIA-PLACEHOLDER-CONTRACT.md`)
**Priority:** teaching-pack infrastructure, read-only discovery first

## 0. Status (audited 2026-12-13)

This began as a request; the tool now exists. Evidence held in this repository:

| Evidence | Where |
| --- | --- |
| CLI `profield media-prospect` (`--course --unit --field --subfield --media-type --providers --max-results --no-llm`) | `IMAGE-ONTOLOGY-MEDIA-PROSPECTOR-REQUEST.md`, `dignity/start_research.py` |
| Manifests `schema_version: media-manifest-v1`, `engine_version: 0.1.0`, plus a per-run `audit.jsonl` and `rejected.json` | `dignity/profield/images/media-prospector/I.1/dignity-0{1,2,3}/` |
| Unit runs under `~/src/profield/runs/media-prospector/<UNIT>/<RUN>/manifest.json` | `MEDIA-SEARCH-RECEIPT-I.3-I.4-2026-09-22.md`, `DEV_PLAN/VOLUME-DEPTH-SERIES/PHASE-V3.md` |
| Human-accepted MP5 packs | `docs/_data/media-packs/ml-vd-{a,b}-volume-depth.yml` |
| Repo-side rights gate and deck binding | `scripts/rehydrate-student-media.mjs`, `scripts/lib/media-rules.mjs` (`npm run media:rehydrate`, run in `prebuild`) |

What follows is the contract the implementation is held to. Where shipped
behaviour and this contract differ, §10 lists the open gap. Do not treat this
file as an install guide for Profield. The upstream DEV_PLAN is authoritative
for how it is built; this file is authoritative for what this repository will accept.

## 1. Goal

Please implement a **Media Prospector** for Creación Digital I and II. Given a
course, unit, field, and subfield, it should discover legally reusable or
legally embeddable images, videos, diagrams, and graphics, then return a small
ranked media pack classified in two independent ways:

1. **Studio semantics:** what the asset is useful for in a 2-hour class
   (exemplar, counterexample, process demonstration, historical context,
   audience experience, object, interface graphic, or process trace).
2. **Licence conformance:** whether the repository may embed, download, crop,
   transform, remix, or publish the asset under the terms actually evidenced by
   the canonical source.

The tool must return evidence and uncertainty, not just a URL or a similarity
score. A search-result thumbnail, social preview, or inferred licence is never
enough for a conforming result.

## 2. Initial field/subfield vocabulary

Use this controlled vocabulary as the first taxonomy. It maps directly to the
official CONTENIDOS anchors; it does not replace them.

| Unit | Field | Subfield(s) |
| --- | --- | --- |
| I.1 | fashion image | image practices, circulation, editorial/commercial boundary |
| I.2 | digital drawing | 2D fashion sketching, vector/raster craft, line and path |
| I.3 | colour imaging | bitmap sampling, colour/display, contrast and accessibility |
| I.4 | image effects | compositing, masking, material and motion effects |
| I.5 | 3D form | 2D-to-3D representation, orthographic views, spatial visualization |
| I.6 | fashion volume | drape, fold, material, analogue/digital prototyping |
| I.7 | fashion design research | visual references, archives, composition, provenance |
| I.8 | animated image | keyframes, stop-motion, loops, fashion motion |
| I.9 | digital still life | fashion objects, light, material, scale, composition |
| II.1 | fashion retouching | non-destructive edit, appearance, material, disclosure |
| II.2 | avatar design | embodiment, identity fiction, pose, garment, authorship |
| II.3 | digital fashion experience | exhibition tour, object view, close-up, interaction |
| II.4 | fashion video | fashion film, branded content, storyboard, edit, export |
| II.5 | portfolio publishing | case study, responsive IA, accessibility, authorship |
| II.6 | fashion extended reality | AR layer, hologram-like display, trigger, audience response |

The `field` and `subfield` values in this table are the canonical query keys
(the I.1 dignity manifests use them verbatim). The `## Media prospector request` line in
each session prompt is a free-text search hint written before this vocabulary
settled. Its `field=` and `subfield=` wording differs (for example I.1 writes
`fashion image studies`, I.3 writes `colour and bitmap imaging`). Map it to this
table and pass the prompt wording only as `search_text`; never use it as the
`field` key.

**Units outside this table.** The query also accepts unit keys that sit outside
the fifteen CONTENIDOS units. These do not change the taxonomy above:

- `I.0`: the image-ontology masterclass; vocabulary and extra classifiers in
  `IMAGE-ONTOLOGY-MEDIA-PROSPECTOR-REQUEST.md`.
- `ML-*`: the master-lecture keys from `docs/_data/tracks.yml`, such as
  `ML-VD-A` and `ML-VD-B`, which already have accepted packs. Each master
  lecture states its own field/subfield in its DEV_PLAN phase.

## 3. Studio-semantics classifier

Return one primary and up to two secondary labels from this enum:

```text
exemplar              a useful model to inspect against a stated criterion
counterexample        a visible failure or tension to diagnose, never ridicule
process_demonstration a sequence in which a decision or transformation is visible
historical_context    a dated artefact or practice used to establish context
audience_experience   an interaction/tour/display viewed from the audience side
object                 a garment, image, material, or artefact to observe closely
interface_graphic      IA, flow, layer stack, timeline, palette, or interaction map
process_trace          a student/professional record of revisions, credits, or export
```

Classification must include a short rationale tied to the requested subfield,
for example: `process_demonstration because the clip exposes the analogue →
digital handoff and the requested lesson is I.6 volume`. A visually attractive
asset with no teachable observation is not an exemplar by default.

The session prompts and `SESSION-PROMPT-FORGE.mdc` §C use informal labels.
Normalise them to the enum before querying:

| Prompt wording | Enum value |
| --- | --- |
| `historical context`, `genre exemplar` | `historical_context`, `exemplar` |
| `process demonstration`, `technical demonstration`, `breakdown`, `process walkthrough`, `process comparison`, `demonstration` | `process_demonstration` |
| `failure` | `counterexample` |
| `archive object`, `reference` | `object` (add `historical_context` when dated) |
| `research process` | `process_trace` |
| `audience experience`, `interface graphic` | `audience_experience`, `interface_graphic` |

A label not in this table is a forge error in the prompt, not a new enum value.

## 4. Licence classifier

Do not use a language model to guess rights. Extract the rights statement from
the canonical provider page, preserve a quote or machine-readable field, and
record retrieval date. Return one of:

```text
conforming_public       public domain or CC0; repository use allowed as stated
conforming_attribution   CC BY / equivalent; credit line required
conforming_sharealike    CC BY-SA / equivalent; derivative terms must be preserved
embed_only               player/embed permitted, but download or local remix is not cleared
conditional               use needs a named action, permission, model release, or review
reject_unknown            missing, contradictory, or non-canonical rights evidence
reject_incompatible      terms conflict with repository/publication intent
```

Default repository preference is `conforming_public`, `conforming_attribution`,
or `conforming_sharealike`. `embed_only` may appear in an instructor brief but
must not be copied into local assets. `conditional`, `reject_unknown`, and
`reject_incompatible` are never emitted as ready-to-publish media.

The classifier must distinguish at least:

- asset licence versus platform terms;
- attribution requirement versus share-alike requirement;
- non-commercial or no-derivatives restrictions;
- model/property/privacy rights;
- permission to crop, subtitle, transcode, remix, or download;
- expiry, regional, or collection-specific restrictions;
- **EU copyright term (life + 70).** This site is published from Spain.
  "Public domain" on a US provider page (Commons, Internet Archive, LoC) is
  not `conforming_public` here unless the author's death year places the
  work outside the EU term, or the source states an EU-valid basis
  (`PD-old-70`, `PD-EU`, CC0, PDM). A death year that leaves the EU term
  running downgrades the record to `conditional`.

The repo-side gate enforces this regardless of the upstream class.
`scripts/lib/media-rules.mjs` (`rightsVerdict`) accepts only `PD-old-70`,
`PD-EU`, `CC0`, `PDM`, `CC-BY-3.0`, `CC-BY-4.0`, `CC-BY-SA-3.0`, and
`CC-BY-SA-4.0`. It also requires author, canonical source URL,
`eu_term_ok: true` with a death year or a stated reason, and no review tag in
the title. Emit `spdx` (or an equivalent licence token) together with
`author_death_year` and `eu_term_reason`, so the record can pass that gate
without hand repair. `spdx: null` on a `conforming_public` record (as in the
I.1 dignity manifests) cannot pass it.

## 5. Result contract (`media-manifest-v1`)

Return a versioned JSON manifest; do not write directly into the teaching repo.
The envelope as shipped:

```json
{
  "schema_version": "media-manifest-v1",
  "manifest_id": "run or collection id",
  "unit_id": "II.4",
  "course": "CD II",
  "field": "fashion video",
  "subfield": "fashion film, storyboard, edit, export",
  "query": {"media_type": "video", "semantics": [], "language": null,
            "duration_max": null, "licence_actions": [], "slot": null,
            "max_results": 8, "collection": null, "search_text": "free-text hint"},
  "generated_at": "ISO-8601 UTC",
  "engine_version": "0.1.0",
  "assets": [],
  "rejected": []
}
```

Each run directory also carries `audit.jsonl` (one line per provider request:
`ts`, `adapter`, `adapter_version`, `canonical_source_url`, `http_status`,
`retrieval_date`) and `rejected.json`. One `assets[]` record:

```json
{
  "asset_id": "provider:stable-id",
  "media_type": "video|image|graphic",
  "media_slot_id": "II.4.video.consent-before-cuts or null",
  "unit_id": "II.4",
  "field": "fashion video",
  "subfield": "fashion film, storyboard, edit, export",
  "studio_semantics": ["process_demonstration", "exemplar"],
  "semantic_rationale": "The clip exposes brief-to-edit decisions.",
  "canonical_source_url": "https://canonical.example/item",
  "asset_url": "https://canonical.example/file-or-player",
  "creator": "Verified creator or organization",
  "date": "creation/publication date of the work, or null",
  "rights": {
    "class": "conforming_attribution",
    "spdx": "CC-BY-4.0",
    "source_statement": "Verbatim short rights statement",
    "retrieved_at": "2026-08-29",
    "actions": {"embed": true, "download": true, "crop": true, "remix": true,
                "subtitle": true, "transcode": true},
    "credit_line": "Creator — title — source — licence",
    "author_death_year": "integer or null",
    "eu_term_reason": "short basis, or empty"
  },
  "accessibility": {
    "captions": true,
    "transcript": true,
    "alt_text": "Required short description",
    "static_fallback": "Required for video/AR/animation"
  },
  "provenance": {"adapter": "provider-name", "source_hash": "optional"},
  "confidence": {"semantic": 0.0, "rights": 0.0},
  "review": {"status": "needs_human_review", "notes": [],
             "accepted_at": null, "accepted_by": null}
}
```

`date` means the date of the work. A provider upload or revision timestamp is
not a work date. The I.1 dignity manifests currently emit the Commons upload
time here (§10). `author_death_year` and `eu_term_reason` are requested
additions (§4); they are not yet in v1.

`source_hash` is an integrity aid, not an Ahmes or curriculum identifier. Do
not return local paths, private corpus IDs, or internal retrieval metadata to a
student-facing build. Profield run IDs may sit in unpublished review data and
in `docs/_data/media-packs/*.yml` (the `profield_run_id` field), but no layout,
deck, or lesson may render them. `npm run verify:publication` blocks
`profield/runs` paths in `_site`; it does not yet match bare run IDs.

## 6. Discovery and verification pipeline

1. Accept `course`, `unit_id`, `field`, `subfield`, `media_type`, desired
   semantics, language, duration, and licence actions.
2. Search only approved provider adapters and retain the provider’s canonical
   item page.
3. Canonicalize creator, title, date, asset URL, and rights statement.
4. Reject thumbnail-only and duplicate records before semantic ranking.
5. Classify studio semantics from the asset and its context; include rationale.
6. Resolve rights from the canonical rights page; never infer from filename,
   search rank, or “educational use” language.
7. Test accessibility fields and request a transcript/static fallback where
   missing.
8. Rank first by rights confidence and semantic fit, then by technical quality.
9. Mark every record `needs_human_review` until a teacher accepts the pack.
   Acceptance is recorded upstream in
   `runs/media-prospector/review-state.json` (`status: accepted` plus
   `assignments[]` of `project_id` and `unit_id`). Named collections
   (`runs/media-prospector/collections/*.json`) are editorial snapshots, not
   acceptance.
10. Export the manifest for review. Only an explicit repo-side step may bring
    approved metadata into this repository, and there are two routes:
    - **Lesson/ML packs (MP5):** an accepted row is imported to
      `docs/_data/media-packs/<pack>.yml` and matched by `media_slot_id`
      (`MEDIA-PLACEHOLDER-CONTRACT.md` § Swap-in).
    - **Student decks:** `npm run media:rehydrate` reads `review-state.json`
      and `excellence/curation/autopilot-assets.json` (read-only). It binds only
      the `asset_id` a slide names, runs the §4 rights gate, caches renditions
      in `docs/assets/images/deck-media/`, and copies public-safe fields into
      the deck's `content.json`. A slide whose asset fails falls back to a
      diagram. It never ranks assets onto slides (PHASE-EX4).

## 7. Integration with these session prompts

`SESSION-PROMPT-FORGE.mdc` §C defines the media brief as three cards per
session: one video card, one still-image card (2–3 images), and one
explanatory-graphic card. These map to the `media_role` values `video`,
`still`, and `graphic` in `MEDIA-PLACEHOLDER-CONTRACT.md`. Each prompt's
`## Media prospector request` line carries only the search hint (§2, §3); the
card shape lives in the forge. The acceptance UI/CLI should let the instructor
filter by:

```text
unit_id + studio_semantics + licence.class + media_type + duration + language
```

The selected pack must provide a credit block, transcript/alt text, static
fallback, and a “why this is here” sentence. The prompt author can then place
that block in the instructor guide or a gated lesson include.

Graphics generated by this course should be generated from the lesson’s
structured concept data and carry alt text; graphics sourced externally follow
the same rights classifier as images. No artwork may contain Ahmes, Athanor,
DevIAC, node IDs, extraction paths, or resolver states.

## 8. Safety and legal boundaries

- Crawl rate-limit and respect robots/provider terms; keep a provider audit log.
- Do not crawl behind authentication or bypass access controls.
- Do not retain faces, voices, student work, or personal data unless a separate
  approved workflow explicitly requires it.
- Do not treat “fair use,” “educational,” or “found online” as an automatic
  licence classification; escalate it to `conditional`.
- Preserve the original rights statement and retrieval date with every accepted
  record.
- No asset becomes a research stimulus or public exhibition object merely by
  being found; research and exhibition consent remain separate gates.

## 9. Acceptance tests

The implementation is ready for this repository when it can demonstrate each
test below. A test passes only on a named artefact: a manifest, a fixture, or
an upstream test ID. A narrative claim does not count. The status column says
what this repository can see as of 2026-12-13. "Not evidenced here" means no
artefact in this repository shows the test; it may pass upstream.

| # | Test | Pass condition | Status here |
| --- | --- | --- | --- |
| 1 | `II.4 / fashion video / process_demonstration` query | `assets[]` ≥ 1 with a `conforming_*` class **and** ≥ 1 record in `rejected[]` or `conditional`, each with a reason | Not evidenced here. No II.4 or video manifest in repo |
| 2 | Thumbnail-only result | Lands in `rejected[]` with a reason; never in `assets[]` | Not evidenced here |
| 3 | CC BY image | `rights.class = conforming_attribution`, `spdx` set, `credit_line` names creator, title, source and licence, `actions.crop = true` | **Failing**: the one `conforming_attribution` record in the I.1 dignity runs has `spdx: null` |
| 4 | Embed-only video | `rights.class = embed_only`, `actions.download = false`, `actions.remix = false`; never cached into `docs/assets/` | Not evidenced here |
| 5 | Contradictory rights metadata | Downgraded to `reject_unknown` with both statements preserved | Not evidenced upstream. The repo gate does catch one case: a death year that contradicts a PD claim (`media-rules.mjs`) |
| 6 | No transcript / static fallback / alt text | `review.notes` names each missing field; status stays `needs_human_review` | Evidenced: I.1 dignity manifests (`accessibility: missing …` notes) |
| 7 | Same asset in two unit queries | One `asset_id`, two unit assignments; no duplicate record | Repo side only: rehydrate deduplicates by `asset_id`. Upstream not evidenced |
| 8 | Export hygiene | No local paths, private corpus IDs, or student data in any manifest; no run ID rendered in `_site` | Evidenced for the I.1 dignity manifests (no `/Users/` paths); `_site` check covers paths, not bare run IDs (§5) |
| 9 | Human acceptance before integration | Nothing reaches `docs/` without `review-state.json` `accepted` + assignment, or `review.accepted_by` in an MP5 pack | Evidenced: `media-packs/ml-vd-*.yml` carry `accepted_by`/`accepted_at`; rehydrate refuses unaccepted IDs |
| 10 | Reproducible audit | `audit.jsonl` per run with `retrieval_date` and `adapter_version` | Evidenced: I.1 dignity runs |
| 11 | EU term | A US-"public domain" work whose author died fewer than 70 years ago is not `conforming_public` | Not upstream; enforced only by repo gate (§4) |
| 12 | Work date | `date` is the work's date, not the provider upload time | **Failing**: most I.1 dignity records carry Commons upload timestamps |

The schema/fixture step requested in the first version is superseded by the
shipped `media-manifest-v1` (§5). Further schema changes need a version bump
(`media-manifest-v2`) so that `rehydrate-student-media.mjs` can branch on it.

## 10. Open gaps (audit 2026-12-13)

1. **Rights class without a licence token.** Every I.1 dignity record has
   `spdx: null`, including the CC BY one. Such records cannot pass `rightsVerdict` (§4). Emit an SPDX-like token plus
   `author_death_year` and `eu_term_reason`.
2. **Work date.** In 18 of 21 I.1 dignity records, `date` holds the provider
   upload timestamp (test 12).
3. **Semantic rationale.** The I.1 dignity records have
   `semantic_rationale: null` with `confidence.semantic: 0.1`. §3 requires a
   rationale for every label; a null rationale should keep the record out of
   any accepted pack.
4. **Two integration routes.** MP5 YAML packs (`docs/_data/media-packs/`) are
   not read by any layout or script today; decks bind through
   `review-state.json` and `autopilot-assets.json`. `STUDENT-SLIDESHOW-FORGE.mdc`
   still describes rank-driven assignment, which `rehydrate-student-media.mjs`
   no longer does (PHASE-EX4). Reconcile that forge text separately.
5. **Prompt vocabulary drift.** The session-prompt hints and the
   `SESSION-PROMPT-FORGE.mdc` still-image labels differ from §2 and §3; the
   alias table in §3 is the bridge until the prompts are re-forged.
6. **Rehydrate scope.** `DECK_ROOTS` defaults to `2627-dci`, `2627-ml`,
   `2627-nm`. CD II decks (`docs/tracks/en/uem/2627-dcii`) will not be
   rehydrated unless `DECK_ROOTS` is set. That is harmless today, because the
   only CD II deck is legacy and has no media, but it will matter once one is forged.
7. **Coverage.** The repo has evidence of runs for I.1, I.3, I.4 and the
   volume-depth master lectures only. There are no video runs, so the
   embed-only and transcript paths (tests 1, 4) are untested.

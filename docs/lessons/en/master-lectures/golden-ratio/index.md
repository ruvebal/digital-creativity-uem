---
layout: lesson
title: 'Master Lecture · The golden ratio: from idea to image'
title_es: 'Master Lecture · La proporción áurea: de la idea a la imagen'
slug: golden-ratio
date: 2026-12-16
author: 'Rubén Vega Balbás, PhD'
lang: en
permalink: /lessons/en/master-lectures/golden-ratio/
description: 'See the golden ratio, try it on a fashion image and an assignment page, then decide when it helps.'
status: pilot
tags: [master-lecture, composition, golden-ratio, fashion-image, digital-creativity]
master_idea: 'A ratio is a tool for arranging an image, not a rule for beauty.'
practice_anchor: 'Compare three crops; make and revise one assignment page.'
deck_url: /master-lectures/golden-ratio/
references: [lidwell-2015, pacioli-1889, prusinkiewicz-lindenmayer-2004]
---

{% if site.publication.publish_internal_metadata %}
<!-- curriculum-internal:
forge: digital-creativity-pedagogy/forge/GOLDEN-RATIO-MASTERCLASS-FORGE.mdc
unit_id: ML-GR; teaching connection: CD I I.7; not a new official unit or hour allocation
forged: 2026-12-16; authoring: Codex-assisted draft + visual-forger 1.3.0 imagine/diagram + media-embed-forger image/rights convention + TTOD bridge proposals; lesson-scribe not invoked; vault_refs_n: 3 evaluator-safe
PROVENANCE_LINE: claim=ML-GR.pacioli-history; status=VERIFIED; source={coat=52954462; node=78265f6f-d695-5d53-b8f1-240130a2859b; pdf_seq=1}; public="(Pacioli 1889, 1)"; evaluator_safe=yes
PROVENANCE_LINE: claim=ML-GR.fibonacci-approach; status=VERIFIED; source={coat=2d1a2580; node=93323346-201c-5ca3-a567-b4bef3df60a2; pdf_seq=96}; public="(Lidwell 2015, 96)"; evaluator_safe=yes; metadata_repair=grounding/golden-ratio/lidwell-curated.json
PROVENANCE_LINE: claim=ML-GR.aesthetic-caution; status=VERIFIED; source={coat=2d1a2580; node=827ae329-1cb8-5773-b9d7-af026e0b12ac; pdf_seq=121}; public="(Lidwell 2015, 121)"; evaluator_safe=yes
PROVENANCE_LINE: claim=ML-GR.phyllotaxis; status=VERIFIED; source={coat=18843e8f; node=7a71c3e0-9742-5edf-91d1-beeeb5c06946; pdf_seq=109; printed=102}; public="(Prusinkiewicz and Lindenmayer 2004, 102)"; evaluator_safe=yes; metadata_repair=grounding/golden-ratio/plant-curated.json
TTOD: four studio proposals staged through ttod-bridge; none accepted into canonical ttod.yml; public quotations labelled as proposals, not canonical IDs.
-->
{% endif %}

<div class="lesson-opener" markdown="1">

> **The golden ratio helps us place things. You decide if the result works.**

**In-class deck:** [open the slides]({{ '/master-lectures/golden-ratio/' | relative_url }})

This lesson connects to [I.7 Fashion references]({{ '/lessons/en/digital-creativity-i/i-7-fashion-references/' | relative_url }}).

</div>

## What is it?

A **ratio** compares lengths. If one side is twice another, the ratio is `2:1`.

The **golden ratio** is about `1.618:1`. Cut a line of 1000 parts into about **618** and **382**. The whole compared with 618 is about the same as 618 compared with 382.

<figure class="lesson-figure" markdown="0">
<img src="{{ '/assets/images/master-lectures/golden-ratio/gr-split-55d90ca395df.svg' | relative_url }}" width="1600" height="900" alt="A line of 1000 parts is split into 618 dark parts and 382 red parts." loading="lazy" decoding="async">
<figcaption>The golden split. Course diagram · Rubén Vega Balbás · CC BY-NC-SA 4.0.</figcaption>
</figure>

> A ratio is a ruler, not a judge.
> <footer>— The Tao of the Golden Ratio · studio proposal</footer>
{: #tao-ratio .tao-development-quote }

## Where do the numbers come from?

Start with `1, 1`. Add the last two numbers each time: `2, 3, 5, 8, 13, 21…`. This is the **Fibonacci sequence**. Divide neighbouring numbers. `13 ÷ 8 = 1.625`: close to 1.618. The larger the numbers, the closer the ratio gets (Lidwell 2015, 96).

<figure class="lesson-figure" markdown="0">
<img src="{{ '/assets/images/master-lectures/golden-ratio/gr-sequence-69a89f017a0a.svg' | relative_url }}" width="1600" height="900" alt="Fibonacci numbers 1, 1, 2, 3, 5, 8, 13 and 21; neighbouring ratios get closer to 1.618." loading="lazy" decoding="async">
<figcaption>The next number is 34. Course diagram · Rubén Vega Balbás · CC BY-NC-SA 4.0.</figcaption>
</figure>

<figure class="lesson-figure" markdown="0">
<img src="{{ '/assets/images/master-lectures/golden-ratio/gr-spiral-76c9419ccddf.svg' | relative_url }}" width="1600" height="900" alt="Squares of sizes 8, 5, 3, 2, 1 and 1 form a near-golden rectangle with quarter-circle arcs." loading="lazy" decoding="async">
<figcaption>A curve through these squares looks like a spiral. It is an approximation, not the definition of the golden ratio. Course diagram · Rubén Vega Balbás · CC BY-NC-SA 4.0.</figcaption>
</figure>

## A short history

Greek mathematicians described this way of cutting a line. Centuries later, Luca Pacioli wrote about it in *Divina proportione* ([Pacioli 1889, 1](#ref-pacioli-1889)). A grid drawn on an old painting today does **not** prove that its artist used the grid.

<figure class="lesson-figure" markdown="0">
<img src="{{ '/assets/images/master-lectures/golden-ratio/gr-history-f6f51609a140.svg' | relative_url }}" width="1600" height="900" alt="A simple timeline moves from Greek geometry to Pacioli to design today." loading="lazy" decoding="async">
<figcaption>An idea can travel without every artwork using it. Course diagram · Rubén Vega Balbás · CC BY-NC-SA 4.0.</figcaption>
</figure>

## Does nature use it?

**Sometimes.** In some flower heads, a new floret grows about **137.5°** around from the last one. You can trace spirals in both directions. Their counts often match Fibonacci numbers ([Prusinkiewicz and Lindenmayer 2004, 102](#ref-prusinkiewicz-lindenmayer-2004)).

This picture is a **model** made with a rule. It is not a photograph. Not every shell, leaf or face follows the golden ratio.

<figure class="lesson-figure" markdown="0">
<img src="{{ '/assets/images/master-lectures/golden-ratio/gr-plant-398adf458e53.svg' | relative_url }}" width="1600" height="900" alt="A mathematical flower-head model places each new floret about 137.5 degrees after the previous one." loading="lazy" decoding="async">
<figcaption>A model can help us see a pattern without claiming it is everywhere. Course diagram · Rubén Vega Balbás · CC BY-NC-SA 4.0.</figcaption>
</figure>

> The seed turns. The pattern grows. The plant never reads the formula.
> <footer>— The Tao of the Golden Ratio · studio proposal</footer>
{: #tao-plant .tao-development-quote }

## Try it on a fashion image

First, look at the dress, face and empty space in this portrait. Where does your eye go? We do **not** know that its painter used the golden ratio.

<figure class="lesson-figure" markdown="0">
<img src="{{ '/assets/images/deck-media/0ea58e6808552cec.webp' | relative_url }}" width="1555" height="1920" alt="Benet Mercadé painted a seated woman in a red dress." loading="lazy" decoding="async">
<figcaption>Benet Mercadé, <em>Portrait of Senyora Anita with Red Dress</em>. Museu Nacional d’Art de Catalunya / <a href="https://commons.wikimedia.org/wiki/File:Benet_Mercad%C3%A9_-_Portrait_of_Senyora_Anita_with_Red_Dress_-_Google_Art_Project.jpg" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · public domain in the EU.</figcaption>
</figure>

In your image editor, put guides at **38.2%** and **61.8%** across and down the frame. On a 1200 px-wide image, that is about **458 px** and **742 px** from the left. Put one important feature near a crossing. Keep the face and garment visible.

<figure class="lesson-figure" markdown="0">
<img src="{{ '/assets/images/master-lectures/golden-ratio/gr-crop-83b49402618c.svg' | relative_url }}" width="1600" height="900" alt="An illustrated fashion figure is placed near 38.2 and 61.8 percent guides without cutting the garment." loading="lazy" decoding="async">
<figcaption>A guide is a starting place, not a command. Course diagram · Rubén Vega Balbás · CC BY-NC-SA 4.0.</figcaption>
</figure>

<figure class="lesson-figure" markdown="0">
<img src="{{ '/assets/images/master-lectures/golden-ratio/gr-compare-b03ed570245d.svg' | relative_url }}" width="1600" height="900" alt="Three panels compare golden-guide, thirds and free crops of a simple subject." loading="lazy" decoding="async">
<figcaption>Try a golden grid, a thirds grid and no grid. Compare what each crop shows. Course diagram · Rubén Vega Balbás · CC BY-NC-SA 4.0.</figcaption>
</figure>

> Place the image. Then let the eye argue back.
> <footer>— The Tao of the Golden Ratio · studio proposal</footer>
{: #tao-crop .tao-development-quote }

## Try it on an assignment page

After margins, try **62%** of the space for the main image or idea and **38%** for your explanation and credit. Keep a gap between them. On a phone, stack them in the order you want people to read.

<figure class="lesson-figure" markdown="0">
<img src="{{ '/assets/images/master-lectures/golden-ratio/gr-page-9fde15861cee.svg' | relative_url }}" width="1600" height="900" alt="An assignment page has a large image area and a smaller reading and source area." loading="lazy" decoding="async">
<figcaption>The big area gets attention. The small area still has to be readable. Course diagram · Rubén Vega Balbás · CC BY-NC-SA 4.0.</figcaption>
</figure>

> If the page cannot be read, the ratio has failed.
> <footer>— The Tao of the Golden Ratio · studio proposal</footer>
{: #tao-page .tao-development-quote }

There is no magic number that makes every image beautiful. Use the grid when it helps. Change it when the image or reader needs something else ([Lidwell 2015, 121](#ref-lidwell-2015)).

## Lab · save both in your portfolio

**1 · Three crops.** Use one fashion image you made or can reuse. Save a golden crop, a thirds crop and a free crop. Add one image with your guides. In **three sentences**, say which works best and why. Keep the image credit.

**2 · One page, two versions.** Make an assignment page with a title, image, short explanation and credit. Start with a 62/38 split. Make a second version that reads better. Save both and add **three sentences** about what you changed. Show how it would stack on a phone.

If AI helped make an image, text or layout, say how in your [AI declaration]({{ '/ai-declaration/' | relative_url }}). “No AI tools used” is a complete declaration.

## References

{% include references.html %}

## Editorial note. Work in progress. Teaching Innovation Practice

The four Tao lines are studio proposals, not accepted entries in the Tao collection. The flower image is a mathematical model. The portrait is a crop exercise, not evidence of its painter's method.

## AI-assisted authorship

Drafted with AI assistance under the author's editorial control. [Full disclosure]({{ '/ai-declaration/' | relative_url }}).

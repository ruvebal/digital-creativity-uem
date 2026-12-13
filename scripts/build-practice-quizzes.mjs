#!/usr/bin/env node
/**
 * Public practice quizzes (PHASE-EX10 deliverable 2).
 *
 *   node scripts/build-practice-quizzes.mjs [--check]
 *
 * Reads the PRIVATE knowledge-test bank (digital-creativity-pedagogy/excellence/
 * assessment/, never published) and writes public pages for units with
 * `public_quiz: true` questions. Each question sits in an element with
 * `data-question`; the answer is revealed on click (<details>, no JavaScript).
 *
 * --check: exit 1 if a committed page differs from what this script would write.
 * Wired into `npm run prebuild`.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

import { escapeHtml } from './lib/deck-render.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// Full bank (exam items included) is gitignored: private/assessment/question-bank.yml.
// CI and fresh clones fall back to the committed public subset, which holds every
// public_quiz and retrieval item the pages and decks need.
export const PRIVATE_BANK = join(root, 'private/assessment/question-bank.yml');
export const PUBLIC_BANK = join(root, 'digital-creativity-pedagogy/excellence/assessment/public-items.yml');
export const BANK = existsSync(PRIVATE_BANK) ? PRIVATE_BANK : PUBLIC_BANK;
export const PER_UNIT = 5;
const LETTERS = 'ABCDEFGH';

/** "Surname, Given. 2012. …" → "Surname 2012" (Chicago author-date short). */
export function authorDate(chicago) {
  const text = String(chicago || '').replace(/\s+/g, ' ').trim();
  const m = text.match(/^(.*?)(?:, eds?)?\. ((?:1[89]|20)\d\d)\./);
  if (!m) return null;
  const parts = m[1].split(/,? and |, /);
  const surnames = [parts[0]];
  for (const p of parts.slice(2)) surnames.push(p.trim().split(' ').pop());
  let names;
  if (surnames.length > 3) names = `${surnames[0]} et al.`;
  else if (surnames.length === 3) names = `${surnames[0]}, ${surnames[1]}, and ${surnames[2]}`;
  else if (surnames.length === 2) names = `${surnames[0]} and ${surnames[1]}`;
  else names = surnames[0];
  return `${names} ${m[2]}`;
}

/**
 * Options for an mcq: answer + distractors. The answer's position rotates with `slot`.
 */
export function options(q, slot = 0) {
  const wrong = (q.distractors || []).map(String);
  const offset = parseInt(createHash('sha256').update(String(q.unit)).digest('hex').slice(0, 8), 16);
  const at = (slot + offset) % (wrong.length + 1);
  const all = [...wrong];
  all.splice(at, 0, String(q.answer));
  return { all, correct: at };
}

function lessonTitle(lessonPath) {
  const rel = lessonPath.replace(/^\//, '').replace(/\/$/, '');
  const mdPath = join(root, 'docs', rel, 'index.md');
  if (!existsSync(mdPath)) return rel.split('/').pop();
  const md = readFileSync(mdPath, 'utf8');
  return (md.match(/^title:\s*['"]?(.*?)['"]?\s*$/m) || [])[1] || rel.split('/').pop();
}

export function questionHtml(q, n, { lesson, references, slot = 0, locale = 'en' }) {
  const es = locale === 'es';
  const cite = references[q.ref] ? authorDate(references[q.ref].chicago) : null;
  const opts = q.type === 'mcq' ? options(q, slot) : null;
  const body = opts
    ? `<ol class="practice-quiz__options" type="A">${opts.all.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}</ol>`
    : `<p class="practice-quiz__hint">${es
      ? (q.type === 'case' ? 'Aplica la lección a esta situación en dos o tres frases y después compara.' : 'Responde en una o dos frases y después compara.')
      : (q.type === 'case' ? 'Apply the lesson to this situation in two or three sentences, then compare.' : 'Answer in one or two sentences, then compare.')}</p>`;
  const answer = opts ? `(${LETTERS[opts.correct]}) ${escapeHtml(q.answer)}` : escapeHtml(q.answer);
  return [
    `<article class="practice-quiz__question" id="q${n}" data-question="${escapeHtml(q.id)}">`,
    `<p class="practice-quiz__stem"><strong>${n}.</strong> ${escapeHtml(q.stem)}</p>`,
    body,
    '<details>',
    `<summary>${es ? 'Mostrar respuesta' : 'Show answer'}</summary>`,
    `<p><strong>${es ? 'Respuesta:' : 'Answer:'}</strong> ${answer}</p>`,
    `<p class="practice-quiz__check">${es ? 'Compruébalo en la lección:' : 'Check it in the lesson:'} <a href="{{ '${lesson}' | relative_url }}#${escapeHtml(q.anchor)}">${escapeHtml(q.where)}</a>${cite ? ` · <a href="#ref-${escapeHtml(q.ref)}">(${escapeHtml(cite)})</a>` : ''}</p>`,
    '</details>',
    '</article>',
  ].join('\n');
}

export function quizPage(unit, info, questions, { references, title, locale = 'en' }) {
  const es = locale === 'es';
  const refs = [...new Set(questions.map((q) => q.ref))].sort();
  const fm = [
    '---',
    'layout: default',
    `title: "${es ? `Práctica · ${unit}` : `${unit} practice quiz`}"`,
    `lang: ${locale}`,
    `permalink: /practice/${locale}/${info.slug}/`,
    `description: "${es ? `Cinco preguntas de práctica sobre ${unit}; las respuestas se abren al pulsar. Sin calificación ni registro.` : `Five practice questions on ${unit} with answers you open on click. Practice only: not graded, nothing recorded.`}"`,
    `references: [${refs.join(', ')}]`,
    '---',
    '',
  ].join('\n');
  return `${fm}{% comment %}Generated by scripts/build-practice-quizzes.mjs (npm run prebuild). Do not edit by hand.{% endcomment %}
<div class="practice-quiz practice-quiz--page prose prose-slate dark:prose-invert max-w-none">
<h1>${es ? `Cuestionario de práctica · ${escapeHtml(unit)}` : `${escapeHtml(unit)} practice quiz`}</h1>
<p>${es ? 'Cinco preguntas sobre' : 'Five questions on'} <a href="{{ '${info.lesson}' | relative_url }}">${escapeHtml(title)}</a>. ${es ? 'Responde primero de memoria; después abre cada respuesta y comprueba la lección. El esfuerzo de recordar antes de mirar forma parte del ejercicio.' : 'Answer each one from memory first, then open the answer and check the lesson. Trying to recall before you look is the point of the exercise.'}</p>
<p>${es ? 'Esta página es solo de práctica: no se califica, no es el examen y no se registra ninguna respuesta.' : 'This page is practice only: it is not graded, it is not the exam, and nothing you do here is recorded.'}</p>
${questions.map((q, i) => questionHtml(q, i + 1, { lesson: info.lesson, references, locale, slot: questions.slice(0, i).filter((x) => x.type === 'mcq').length })).join('\n')}
<section class="practice-quiz__references" id="references">
<h2>${es ? 'Referencias' : 'References'}</h2>
{% include references.html %}
</section>
<p>${es ? 'Más práctica:' : 'More practice:'} <a href="{{ '/practice/${locale}/' | relative_url }}">${es ? 'todos los cuestionarios' : 'all practice quizzes'}</a>${es ? '.' : '. Transposition brief (D2 ≡ ACT3): see Evaluation — one cartel from another language.'}</p>
</div>
`;
}

export function indexPage(units, locale = 'en') {
  const es = locale === 'es';
  return `---
layout: default
title: "${es ? 'Cuestionarios de práctica' : 'Practice quizzes'}"
lang: ${locale}
permalink: /practice/${locale}/
description: "${es ? 'Preguntas de práctica de Creación Digital I; abre las respuestas al pulsar.' : 'Practice quizzes for Digital Creativity Wave-1 units (answers on click).'}"
---
{% comment %}Generated by scripts/build-practice-quizzes.mjs (npm run prebuild). Do not edit by hand.{% endcomment %}
<div class="practice-quiz practice-quiz--index prose prose-slate dark:prose-invert max-w-none">
<h1>${es ? 'Cuestionarios de práctica' : 'Practice quizzes'}</h1>
<p>${es ? 'Responde primero de memoria y abre después la respuesta. Práctica sin calificación; no se registra ninguna respuesta.' : 'Five questions per unit, answers on click. Practice only: not graded and nothing is recorded. Knowledge tests carry most of the course grade (see <a href="{{ "/evaluation/" | relative_url }}">Evaluation</a>); recalling before you look is a good way to prepare.'}</p>
<ul>
${Object.entries(units).map(([u, info]) => `<li><a href="{{ '/practice/${locale}/${info.slug}/' | relative_url }}">${escapeHtml(u)} · ${escapeHtml(info.label || info.slug)}</a></li>`).join('\n')}
</ul>
${es ? '' : '<p>D2 Transposition is the same cartel task as the Spanish ACT3 (another language → image). See Evaluation.</p>'}
</div>
`;
}

export function buildPages(bank, references, titles = {}) {
  const pages = {};
  for (const [unit, info] of Object.entries(bank.units || {})) {
    const qs = (bank.questions || []).filter((q) => q.unit === unit && q.public_quiz);
    if (qs.length !== PER_UNIT) throw new Error(`${unit}: ${qs.length} public_quiz questions (need ${PER_UNIT})`);
    pages[`docs/practice/en/${info.slug}/index.html`] = quizPage(unit, info, qs, { references, title: titles[unit] || unit });
  }
  pages['docs/practice/en/index.html'] = indexPage(bank.units || {});
  const i6Spanish = {
    slug: 'i-6-volumen',
    lesson: '/lessons/es/creacion-digital-i/i-6-volumen/',
    label: 'I.6 · Volumen',
  };
  const i6QuestionsEs = [
    { id: 'I6-01', type: 'mcq', stem: '¿En qué modelo de aprendizaje se enmarca el estudio híbrido «The Denim Project» de Coats (2026)?', answer: 'En un modelo constructivista y experiencial, con iteración entre procesos analógicos y digitales.', distractors: ['En una clase magistral sin trabajo de taller.', 'En una teoría del color basada solo en exámenes.', 'En un taller dedicado únicamente a lanzar productos VTON.'], ref: 'coats-2026', where: 'Afirmación de la clase magistral', anchor: 'clase-magistral' },
    { id: 'I6-03', type: 'mcq', stem: '¿Qué respalda el caso de Coats (2026) para esta unidad y qué no permite concluir?', answer: 'Que existe un módulo didáctico de volumen híbrido teorizado; no demuestra que el método se generalice a otras herramientas, cohortes o instituciones.', distractors: ['Que CLO3D sea obligatorio en todo el mundo.', 'Que no existan talleres híbridos.', 'Que se puedan recopilar datos del alumnado sin consentimiento.'], ref: 'coats-2026', where: 'Afirmación de la clase magistral', anchor: 'clase-magistral' },
    { id: 'I6-04', type: 'case', stem: 'El alumnado redujo el desperdicio de muselina mediante prototipado virtual, pero expresó dudas sobre el impacto general en la sostenibilidad (Coats 2026, 3/7). ¿Cómo debería tratarlo la clase?', answer: 'Como una pregunta de debate sobre las afirmaciones de la herramienta y los efectos en la industria; no como prueba de eficacia pedagógica.', ref: 'coats-2026', where: 'Salvedad sobre sostenibilidad', anchor: 'clase-magistral' },
    { id: 'I6-05', type: 'mcq', stem: 'En esta unidad, el volumen se construye mediante…', answer: 'El movimiento entre representaciones físicas y digitales de una misma pieza.', distractors: ['Elegir una sola vez entre lo analógico y lo digital y mantener esa elección.', 'Hacer capturas de publicaciones de redes sociales.', 'Omitir todas las notas de proceso.'], ref: 'coats-2026', where: 'Afirmación de la clase magistral', anchor: 'clase-magistral' },
    { id: 'I6-06', type: 'short', stem: 'Además de la competencia técnica, ¿qué promovió la iteración híbrida según el planteamiento de Coats?', answer: 'La reflexión crítica, no solo la eficiencia.', ref: 'coats-2026', where: 'Clase magistral', anchor: 'clase-magistral' },
  ];
  pages[`docs/practice/es/${i6Spanish.slug}/index.html`] = quizPage('I.6 · Volumen', i6Spanish, i6QuestionsEs, { references, title: 'I.6 · Volumen', locale: 'es' });
  pages['docs/practice/es/index.html'] = indexPage({ 'I.6': i6Spanish }, 'es');
  return pages;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  if (!existsSync(BANK)) {
    console.warn(`build-practice-quizzes: bank missing (${relative(root, BANK)}); committed pages kept`);
    process.exit(0);
  }
  const bank = yaml.load(readFileSync(BANK, 'utf8'));
  const references = yaml.load(readFileSync(join(root, 'docs/_data/references.yml'), 'utf8'));
  const titles = Object.fromEntries(
    Object.entries(bank.units).map(([u, info]) => [u, lessonTitle(info.lesson)]),
  );
  const pages = buildPages(bank, references, titles);
  let stale = 0;
  for (const [rel, html] of Object.entries(pages)) {
    const path = join(root, rel);
    const current = existsSync(path) ? readFileSync(path, 'utf8') : null;
    if (current === html) continue;
    if (process.argv.includes('--check')) {
      stale += 1;
      console.error(`stale: ${rel}`);
      continue;
    }
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, html, 'utf8');
  }
  console.log(`build-practice-quizzes: ${Object.keys(pages).length} page(s)${process.argv.includes('--check') ? `, ${stale} stale` : ''}`);
  process.exit(stale ? 1 : 0);
}

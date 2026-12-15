// Page de Louis : toutes les réponses des amis, protégées par un code.
// Tout le texte venu des amis est posé avec textContent, jamais interprété comme du HTML.
import { listResponses } from './api.js';

const CODE_KEY = 'runacer-code';
const SEPARATOR = ' | ';
const CATEGORIES = [['palette', 'Couleur'], ['font', 'Police'], ['sticks', 'Bâtons'], ['tone', 'Ton']];

const $ = (sel) => document.querySelector(sel);

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function readCode() {
  try { return sessionStorage.getItem(CODE_KEY) ?? ''; } catch (error) { console.error('Stockage indisponible', error); return ''; }
}

function saveCode(code) {
  try { sessionStorage.setItem(CODE_KEY, code); } catch (error) { console.error('Stockage indisponible', error); }
}

/** Compte les réponses par valeur, de la plus choisie à la moins choisie. */
export function tally(rows, key) {
  const counts = new Map();
  for (const row of rows) {
    for (const value of String(row[key] ?? '').split(SEPARATOR)) counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1]);
}

function renderTally(rows, key, label) {
  const box = el('section', 'card');
  box.append(el('h2', '', label));
  for (const [value, count] of tally(rows, key)) {
    const line = el('div', 'bar');
    const fill = el('i');
    fill.style.width = `${Math.round((count / rows.length) * 100)}%`;
    line.append(fill, el('span', 'label', value), el('b', '', String(count)));
    box.append(line);
  }
  return box;
}

function renderRow(row) {
  const card = el('article', 'card answer');
  const date = new Date(row.created_at).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });
  card.append(el('h3', '', row.name || 'Sans prénom'), el('p', 'meta', date));
  for (const [key, label] of CATEGORIES) card.append(el('p', 'picks', `${label} : ${String(row[key]).split(SEPARATOR).join(', ')}`));
  if (row.idea) card.append(el('p', 'idea', row.idea));
  return card;
}

function render(rows) {
  const out = $('#out');
  out.replaceChildren();
  $('#count').textContent = rows.length === 0 ? "Aucune réponse pour l'instant." : `${rows.length} réponse${rows.length > 1 ? 's' : ''}`;
  if (rows.length === 0) return;
  const grid = el('div', 'grid');
  for (const [key, label] of CATEGORIES) grid.append(renderTally(rows, key, label));
  out.append(grid, el('h2', 'section', 'Une par une'));
  for (const row of rows) out.append(renderRow(row));
}

async function load(code) {
  const status = $('#status');
  status.textContent = 'Chargement...';
  try {
    const rows = await listResponses(code);
    saveCode(code);
    $('#gate').hidden = true;
    $('#reload').hidden = false;
    status.textContent = '';
    render(rows);
  } catch (error) {
    console.error('Lecture des réponses impossible', error);
    $('#gate').hidden = false;
    status.textContent = error.message === 'Code incorrect' ? "Ce n'est pas le bon code." : 'Impossible de charger les réponses. Vérifie ta connexion et réessaie.';
  }
}

$('#gate').addEventListener('submit', (event) => {
  event.preventDefault();
  const code = $('#code').value.trim();
  if (code) load(code);
});
$('#reload').addEventListener('click', () => load(readCode()));

if (readCode()) load(readCode());

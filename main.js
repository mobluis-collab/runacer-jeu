// Enchaînement des écrans : intro, histoire, jeu, version finale.
import { createScene } from './scene.js';
import { STICKS } from './sticks.js';
import { STORY, PALETTES, FONTS, SLOGANS, TONES, STEPS } from './data.js';
import { loadKitFonts } from './kit.js';

const $ = (sel) => document.querySelector(sel);
const scene = createScene($('#gl'));

let fonts = FONTS;
let state = { screen: 'intro', story: 0, step: 0, palette: 0, font: 0, sticks: 0, slogan: 0, tone: 0, name: '', idea: '' };

function update(patch) {
  state = { ...state, ...patch };
  render();
}

function sticksSvg(index, animated = false) {
  const s = STICKS[index];
  const paths = s.paths.map((d, i) => `<path d="${d}" style="--i:${i}"/>`).join('');
  return `<svg class="sticks${animated ? ' draw' : ''}" viewBox="${s.viewBox}" aria-hidden="true">${paths}</svg>`;
}

function wordStyle(font) {
  return `font-family:${font.css};font-weight:${font.weight};letter-spacing:${font.track};` +
    `text-transform:${font.upper ? 'uppercase' : 'none'};font-size:${font.size}em`;
}

function lockup({ slogan = true, animated = false } = {}) {
  const font = fonts[state.font];
  return `<div class="lock"><div class="word" style="${wordStyle(font)}">Runacer</div>` +
    sticksSvg(state.sticks, animated) +
    (slogan ? `<p class="slogan"><span>${SLOGANS[state.slogan]}</span></p>` : '') + '</div>';
}

function applyTheme() {
  const p = PALETTES[state.palette];
  const root = document.documentElement.style;
  root.setProperty('--bg', p.bg);
  root.setProperty('--fg', p.fg);
  root.setProperty('--acc', p.acc);
  scene.setColors(p.bg, p.acc);
  scene.setMode(state.screen === 'game' || state.screen === 'end' ? 'game' : 'story');
}

function option(key, index, inner, extra = '') {
  const on = state[key] === index;
  return `<button class="opt ${extra}${on ? ' on' : ''}" data-key="${key}" data-index="${index}" aria-pressed="${on}">${inner}</button>`;
}

const optionRenderers = {
  palette: () => PALETTES.map((p, i) => option('palette', i,
    `<span class="chips"><i style="background:${p.bg}"></i><i style="background:${p.fg}"></i><i style="background:${p.acc}"></i></span>${p.name}`)).join(''),
  font: () => fonts.map((f, i) => option('font', i,
    `<span class="sample" style="${wordStyle(f)}">Runacer</span><small>${f.name}</small>`)).join(''),
  sticks: () => STICKS.map((s, i) => option('sticks', i, `${sticksSvg(i)}<small>${s.name}</small>`)).join(''),
  slogan: () => SLOGANS.map((s, i) => option('slogan', i, s, 'wide')).join(''),
  tone: () => TONES.map((t, i) => option('tone', i, `${t.name}<small>${t.desc}</small>`, 'wide')).join(''),
  idea: () => `<label class="field">Ton prénom<input id="name" maxlength="40" autocomplete="given-name" value="${escapeHtml(state.name)}"></label>
    <label class="field">Ton idée<textarea id="idea" rows="4" maxlength="600" placeholder="Ce que tu changerais, ce qui manque, ce qui te gêne...">${escapeHtml(state.idea)}</textarea></label>`,
};

function escapeHtml(text) {
  return text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function summary() {
  const lines = [
    'RUNACER, ma version',
    `Couleur : ${PALETTES[state.palette].name}`,
    `Police : ${fonts[state.font].name}`,
    `Bâtons : ${STICKS[state.sticks].id} ${STICKS[state.sticks].name}`,
    `Phrase : ${SLOGANS[state.slogan]}`,
    `Ton : ${TONES[state.tone].name}`,
  ];
  if (state.name.trim()) lines.push(`De la part de : ${state.name.trim()}`);
  if (state.idea.trim()) lines.push(`Mon idée : ${state.idea.trim()}`);
  return lines.join('\n');
}

const screens = {
  intro: () => `<div class="center">${lockup({ slogan: false, animated: true })}
    <p class="tag"><span>Courir pour renaître</span></p>
    <button class="go" data-go="story">Entrer</button></div>`,
  story: () => `<div class="center"><p class="count">${state.story + 1} / ${STORY.length}</p>
    <h1 class="line"><span>${STORY[state.story]}</span></h1>
    <button class="go" data-go="next-story">${state.story === STORY.length - 1 ? 'Jouer' : 'Suite'}</button></div>`,
  game: () => {
    const step = STEPS[state.step];
    return `<div class="game"><div class="preview">${lockup()}</div>
      <div class="panel"><p class="count">${state.step + 1} / ${STEPS.length}</p>
      <h2>${step.title}</h2><p class="hint">${step.hint}</p>
      <div class="opts k-${step.key}">${optionRenderers[step.key]()}</div>
      <div class="nav"><button class="ghost" data-go="prev-step">Retour</button>
      <button class="go" data-go="next-step">${state.step === STEPS.length - 1 ? 'Voir ma version' : 'Suivant'}</button></div></div></div>`;
  },
  end: () => `<div class="end"><p class="count">Ta version de Runacer</p>
    <div class="poster">${lockup({ animated: true })}<p class="tone">${TONES[state.tone].name}</p></div>
    <pre class="recap">${escapeHtml(summary())}</pre>
    <div class="nav wrap"><button class="go" data-go="share">Envoyer à Louis</button>
    <button class="ghost" data-go="copy">Copier</button><button class="ghost" data-go="restart">Recommencer</button></div>
    <p class="hint" id="status" role="status"></p></div>`,
};

function render() {
  applyTheme();
  const app = $('#app');
  app.dataset.screen = state.screen;
  app.innerHTML = screens[state.screen]();
}

async function copySummary() {
  const status = $('#status');
  try {
    await navigator.clipboard.writeText(summary());
    status.textContent = 'Copié. Colle-le dans un message à Louis.';
  } catch (error) {
    console.error('Copie impossible', error);
    status.textContent = "La copie n'a pas marché : sélectionne le texte au-dessus et copie-le à la main.";
  }
}

async function shareSummary() {
  const text = summary();
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Runacer, ma version', text });
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
      console.error('Partage impossible', error);
    }
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
}

const actions = {
  story: () => update({ screen: 'story', story: 0 }),
  'next-story': () => (state.story < STORY.length - 1 ? update({ story: state.story + 1 }) : update({ screen: 'game', step: 0 })),
  'prev-step': () => (state.step > 0 ? update({ step: state.step - 1 }) : update({ screen: 'story', story: STORY.length - 1 })),
  'next-step': () => (state.step < STEPS.length - 1 ? update({ step: state.step + 1 }) : update({ screen: 'end' })),
  restart: () => update({ screen: 'intro', story: 0, step: 0 }),
  copy: copySummary,
  share: shareSummary,
};

$('#app').addEventListener('click', (event) => {
  const go = event.target.closest('[data-go]');
  if (go) {
    const moves = !['copy', 'share'].includes(go.dataset.go);
    if (moves) scene.boost();
    actions[go.dataset.go]();
    return;
  }
  const opt = event.target.closest('.opt');
  if (opt) update({ [opt.dataset.key]: Number(opt.dataset.index) });
});

// Les champs texte mettent l'état à jour sans redessiner, pour ne pas perdre le curseur.
$('#app').addEventListener('input', (event) => {
  if (event.target.id === 'name') state = { ...state, name: event.target.value };
  if (event.target.id === 'idea') state = { ...state, idea: event.target.value };
});

render();

// Les polices ajoutées au projet Adobe Fonts rejoignent la liste toutes seules.
loadKitFonts(FONTS)
  .then((extra) => {
    if (extra.length === 0) return;
    fonts = [...FONTS, ...extra];
    render();
  })
  .catch((error) => console.error('Polices Adobe non chargées, le jeu continue avec les autres.', error));

// Enchaînement des écrans : porte, intro, histoire, jeu, version finale.
import { createScene } from './scene.js';
import { STICKS } from './sticks.js';
import { STORY, PALETTES, FONTS, SLOGANS, TONES, STEPS } from './data.js';
import { loadKitFonts } from './kit.js';
import { sendResponse } from './api.js';
import { createDrums } from './drums.js';
import { createMusic } from './music.js';
import { voiceSupported, startDictation } from './voice.js';

const BEATS = [0, 0.5, 1, 1.5, 2, 2.75];
const REVEAL_DELAY = 0.45;

const $ = (sel) => document.querySelector(sel);
const app = $('#app');
const scene = createScene($('#gl'));
const drums = createDrums();
let music = { start() {} };
createMusic($('#sound')).then((player) => { music = player; });

let fonts = FONTS;
let stopDictation = null;
let introTimers = [];
let state = { screen: 'gate', story: 0, step: 0, palette: 0, font: 0, sticks: 0, slogan: 0, tone: 0, name: '', idea: '', sent: 'idle' };

function update(patch) {
  state = { ...state, ...patch };
  render();
}

function escapeHtml(text) {
  return text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function sticksSvg(index, mode = '') {
  const s = STICKS[index];
  const paths = s.paths.map((d, i) => `<path d="${d}" style="--i:${i}"/>`).join('');
  return `<svg class="sticks ${mode}" viewBox="${s.viewBox}" aria-hidden="true">${paths}</svg>`;
}

function wordStyle(font) {
  return `font-family:${font.css};font-weight:${font.weight};letter-spacing:${font.track};` +
    `text-transform:${font.upper ? 'uppercase' : 'none'};font-size:${font.size}em`;
}

function lockup({ slogan = true, mode = '' } = {}) {
  return `<div class="lock"><div class="word" style="${wordStyle(fonts[state.font])}">Runacer</div>` +
    sticksSvg(state.sticks, mode) +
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
    <label class="field">Ton idée<textarea id="idea" rows="4" maxlength="1500" placeholder="Ce que tu changerais, ce qui manque, ce qui te gêne...">${escapeHtml(state.idea)}</textarea></label>
    ${voiceSupported
    ? '<button class="ghost mic" id="mic" type="button" aria-pressed="false">Dicter mon idée</button>'
    : '<p class="hint">Pour parler au lieu d\'écrire, utilise le micro de ton clavier.</p>'}
    <p class="hint" id="micStatus" role="status"></p>`,
};

function answers() {
  return {
    palette: PALETTES[state.palette].name,
    font: fonts[state.font].name,
    sticks: `${STICKS[state.sticks].id} ${STICKS[state.sticks].name}`,
    slogan: SLOGANS[state.slogan],
    tone: TONES[state.tone].name,
    name: state.name,
    idea: state.idea,
  };
}

function summary() {
  const a = answers();
  const lines = ['RUNACER, ma version', `Couleur : ${a.palette}`, `Police : ${a.font}`, `Bâtons : ${a.sticks}`, `Phrase : ${a.slogan}`, `Ton : ${a.tone}`];
  if (a.name.trim()) lines.push(`De la part de : ${a.name.trim()}`);
  if (a.idea.trim()) lines.push(`Mon idée : ${a.idea.trim()}`);
  return lines.join('\n');
}

const SEND_STATUS = {
  idle: '',
  sending: 'Envoi en cours...',
  sent: "C'est envoyé. Merci, ça m'aide vraiment.",
  error: "L'envoi n'a pas marché. Réessaie, ou copie le texte et envoie-le-moi par message.",
};

const screens = {
  gate: () => `<div class="center"><p class="tag"><span>Monte le son</span></p>
    <button class="go" data-go="open">Lancer</button></div>`,
  intro: () => `<div class="center intro">${lockup({ slogan: false, mode: 'beat' })}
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
    <div class="poster">${lockup({ mode: 'draw' })}<p class="tone">${TONES[state.tone].name}</p></div>
    <pre class="recap">${escapeHtml(summary())}</pre>
    <div class="nav wrap"><button class="go" data-go="send" ${state.sent === 'sending' || state.sent === 'sent' ? 'disabled' : ''}>${state.sent === 'sent' ? 'Envoyé' : 'Envoyer à Louis'}</button>
    <button class="ghost" data-go="copy">Copier</button><button class="ghost" data-go="restart">Recommencer</button></div>
    <p class="hint" id="status" role="status">${SEND_STATUS[state.sent]}</p></div>`,
};

function render() {
  applyTheme();
  app.dataset.screen = state.screen;
  app.innerHTML = screens[state.screen]();
}

/** Six coups de batterie, un bâton par coup, puis le nom de la marque. */
function playIntro() {
  introTimers.forEach(clearTimeout);
  drums.play(BEATS);
  const paths = [...app.querySelectorAll('.sticks.beat path')];
  introTimers = BEATS.map((beat, i) => setTimeout(() => {
    paths[i]?.classList.add('hit');
    app.classList.remove('shake');
    requestAnimationFrame(() => app.classList.add('shake'));
  }, beat * 1000 + 60));
  introTimers.push(setTimeout(() => app.querySelector('.intro')?.classList.add('ready'), (BEATS.at(-1) + REVEAL_DELAY) * 1000));
}

function toggleDictation() {
  const mic = $('#mic');
  const status = $('#micStatus');
  if (stopDictation) { stopDictation(); return; }
  status.textContent = '';
  try {
    stopDictation = startDictation({
      onText: (text) => {
        const idea = `${state.idea} ${text}`.trim().slice(0, 1500);
        state = { ...state, idea };
        const field = $('#idea');
        if (field) field.value = idea;
      },
      onState: (mode) => {
        if (mode === 'off') stopDictation = null;
        mic.textContent = mode === 'on' ? 'Arrêter la dictée' : 'Dicter mon idée';
        mic.classList.toggle('live', mode === 'on');
        mic.setAttribute('aria-pressed', String(mode === 'on'));
      },
      onError: (message) => { status.textContent = message; },
    });
  } catch (error) {
    console.error('Dictée impossible à lancer', error);
    status.textContent = "La dictée n'a pas pu démarrer. Écris ton idée à la place.";
  }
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

async function send() {
  update({ sent: 'sending' });
  try {
    await sendResponse(answers());
    update({ sent: 'sent' });
  } catch (error) {
    console.error('Envoi de la réponse impossible', error);
    update({ sent: 'error' });
  }
}

const actions = {
  open: () => { update({ screen: 'intro' }); playIntro(); },
  story: () => { music.start(); update({ screen: 'story', story: 0 }); },
  'next-story': () => (state.story < STORY.length - 1 ? update({ story: state.story + 1 }) : update({ screen: 'game', step: 0 })),
  'prev-step': () => (state.step > 0 ? update({ step: state.step - 1 }) : update({ screen: 'story', story: STORY.length - 1 })),
  'next-step': () => (state.step < STEPS.length - 1 ? update({ step: state.step + 1 }) : update({ screen: 'end' })),
  restart: () => { update({ screen: 'intro', story: 0, step: 0, sent: 'idle' }); playIntro(); },
  copy: copySummary,
  send,
};

app.addEventListener('click', (event) => {
  if (event.target.closest('#mic')) { toggleDictation(); return; }
  const go = event.target.closest('[data-go]');
  if (go) {
    if (stopDictation) stopDictation();
    if (!['copy', 'send'].includes(go.dataset.go)) scene.boost();
    actions[go.dataset.go]();
    return;
  }
  const opt = event.target.closest('.opt');
  if (opt) update({ [opt.dataset.key]: Number(opt.dataset.index), sent: 'idle' });
});

// Les champs texte mettent l'état à jour sans redessiner, pour ne pas perdre le curseur.
app.addEventListener('input', (event) => {
  if (event.target.id === 'name') state = { ...state, name: event.target.value };
  if (event.target.id === 'idea') state = { ...state, idea: event.target.value };
});

render();

// Les polices ajoutées au projet Adobe Fonts rejoignent la liste toutes seules.
loadKitFonts(FONTS)
  .then((extra) => {
    if (extra.length === 0) return;
    fonts = [...FONTS, ...extra];
    if (state.screen === 'game') render();
  })
  .catch((error) => console.error('Polices Adobe non chargées, le jeu continue avec les autres.', error));

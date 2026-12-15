// Enchaînement des écrans : porte, histoire, logo, jeu, version finale.
import { createScene } from './scene.js';
import { STICKS } from './sticks.js';
import { STORY, INVITE, FONTS, SLOGAN, TONES, STEPS } from './data.js?v=5';
import { THEMES, DEFAULT_THEME } from './themes.js';
import { loadKitFonts } from './kit.js';
import { sendResponse } from './api.js';
import { createMusic } from './music.js?v=3';
import { voiceSupported, startDictation } from './voice.js';

const $ = (sel) => document.querySelector(sel);
const app = $('#app');
const music = createMusic($('#music'), $('#sound'));
const scene = createScene($('#gl'));

let fonts = FONTS;
let stopDictation = null;
let state = { screen: 'gate', story: 0, step: 0, palette: DEFAULT_THEME, font: 0, sticks: 0, tone: 0, name: '', idea: '', sent: 'idle', picks: { palette: [], font: [], sticks: [], tone: [] } };

const SEPARATOR = ' | ';
const NO_PICK = '(aucun choix)';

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

// Police de la maison (celle du récit), réglée dans polices/polices.css.
const HOUSE_STYLE = 'font-family:var(--titre);font-weight:var(--titre-graisse);text-transform:var(--titre-casse);letter-spacing:0';

function lockup({ slogan = true, mode = '', house = false } = {}) {
  const style = house ? HOUSE_STYLE : wordStyle(fonts[state.font]);
  return `<div class="lock"><div class="word" style="${style}">Runnacer</div>` +
    sticksSvg(state.sticks, mode) +
    (slogan ? `<p class="slogan"><span>${SLOGAN}</span></p>` : '') + '</div>';
}

function applyTheme() {
  const theme = THEMES[state.palette];
  const root = document.documentElement;
  root.style.setProperty('--bg', theme.bg);
  root.style.setProperty('--fg', theme.fg);
  root.style.setProperty('--acc', theme.acc);
  root.style.setProperty('--paper', theme.paper ?? theme.bg);
  root.style.setProperty('--word-fill', theme.word ?? theme.fg);
  root.style.setProperty('--glow', theme.glow ?? 'transparent');
  root.dataset.word = theme.word ? 'fill' : 'plain';
  root.dataset.glow = theme.glow ? 'on' : 'off';
  scene.setTheme(theme);
  scene.setMode(state.screen === 'game' || state.screen === 'end' ? 'game' : 'story');
}

function option(key, index, inner, extra = '', style = '') {
  const on = state.picks[key].includes(index);
  const shown = on && state[key] === index;
  return `<button class="opt ${extra}${on ? ' on' : ''}${shown ? ' shown' : ''}" data-key="${key}" data-index="${index}" aria-pressed="${on}" style="${style}">${inner}</button>`;
}

/** Une vignette d'ambiance : le vrai fond, un R dans la vraie couleur du logo, les bâtons dans l'accent. */
function swatch(theme, index) {
  const letter = theme.word
    ? `background:${theme.word};-webkit-background-clip:text;background-clip:text;color:transparent`
    : `color:${theme.fg}${theme.glow ? `;text-shadow:0 0 6px ${theme.glow},0 0 14px ${theme.glow}` : ''}`;
  const s = STICKS[state.sticks];
  const marks = `<svg class="sticks" viewBox="${s.viewBox}" style="fill:${theme.acc}" aria-hidden="true">${s.paths.map((d) => `<path d="${d}"/>`).join('')}</svg>`;
  return option('palette', index,
    `<span class="r" style="${letter}">R</span>${marks}<small style="background:${theme.bg};color:${theme.fg}">${theme.name}</small>`,
    'swatch', `background:${theme.paper ?? theme.bg}`);
}

function swatches() {
  let group = '';
  return THEMES.map((theme, index) => {
    const heading = theme.group === group ? '' : `<h3 class="group">${theme.group}</h3>`;
    group = theme.group;
    return heading + swatch(theme, index);
  }).join('');
}

/** Découpe une phrase en mots et en lettres, pour qu'elle se tape lettre après lettre. */
function handwritten(text) {
  let n = 0;
  return text.split(' ').map((word) =>
    `<b class="w">${[...word].map((char) => `<i style="--n:${n++}">${escapeHtml(char)}</i>`).join('')}</b>`).join(' ');
}

const optionRenderers = {
  palette: swatches,
  font: () => fonts.map((f, i) => option('font', i,
    `<span class="sample" style="${wordStyle(f)}">Runnacer</span><small>${f.name}</small>`)).join(''),
  sticks: () => STICKS.map((s, i) => option('sticks', i, `${sticksSvg(i)}<small>${s.name}</small>`)).join(''),
  tone: () => TONES.map((t, i) => option('tone', i, `${t.name}<small>${t.desc}</small>`, 'wide')).join(''),
  idea: () => `<label class="field">Ton prénom<input id="name" maxlength="40" autocomplete="given-name" value="${escapeHtml(state.name)}"></label>
    <label class="field">Ton idée<textarea id="idea" rows="4" maxlength="1500" placeholder="Ce que tu changerais, ce qui manque, ce qui te gêne...">${escapeHtml(state.idea)}</textarea></label>
    ${voiceSupported
    ? '<button class="ghost mic" id="mic" type="button" aria-pressed="false">Dicter mon idée</button>'
    : '<p class="hint">Pour parler au lieu d\'écrire, utilise le micro de ton clavier.</p>'}
    <p class="hint" id="micStatus" role="status"></p>`,
};

/** Les choix retenus pour une question, dans l'ordre où l'ami les a touchés. */
function picked(key, label) {
  const names = state.picks[key].map(label);
  return names.length > 0 ? names.join(SEPARATOR) : NO_PICK;
}

function answers() {
  return {
    palette: picked('palette', (i) => THEMES[i].name),
    font: picked('font', (i) => fonts[i].name),
    sticks: picked('sticks', (i) => `${STICKS[i].id} ${STICKS[i].name}`),
    slogan: SLOGAN,
    tone: picked('tone', (i) => TONES[i].name),
    name: state.name,
    idea: state.idea,
  };
}

function summary() {
  const a = answers();
  const lines = ['RUNNACER, ma version', `Couleur : ${a.palette}`, `Police : ${a.font}`, `Bâtons : ${a.sticks}`, `Ton : ${a.tone}`];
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
  story: () => `<div class="center"><p class="count">${state.story + 1} / ${STORY.length}</p>
    <h1 class="line hand" aria-label="${escapeHtml(STORY[state.story])}">${handwritten(STORY[state.story])}</h1>
    <button class="go" data-go="next-story">Suite</button></div>`,
  intro: () => `<div class="center">${lockup({ slogan: false, mode: 'draw', house: true })}
    <p class="tag"><span>Courir pour renaître</span></p>
    <p class="hint invite"><span>${INVITE}</span></p>
    <button class="go" data-go="game">Jouer</button></div>`,
  game: () => {
    const step = STEPS[state.step];
    return `<div class="game"><div class="preview">${lockup()}</div>
      <div class="panel"><p class="count">${state.step + 1} / ${STEPS.length}</p>
      <h2>${step.title}</h2><p class="hint">${step.hint}</p>${step.key === 'idea' ? '' : `<p class="multi" role="status">${pickCount(step.key)}</p>`}
      <div class="opts k-${step.key}">${optionRenderers[step.key]()}</div>
      <div class="nav"><button class="ghost" data-go="prev-step">Retour</button>
      <button class="go" data-go="next-step">${state.step === STEPS.length - 1 ? 'Voir ma version' : 'Suivant'}</button></div></div></div>`;
  },
  end: () => `<div class="end"><p class="count">Ta version de Runnacer</p>
    <div class="poster">${lockup({ mode: 'draw' })}</div>
    <pre class="recap">${escapeHtml(summary())}</pre>
    <div class="nav wrap"><button class="go" data-go="send" ${state.sent === 'sending' || state.sent === 'sent' ? 'disabled' : ''}>${state.sent === 'sent' ? 'Envoyé' : 'Envoyer à Louis'}</button>
    <button class="ghost" data-go="copy">Copier</button><button class="ghost" data-go="restart">Recommencer</button></div>
    <p class="hint" id="status" role="status">${SEND_STATUS[state.sent]}</p></div>`,
};

let lastView = '';

function render() {
  applyTheme();
  // Quand les polices Adobe arrivent, le même écran peut être redessiné.
  const view = `${state.screen}:${state.step}`;
  const listScroll = view === lastView ? app.querySelector('.opts')?.scrollTop ?? 0 : 0;
  const pageScroll = view === lastView ? app.scrollTop : 0;
  lastView = view;
  app.dataset.screen = state.screen;
  app.innerHTML = screens[state.screen]();
  const list = app.querySelector('.opts');
  if (list) list.scrollTop = listScroll;
  app.scrollTop = pageScroll;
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

function pickCount(key) {
  const count = state.picks[key].length;
  return `Tu peux en choisir plusieurs. ${count} retenu${count > 1 ? 's' : ''}.`;
}

/** Un toucher retient le choix et le montre ; un second toucher l'enlève. */
function togglePick(key, index) {
  const current = state.picks[key];
  const wasPicked = current.includes(index);
  const next = wasPicked ? current.filter((i) => i !== index) : [...current, index];
  const shown = !wasPicked ? index : index === state[key] ? next.at(-1) ?? state[key] : state[key];
  state = { ...state, [key]: shown, picks: { ...state.picks, [key]: next }, sent: 'idle' };

  applyTheme();
  app.querySelector('.preview').innerHTML = lockup();
  app.querySelector('.multi').textContent = pickCount(key);
  // Conserver les boutons en place garde le focus et la position dans la liste.
  for (const button of app.querySelectorAll('.opt')) {
    const optionIndex = Number(button.dataset.index);
    const on = next.includes(optionIndex);
    button.classList.toggle('on', on);
    button.classList.toggle('shown', on && optionIndex === shown);
    button.setAttribute('aria-pressed', String(on));
  }
}

const actions = {
  open: () => { music.start(); update({ screen: 'story', story: 0 }); },
  'next-story': () => (state.story < STORY.length - 1 ? update({ story: state.story + 1 }) : update({ screen: 'intro' })),
  game: () => update({ screen: 'game', step: 0 }),
  'prev-step': () => (state.step > 0 ? update({ step: state.step - 1 }) : update({ screen: 'intro' })),
  'next-step': () => (state.step < STEPS.length - 1 ? update({ step: state.step + 1 }) : update({ screen: 'end' })),
  restart: () => update({ screen: 'story', story: 0, step: 0, sent: 'idle', picks: { palette: [], font: [], sticks: [], tone: [] } }),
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
  if (opt) togglePick(opt.dataset.key, Number(opt.dataset.index));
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

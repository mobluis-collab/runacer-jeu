// Lit le projet Adobe Fonts et renvoie ses polices, pour qu'une police ajoutée
// sur fonts.adobe.com apparaisse dans le jeu sans toucher au code.

export const KIT_URL = 'https://use.typekit.net/ngj6lqx.css';

function prettyName(family) {
  return family.replace(/-/g, ' ').replace(/\b[a-z]/g, (c) => c.toUpperCase());
}

/** Extrait les familles et leurs graisses d'une feuille de style Adobe Fonts. */
export function parseKit(css) {
  const weights = new Map();
  for (const block of css.match(/@font-face\s*{[^}]*}/g) ?? []) {
    const family = block.match(/font-family:\s*"([^"]+)"/)?.[1];
    const weight = Number(block.match(/font-weight:\s*(\d+)/)?.[1] ?? 400);
    const italic = /font-style:\s*italic/.test(block);
    if (!family || italic) continue;
    weights.set(family, [...(weights.get(family) ?? []), weight]);
  }
  return [...weights].map(([family, list]) => ({
    id: `adobe-${family}`,
    name: prettyName(family),
    css: `'${family}', sans-serif`,
    weight: Math.max(...list),
    upper: true,
    track: '0',
    size: 1,
  }));
}

/** Polices du projet Adobe, sans celles déjà connues (comparées par leur déclaration css). */
export async function loadKitFonts(known) {
  const response = await fetch(KIT_URL);
  if (!response.ok) throw new Error(`Projet Adobe Fonts illisible (${response.status})`);
  const taken = new Set(known.map((font) => font.css.split(',')[0]));
  return parseKit(await response.text()).filter((font) => !taken.has(font.css.split(',')[0]));
}

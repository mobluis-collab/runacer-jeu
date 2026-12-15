// Envoi et lecture des réponses, stockées dans Supabase.
// La clé ci-dessous est la clé publique du projet : elle est faite pour être
// visible dans une page web. Elle permet seulement de déposer une réponse ;
// la lecture passe par list_responses, qui exige le code de Louis.

const API_URL = 'https://dwcuevoeaiomqivhjunf.supabase.co/rest/v1';
const PUBLIC_KEY = 'sb_publishable_yjqWBfepVxLMUeVIwXXNSg_njE_iGwQ';

const LIMITS = { palette: 1200, font: 1200, sticks: 400, slogan: 160, tone: 400, name: 40, idea: 1500 };

function headers(extra = {}) {
  return { apikey: PUBLIC_KEY, Authorization: `Bearer ${PUBLIC_KEY}`, 'Content-Type': 'application/json', ...extra };
}

/** Nettoie une réponse avant l'envoi : texte coupé aux longueurs acceptées par la base. */
export function cleanResponse(raw) {
  const cleaned = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    const value = String(raw[key] ?? '').trim().slice(0, max);
    cleaned[key] = value === '' ? null : value;
  }
  const missing = ['palette', 'font', 'sticks', 'slogan', 'tone'].filter((key) => cleaned[key] === null);
  if (missing.length > 0) throw new Error(`Réponse incomplète : ${missing.join(', ')}`);
  return cleaned;
}

export async function sendResponse(raw) {
  const response = await fetch(`${API_URL}/responses`, {
    method: 'POST',
    headers: headers({ Prefer: 'return=minimal' }),
    body: JSON.stringify(cleanResponse(raw)),
  });
  if (!response.ok) throw new Error(`Envoi refusé (${response.status})`);
}

/** Renvoie toutes les réponses, les plus récentes d'abord. Lève "Code incorrect" si le code est faux. */
export async function listResponses(code) {
  const response = await fetch(`${API_URL}/rpc/list_responses`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ p_code: code }),
  });
  if (response.ok) return response.json();
  const body = await response.json().catch(() => ({}));
  if (body.code === '28000') throw new Error('Code incorrect');
  throw new Error(`Lecture impossible (${response.status})`);
}

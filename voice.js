// Dictée : l'ami parle, le navigateur écrit. Disponible sur Chrome et Safari,
// absente de Firefox : dans ce cas le bouton n'est pas proposé.

const Recognition = window.SpeechRecognition ?? window.webkitSpeechRecognition;

export const voiceSupported = Boolean(Recognition);

const ERRORS = {
  'not-allowed': "Le micro est bloqué : autorise-le dans ton navigateur, ou écris ton idée.",
  'service-not-allowed': "Le micro est bloqué : autorise-le dans ton navigateur, ou écris ton idée.",
  'no-speech': "Je n'ai rien entendu. Réessaie en parlant plus près du micro.",
  'audio-capture': "Aucun micro trouvé sur cet appareil.",
  network: 'La dictée a besoin de connexion. Réessaie, ou écris ton idée.',
};

/**
 * Lance une dictée en français.
 * onText reçoit le texte reconnu (définitif) à ajouter, onState l'état 'on' | 'off',
 * onError un message lisible. Renvoie une fonction pour arrêter.
 */
export function startDictation({ onText, onState, onError }) {
  const recognition = new Recognition();
  recognition.lang = 'fr-FR';
  recognition.continuous = true;
  recognition.interimResults = false;
  recognition.onresult = (event) => {
    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      if (event.results[i].isFinal) onText(event.results[i][0].transcript.trim());
    }
  };
  recognition.onerror = (event) => {
    if (event.error === 'aborted') return;
    console.error('Dictée interrompue', event.error);
    onError(ERRORS[event.error] ?? "La dictée s'est arrêtée. Réessaie, ou écris ton idée.");
  };
  recognition.onstart = () => onState('on');
  recognition.onend = () => onState('off');
  recognition.start();
  return () => recognition.stop();
}

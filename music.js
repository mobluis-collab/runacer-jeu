// Musique de fond. Le fichier n'est pas fourni : il suffit de déposer un MP3
// nommé musique.mp3 dans presentation/audio/ pour que le bouton apparaisse.
// Les navigateurs interdisent le son avant un premier clic : la musique
// démarre donc quand l'ami appuie sur « Lancer ».

const TRACK = 'audio/musique.mp3';
const VOLUME = 0.45;

export async function createMusic(button) {
  const probe = await fetch(TRACK, { method: 'HEAD' }).catch((error) => {
    console.error('Musique introuvable', error);
    return null;
  });
  if (!probe?.ok) return { start() {} };


  const audio = new Audio(TRACK);
  audio.loop = true;
  audio.volume = VOLUME;
  const show = () => {
    button.textContent = audio.paused ? 'Son coupé' : 'Son';
    button.setAttribute('aria-pressed', String(!audio.paused));
  };
  const play = () => audio.play().then(show).catch((error) => {
    console.error('Lecture de la musique refusée', error);
    show();
  });
  button.hidden = false;
  button.addEventListener('click', () => {
    if (audio.paused) play();
    else { audio.pause(); show(); }
  });
  show();
  return { start() { if (audio.paused) play(); } };
}

// Musique de fond. fond.mp3 est le morceau original publié avec le site.
// Un fichier musique.mp3 déposé à côté (jamais publié) le remplace sur cet ordinateur.
// Les navigateurs interdisent le son avant un premier clic : la musique
// démarre donc quand l'ami appuie sur « Lancer ».

const TRACKS = ['audio/musique.mp3', 'audio/fond.mp3'];
const VOLUME = 0.45;

/** Premier fichier de la liste qui existe, ou null. */
async function findTrack() {
  for (const track of TRACKS) {
    try {
      const probe = await fetch(track, { method: 'HEAD' });
      if (probe.ok) return track;
    } catch (error) {
      console.error('Musique injoignable', track, error);
    }
  }
  return null;
}

export async function createMusic(button) {
  const TRACK = await findTrack();
  if (!TRACK) return { start() {} };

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

const VOLUME = 0.45;
const LOCAL_TRACK = 'audio/musique.mp3';
const LOCAL_HOSTS = ['localhost', '127.0.0.1', '[::1]'];

export function createMusic(audio, button) {
  let started = false;
  audio.volume = VOLUME;

  // Sur le serveur local, le fichier privé peut remplacer le morceau déjà préchargé.
  if (LOCAL_HOSTS.includes(location.hostname)) {
    fetch(LOCAL_TRACK, { method: 'HEAD' }).then((response) => {
      if (response.ok && !started) audio.src = LOCAL_TRACK;
    }).catch(() => {});
  }

  const show = () => {
    button.hidden = false;
    button.textContent = audio.paused ? 'Son coupé' : 'Son';
    button.setAttribute('aria-pressed', String(!audio.paused));
  };
  const play = () => {
    started = true;
    // Appeler play dans le geste utilisateur, même si les données arrivent encore.
    audio.play().catch((error) => {
      if (error.name !== 'AbortError') console.error('Lecture de la musique impossible', error);
    }).finally(show);
    show();
  };
  audio.addEventListener('loadedmetadata', show);
  audio.addEventListener('play', show);
  audio.addEventListener('pause', show);
  if (audio.readyState >= HTMLMediaElement.HAVE_METADATA) show();
  button.addEventListener('click', () => {
    if (audio.paused) play();
    else audio.pause();
  });
  return { start: play };
}

// Contenu de la présentation : tout ce que les amis lisent et choisissent.

export const STORY = [
  "Il existe des centaines de façons d'être dans l'excès.",
  'On peut être excessif dans ses relations, dans le travail, dans la fête, dans le sport, dans sa consommation.',
  'Mais tous ces excès se distinguent en deux catégories.',
  'Il y a ceux qui détruisent ta vie, ton entourage, ta psyché.',
  "Et il y a ceux qui peuvent te reconstruire, t'aider à gagner confiance en toi, à aller au bout de tes projets.",
];

export const INVITE = 'Aide-moi à choisir sa couleur, sa police et son ton.';

export const PALETTES = [
  { id: 'sang', name: 'Sang', bg: '#0b0b0a', fg: '#ebe4cf', acc: '#c1121f' },
  { id: 'acide', name: 'Acide', bg: '#0c0c0b', fg: '#ebe4cf', acc: '#c9d53a' },
  { id: 'nicotine', name: 'Nicotine', bg: '#141310', fg: '#f1ead2', acc: '#e8c52a' },
  { id: 'nuit', name: 'Nuit', bg: '#14112e', fg: '#f4f1ea', acc: '#ff4a1c' },
  { id: 'epingle', name: 'Épingle', bg: '#0b0b0b', fg: '#f3eedf', acc: '#ff2e88' },
  { id: 'stade', name: 'Stade', bg: '#15100b', fg: '#f4e6c3', acc: '#e8a317' },
  { id: 'papier', name: 'Papier', bg: '#ebe4cf', fg: '#0b0b0a', acc: '#c1121f' },
];

export const FONTS = [
  { id: 'carbon', name: 'Carbon', css: "'t26-carbon', monospace", weight: 700, upper: true, track: '-0.02em', size: 1 },
  { id: 'anton', name: 'Affiche', css: "'Anton', sans-serif", weight: 400, upper: true, track: '0.01em', size: 1.22 },
  { id: 'bodoni', name: 'Seattle', css: "'Bodoni Moda', serif", weight: 900, upper: true, track: '-0.05em', size: 1.02 },
  { id: 'pirata', name: 'Cuir', css: "'Pirata One', serif", weight: 400, upper: false, track: '0.01em', size: 1.3 },
  { id: 'fraktur', name: 'Gothique', css: "'UnifrakturCook', serif", weight: 700, upper: false, track: '0', size: 1.3 },
  { id: 'metal', name: 'Métal', css: "'Metal Mania', serif", weight: 400, upper: false, track: '0.01em', size: 1.15 },
  { id: 'rocker', name: 'Rocker', css: "'New Rocker', serif", weight: 400, upper: false, track: '0', size: 1.15 },
  { id: 'marker', name: 'Marqueur', css: "'Permanent Marker', cursive", weight: 400, upper: false, track: '0', size: 1.05 },
  { id: 'salt', name: 'Griffé', css: "'Rock Salt', cursive", weight: 400, upper: false, track: '0', size: 0.74 },
  { id: 'graff', name: 'Graff', css: "'Sedgwick Ave Display', cursive", weight: 400, upper: false, track: '0', size: 1.2 },
  { id: 'spray', name: 'Bombe', css: "'Rubik Spray Paint', sans-serif", weight: 400, upper: true, track: '-0.02em', size: 0.86 },
  { id: 'worn', name: 'Usé', css: "'Rubik Distressed', sans-serif", weight: 400, upper: true, track: '-0.02em', size: 0.86 },
  { id: 'stencil', name: 'Pochoir', css: "'Black Ops One', sans-serif", weight: 400, upper: true, track: '0', size: 0.92 },
  { id: 'type', name: 'Machine', css: "'Special Elite', monospace", weight: 400, upper: true, track: '0', size: 0.98 },
  { id: 'tour', name: 'Tournée', css: "'Staatliches', sans-serif", weight: 400, upper: true, track: '0.02em', size: 1.22 },
  { id: 'slab', name: 'Stade', css: "'Alfa Slab One', serif", weight: 400, upper: true, track: '-0.02em', size: 0.92 },
  { id: 'rye', name: 'Saloon', css: "'Rye', serif", weight: 400, upper: true, track: '0', size: 0.86 },
  { id: 'neon', name: 'Néon', css: "'Monoton', sans-serif", weight: 400, upper: true, track: '0', size: 0.8 },
];

export const SLOGANS = [
  'Courir pour renaître.',
  "Change d'addiction.",
  'Reste accro. Change de dose.',
  "La seule ligne qu'on suit, c'est la ligne d'arrivée.",
  'Accro au bitume.',
  'Le running ne sauve pas tout. Mais il peut te sauver.',
];

export const TONES = [
  { id: 'cru', name: 'Sombre et cru', desc: 'On dit les choses comme elles sont.' },
  { id: 'insolent', name: 'Insolent et drôle', desc: "On rigole de tout, surtout de nous." },
  { id: 'fier', name: 'Fier et fédérateur', desc: 'Une bande, un blouson, un cri.' },
  { id: 'pudique', name: 'Pudique', desc: 'Peu de mots, beaucoup de silence.' },
];

export const STEPS = [
  { key: 'palette', title: 'Quelle couleur ?', hint: 'Touche une couleur : tout change autour de toi.' },
  { key: 'font', title: 'Quelle police ?', hint: 'Le nom de la marque dans toutes ses tenues. Fais défiler.' },
  { key: 'sticks', title: 'Quels bâtons ?', hint: 'Six traits sur un mur : un par jour tenu.' },
  { key: 'slogan', title: 'Quelle phrase ?', hint: 'Celle que tu porterais sur un t-shirt.' },
  { key: 'tone', title: 'Quel ton ?', hint: 'Comment la marque doit te parler.' },
  { key: 'idea', title: 'Ton idée', hint: "Une critique, une envie, un truc qui manque. Lâche-toi." },
];

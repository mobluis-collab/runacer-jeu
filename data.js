// Contenu de la présentation : tout ce que les amis lisent et choisissent.

export const STORY = [
  "Il existe des centaines de façons d'être dans l'excès.",
  'On peut être excessif dans ses relations, dans le travail, dans la fête, dans le sport ou bien dans sa consommation de produits.',
  'Mais dans tous ces excès se distinguent deux catégories.',
  'Il y a ceux qui détruisent ta vie, ton entourage, ta psyché.',
  "Et il y a ceux qui peuvent t'aider à te reconstruire, à gagner confiance en toi et à réaliser tes rêves.",
];

export const INVITE = 'Aide-moi à choisir sa couleur, sa police et son ton.';

export const FONTS = [
  { id: 'carbon', name: "Carbon", css: "'t26-carbon', monospace", weight: 700, upper: true, track: '-0.02em', size: 1 },
  { id: 'anton', name: "Affiche", css: "'Anton', sans-serif", weight: 400, upper: true, track: '0.01em', size: 1.22 },
  { id: 'bebas', name: "Bloc", css: "'Bebas Neue', sans-serif", weight: 400, upper: true, track: '0.02em', size: 1.25 },
  { id: 'sixcaps', name: "Étroit", css: "'Six Caps', sans-serif", weight: 400, upper: true, track: '0.03em', size: 1.7 },
  { id: 'shoulders', name: "Chicago", css: "'Big Shoulders Display', sans-serif", weight: 900, upper: true, track: '0', size: 1.25 },
  { id: 'archivo', name: "Massif", css: "'Archivo Black', sans-serif", weight: 400, upper: true, track: '-0.02em', size: 0.92 },
  { id: 'tour', name: "Tournée", css: "'Staatliches', sans-serif", weight: 400, upper: true, track: '0.02em', size: 1.22 },
  { id: 'bodoni', name: "Seattle", css: "'Bodoni Moda', serif", weight: 900, upper: true, track: '-0.05em', size: 1.02 },
  { id: 'abril', name: "Magazine", css: "'Abril Fatface', serif", weight: 400, upper: true, track: '-0.01em', size: 1 },
  { id: 'ultra', name: "Western gras", css: "'Ultra', serif", weight: 400, upper: true, track: '-0.01em', size: 0.84 },
  { id: 'slab', name: "Stade", css: "'Alfa Slab One', serif", weight: 400, upper: true, track: '-0.02em', size: 0.92 },
  { id: 'rye', name: "Saloon", css: "'Rye', serif", weight: 400, upper: true, track: '0', size: 0.86 },
  { id: 'pirata', name: "Cuir", css: "'Pirata One', serif", weight: 400, upper: false, track: '0.01em', size: 1.3 },
  { id: 'fraktur', name: "Gothique", css: "'UnifrakturCook', serif", weight: 700, upper: false, track: '0', size: 1.3 },
  { id: 'grenze', name: "Cathédrale", css: "'Grenze Gotisch', serif", weight: 900, upper: false, track: '0', size: 1.25 },
  { id: 'metal', name: "Métal", css: "'Metal Mania', serif", weight: 400, upper: false, track: '0.01em', size: 1.15 },
  { id: 'rocker', name: "Rocker", css: "'New Rocker', serif", weight: 400, upper: false, track: '0', size: 1.15 },
  { id: 'creep', name: "Série B", css: "'Creepster', cursive", weight: 400, upper: true, track: '0.02em', size: 1.2 },
  { id: 'nosifer', name: "Hémoglobine", css: "'Nosifer', cursive", weight: 400, upper: true, track: '0', size: 0.66 },
  { id: 'butcher', name: "Boucher", css: "'Butcherman', cursive", weight: 400, upper: true, track: '0', size: 1 },
  { id: 'marker', name: "Marqueur", css: "'Permanent Marker', cursive", weight: 400, upper: false, track: '0', size: 1.05 },
  { id: 'salt', name: "Griffé", css: "'Rock Salt', cursive", weight: 400, upper: false, track: '0', size: 0.74 },
  { id: 'graff', name: "Graff", css: "'Sedgwick Ave Display', cursive", weight: 400, upper: false, track: '0', size: 1.2 },
  { id: 'brush', name: "Pinceau", css: "'Caveat Brush', cursive", weight: 400, upper: false, track: '0', size: 1.35 },
  { id: 'reenie', name: "Stylo bille", css: "'Reenie Beanie', cursive", weight: 400, upper: false, track: '0', size: 1.5 },
  { id: 'dafoe', name: "Blouson", css: "'Mr Dafoe', cursive", weight: 400, upper: false, track: '0', size: 1.25 },
  { id: 'yellow', name: "Garage", css: "'Yellowtail', cursive", weight: 400, upper: false, track: '0', size: 1.25 },
  { id: 'shrik', name: "Seventies", css: "'Shrikhand', serif", weight: 400, upper: false, track: '0', size: 1.05 },
  { id: 'spray', name: "Bombe", css: "'Rubik Spray Paint', sans-serif", weight: 400, upper: true, track: '-0.02em', size: 0.86 },
  { id: 'worn', name: "Usé", css: "'Rubik Distressed', sans-serif", weight: 400, upper: true, track: '-0.02em', size: 0.86 },
  { id: 'wet', name: "Peinture fraîche", css: "'Rubik Wet Paint', sans-serif", weight: 400, upper: true, track: '-0.02em', size: 0.86 },
  { id: 'burned', name: "Brûlé", css: "'Rubik Burned', sans-serif", weight: 400, upper: true, track: '-0.02em', size: 0.86 },
  { id: 'glitch', name: "Glitch", css: "'Rubik Glitch', sans-serif", weight: 400, upper: true, track: '-0.02em', size: 0.86 },
  { id: 'frijole', name: "Fanzine", css: "'Frijole', cursive", weight: 400, upper: true, track: '0', size: 0.8 },
  { id: 'bangers', name: "Comics", css: "'Bangers', cursive", weight: 400, upper: true, track: '0.03em', size: 1.2 },
  { id: 'sketch', name: "Crayonné", css: "'Cabin Sketch', cursive", weight: 700, upper: true, track: '0', size: 1 },
  { id: 'chalk', name: "Tableau noir", css: "'Fredericka the Great', serif", weight: 400, upper: true, track: '0', size: 0.95 },
  { id: 'stencil', name: "Pochoir", css: "'Black Ops One', sans-serif", weight: 400, upper: true, track: '0', size: 0.92 },
  { id: 'crate', name: "Caisse", css: "'Stardos Stencil', serif", weight: 700, upper: true, track: '0', size: 1 },
  { id: 'type', name: "Machine", css: "'Special Elite', monospace", weight: 400, upper: true, track: '0', size: 0.98 },
  { id: 'vt', name: "Terminal", css: "'VT323', monospace", weight: 400, upper: true, track: '0.02em', size: 1.45 },
  { id: 'arcade', name: "Arcade", css: "'Press Start 2P', monospace", weight: 400, upper: true, track: '0', size: 0.6 },
  { id: 'bungee', name: "Enseigne", css: "'Bungee', sans-serif", weight: 400, upper: true, track: '0', size: 0.84 },
  { id: 'faster', name: "Vitesse", css: "'Faster One', sans-serif", weight: 400, upper: true, track: '0', size: 0.82 },
  { id: 'orbitron', name: "Futur", css: "'Orbitron', sans-serif", weight: 900, upper: true, track: '0', size: 0.84 },
  { id: 'neon', name: "Néon", css: "'Monoton', sans-serif", weight: 400, upper: true, track: '0', size: 0.8 },
];

export const SLOGAN = 'Courir pour renaître.';

export const TONES = [
  { id: 'cru', name: 'Sombre et cru', desc: 'On dit les choses comme elles sont.' },
  { id: 'insolent', name: 'Insolent et drôle', desc: "On rigole de tout, surtout de nous." },
  { id: 'fier', name: 'Fier et fédérateur', desc: 'Une bande, un blouson, un cri.' },
  { id: 'pudique', name: 'Pudique', desc: 'Peu de mots, beaucoup de silence.' },
];

export const STEPS = [
  { key: 'palette', title: 'Quelle ambiance ?', hint: 'Dégradés, néons, motifs, couleurs franches. Touche, tout change autour de toi.' },
  { key: 'font', title: 'Quelle police ?', hint: 'Le nom de la marque dans toutes ses tenues. Fais défiler.' },
  { key: 'sticks', title: 'Quels bâtons ?', hint: 'Six traits sur un mur : un par jour tenu.' },
  { key: 'tone', title: 'Quel ton ?', hint: 'Comment la marque doit te parler.' },
  { key: 'idea', title: 'Ton idée', hint: "Une critique, une envie, un truc qui manque. Lâche-toi." },
];

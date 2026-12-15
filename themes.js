// Les ambiances proposées à la question « Quelle couleur ? ».
// Une ambiance, c'est plus que trois couleurs :
//   bg     couleur pleine de référence (bandes de texte, panneaux)
//   paper  fond réel de la page : dégradé ou motif CSS (par défaut, bg)
//   fg     couleur du texte            acc   couleur des bâtons et des boutons
//   word   remplissage du logo en dégradé (par défaut, fg)
//   glow   halo lumineux autour du logo, façon néon
//   duo    [ombres, lumières] pour teinter les photos (par défaut, tiré de acc)

const plain = (group) => (name, bg, fg, acc) => ({ group, name, bg, fg, acc });
const dark = plain('Fond sombre');
const bold = plain('Fond de couleur');
const light = plain('Fond clair');

const stripes = (angle, a, b, size) => `repeating-linear-gradient(${angle}deg, ${a} 0 ${size}px, ${b} ${size}px ${size * 2}px)`;
const tartan = (base, line) => [
  `repeating-linear-gradient(0deg, ${line} 0 2px, transparent 2px 46px)`,
  `repeating-linear-gradient(90deg, ${line} 0 2px, transparent 2px 46px)`,
  'repeating-linear-gradient(0deg, #0007 0 22px, transparent 22px 46px)',
  'repeating-linear-gradient(90deg, #0007 0 22px, transparent 22px 46px)',
  base,
].join(', ');

export const THEMES = [
  // Dégradés
  { group: 'Dégradés', name: 'Aube 5 h 47', bg: '#1b1640', paper: 'linear-gradient(180deg, #0a1030 0%, #3a2a6b 48%, #f0a36b 100%)', fg: '#fff6ea', acc: '#ffd166', duo: ['#0a1030', '#f0a36b'] },
  { group: 'Dégradés', name: 'Coucher de soleil', bg: '#3a0d3f', paper: 'linear-gradient(180deg, #2b0a3d, #c2185b 58%, #ff8a3d)', fg: '#fff3e0', acc: '#ffe14d', duo: ['#2b0a3d', '#ff8a3d'] },
  { group: 'Dégradés', name: 'Lave', bg: '#1a0505', paper: 'radial-gradient(circle at 50% 112%, #ff5a1f, #8a0f0f 46%, #0b0505 82%)', fg: '#ffe9d6', acc: '#ffb703', duo: ['#0b0505', '#ff5a1f'] },
  { group: 'Dégradés', name: 'Aurore boréale', bg: '#06222a', paper: 'linear-gradient(160deg, #03121c, #0b4f4a 52%, #7a2ea6)', fg: '#eafff7', acc: '#b6ff3b', duo: ['#03121c', '#3ff0c0'] },
  { group: 'Dégradés', name: 'Marée noire', bg: '#10141f', paper: 'linear-gradient(135deg, #0b0b12, #1b3a4b 38%, #5b2a86 68%, #0b0b12)', fg: '#e8f1f2', acc: '#7df9c1', duo: ['#0b0b12', '#8a6bd6'] },
  { group: 'Dégradés', name: 'Sang séché', bg: '#2a0609', paper: 'radial-gradient(circle at 30% 20%, #6a0c12, #1a0406 72%)', fg: '#f0dfd9', acc: '#ff3b2f', duo: ['#1a0406', '#e04a3a'] },
  { group: 'Dégradés', name: 'Gueule de bois', bg: '#4a4936', paper: 'linear-gradient(180deg, #33321f, #8c8a5a)', fg: '#f4f0d8', acc: '#14140c', duo: ['#1c1b10', '#c9c68a'] },
  { group: 'Dégradés', name: 'Bleu de travail', bg: '#0d2148', paper: 'linear-gradient(180deg, #123070, #081430)', fg: '#e6ecf7', acc: '#ff8a1f', duo: ['#081430', '#8fb0ff'] },
  { group: 'Dégradés', name: 'Cuir fauve', bg: '#4a2812', paper: 'linear-gradient(145deg, #7a4420, #2e1608)', fg: '#f4e3c8', acc: '#0b0b0a', duo: ['#2e1608', '#e0a060'] },
  { group: 'Dégradés', name: 'Piscine vide', bg: '#1d6f7f', paper: 'linear-gradient(180deg, #6cc7c9, #1d6f7f 60%, #0f3a44)', fg: '#f6ecd0', acc: '#f2b91e', duo: ['#0f3a44', '#a8ecec'] },

  // Néons et métaux
  { group: 'Néons et métaux', name: 'Néon rose', bg: '#0a0510', fg: '#ff4fd8', acc: '#35f2ff', glow: '#ff2bd1', duo: ['#0a0510', '#ff4fd8'] },
  { group: 'Néons et métaux', name: 'Néon vert', bg: '#030a06', fg: '#7dff6b', acc: '#f7ff3c', glow: '#3dff2a', duo: ['#030a06', '#7dff6b'] },
  { group: 'Néons et métaux', name: 'Enseigne rouge', bg: '#100305', fg: '#ff4a4a', acc: '#ffd9d9', glow: '#ff1f1f', duo: ['#100305', '#ff4a4a'] },
  { group: 'Néons et métaux', name: 'Néon bleu nuit', bg: '#03050f', fg: '#6fa8ff', acc: '#ff5fa2', glow: '#2e7dff', duo: ['#03050f', '#6fa8ff'] },
  { group: 'Néons et métaux', name: 'Chrome', bg: '#0c0c0d', fg: '#e9ebee', acc: '#e63946', word: 'linear-gradient(180deg, #ffffff 0%, #9aa0a6 44%, #34373c 50%, #c9ccd1 62%, #f4f5f6 100%)', duo: ['#0c0c0d', '#d7dade'] },
  { group: 'Néons et métaux', name: 'Or', bg: '#0d0a05', fg: '#f5e3a8', acc: '#f5d061', word: 'linear-gradient(180deg, #fff3b0 0%, #e0a100 48%, #7a4b00 54%, #f0c24a 100%)', duo: ['#0d0a05', '#f0c24a'] },
  { group: 'Néons et métaux', name: 'Flamme', bg: '#0b0605', fg: '#ffd9a8', acc: '#ff7a00', word: 'linear-gradient(180deg, #fff200 0%, #ff7a00 55%, #d00000 100%)', duo: ['#0b0605', '#ff7a00'] },
  { group: 'Néons et métaux', name: 'Glace', bg: '#06101c', fg: '#dff4ff', acc: '#9be7ff', word: 'linear-gradient(180deg, #ffffff 0%, #9be7ff 50%, #3a86ff 100%)', duo: ['#06101c', '#9be7ff'] },
  { group: 'Néons et métaux', name: 'Toxique', bg: '#0a0f04', fg: '#e9ffd0', acc: '#f7ff3c', word: 'linear-gradient(180deg, #f7ff3c, #5dff3b)', glow: '#5dff3b', duo: ['#0a0f04', '#b8ff3b'] },
  { group: 'Néons et métaux', name: 'Bonbon', bg: '#1b0f2e', fg: '#fbe9ff', acc: '#ffffff', word: 'linear-gradient(90deg, #ff5fa2, #ffd166, #5ce1e6)', duo: ['#1b0f2e', '#ff9ad0'] },
  { group: 'Néons et métaux', name: 'Reggae', bg: '#0b0b0a', fg: '#f4f1ea', acc: '#f6c700', word: 'linear-gradient(90deg, #e03a3e 0 33%, #f6c700 33% 66%, #2e8b57 66%)', duo: ['#0b0b0a', '#f6c700'] },

  // Motifs
  { group: 'Motifs', name: 'Flanelle rouge', bg: '#5c0f0f', paper: tartan('#8a1717', '#f2c81b55'), fg: '#f6efe0', acc: '#f2c81b', duo: ['#2a0505', '#ff8a6a'] },
  { group: 'Motifs', name: 'Flanelle verte', bg: '#173524', paper: tartan('#215238', '#f6efe055'), fg: '#f1ead2', acc: '#e8a317', duo: ['#0b1a12', '#9fd6a8'] },
  { group: 'Motifs', name: 'Damier', bg: '#0b0b0b', paper: 'repeating-conic-gradient(#0b0b0b 0 25%, #2a2a2a 0 50%) 0 0 / 64px 64px', fg: '#f3eedf', acc: '#ff2e88', duo: ['#0b0b0b', '#f3eedf'] },
  { group: 'Motifs', name: 'Chantier', bg: '#0b0b0a', paper: stripes(135, '#f2c81b', '#0b0b0a', 30), fg: '#ffffff', acc: '#f2c81b', duo: ['#0b0b0a', '#f2c81b'] },
  { group: 'Motifs', name: 'Taule', bg: '#111112', paper: stripes(0, '#1f1f22', '#0c0c0d', 22), fg: '#ebe4cf', acc: '#ff6a1a', duo: ['#0c0c0d', '#ff9a5a'] },
  { group: 'Motifs', name: 'Pop', bg: '#f5e000', paper: 'radial-gradient(#ff2e88 24%, transparent 26%) 0 0 / 16px 16px, #f5e000', fg: '#0b0b0b', acc: '#1432d9', duo: ['#1432d9', '#fff7a0'] },
  { group: 'Motifs', name: 'Soleil levant', bg: '#b0101c', paper: 'repeating-conic-gradient(from 0deg at 50% 62%, #c1121f 0 10deg, #96101a 10deg 20deg)', fg: '#f6efe0', acc: '#0b0b0a', duo: ['#3a0408', '#ffb0a0'] },
  { group: 'Motifs', name: 'Cassette VHS', bg: '#10123a', paper: 'repeating-linear-gradient(0deg, transparent 0 2px, #0007 2px 4px), linear-gradient(90deg, #1a0633, #062a4a)', fg: '#eafcff', acc: '#ff2bd1', duo: ['#0a0420', '#5ce1e6'] },
  { group: 'Motifs', name: 'Papier millimétré', bg: '#f1ead2', paper: 'linear-gradient(#10241a22 1px, transparent 1px) 0 0 / 22px 22px, linear-gradient(90deg, #10241a22 1px, transparent 1px) 0 0 / 22px 22px, #f1ead2', fg: '#10241a', acc: '#c1121f', duo: ['#10241a', '#f1ead2'] },
  { group: 'Motifs', name: 'Marinière', bg: '#f4f1ea', paper: stripes(0, '#f4f1ea', '#14245c', 20), fg: '#0b0b0a', acc: '#c1121f', duo: ['#14245c', '#f4f1ea'] },
  { group: 'Motifs', name: 'Ruban de scène', bg: '#0b0b0a', paper: stripes(45, '#0b0b0a', '#c1121f', 14), fg: '#f6efe0', acc: '#f6efe0', duo: ['#0b0b0a', '#ff6a6a'] },

  // Ton sur ton
  { group: 'Ton sur ton', name: 'Tout rouge', bg: '#a80f1b', fg: '#ffd5d5', acc: '#5a0509' },
  { group: 'Ton sur ton', name: 'Tout bleu', bg: '#1432a8', fg: '#cfd9ff', acc: '#08154f' },
  { group: 'Ton sur ton', name: 'Tout vert', bg: '#1e6a45', fg: '#d3f2df', acc: '#0a2a1b' },
  { group: 'Ton sur ton', name: 'Tout jaune', bg: '#f2c81b', fg: '#5a4800', acc: '#8a6f00' },
  { group: 'Ton sur ton', name: 'Tout rose', bg: '#ff5fa2', fg: '#6a0f38', acc: '#a81e5e' },
  { group: 'Ton sur ton', name: 'Fantôme', bg: '#101010', fg: '#9a9a94', acc: '#5a5a55' },
  { group: 'Ton sur ton', name: 'Clinique', bg: '#f7f7f5', fg: '#1a1a1a', acc: '#9aa0a6' },
  { group: 'Ton sur ton', name: 'Jean', bg: '#2f4a6d', fg: '#dfe8f2', acc: '#f0c05a' },

  // Fond sombre
  dark('Sang', '#0b0b0a', '#ebe4cf', '#c1121f'), dark('Braise', '#100807', '#f5e1d4', '#ff3b2f'), dark('Bordeaux', '#160709', '#f0dfd9', '#a8243a'),
  dark('Rouille', '#120c09', '#ead9c6', '#b5512a'), dark('Orange brûlé', '#0d0a08', '#f2e8da', '#ff6a1a'), dark('Cuivre', '#100c0a', '#f0e2d0', '#c77b3f'),
  dark('Stade', '#15100b', '#f4e6c3', '#e8a317'), dark('Nicotine', '#141310', '#f1ead2', '#e8c52a'), dark('Acide', '#0c0c0b', '#ebe4cf', '#c9d53a'),
  dark('Poison', '#08100a', '#e2f0df', '#5dff3b'), dark('Kaki', '#0f100b', '#e4e2cf', '#8a8f3c'), dark('Forêt', '#0a1410', '#e6eadf', '#d9a441'),
  dark('Menthe', '#0a0f0d', '#e6efe9', '#2fe6a0'), dark('Pétrole', '#071316', '#e3ece9', '#1fb5a8'), dark('Glacier', '#0a0e12', '#e9f2f7', '#7fd6ff'),
  dark('Néon bleu', '#07090f', '#e8eef5', '#2e7dff'), dark('Minuit', '#0a0d1f', '#e6e9f7', '#f2c230'), dark('Nuit', '#14112e', '#f4f1ea', '#ff4a1c'),
  dark('Ultraviolet', '#0e0a17', '#ece6f5', '#9b5cff'), dark('Prune', '#170b17', '#f1e3ee', '#e85aa8'), dark('Épingle', '#0b0b0b', '#f3eedf', '#ff2e88'),
  dark('Bubblegum', '#120a10', '#f7e6f0', '#ff7ac8'), dark('Asphalte', '#1a1a1a', '#e6e6e3', '#ff5a36'), dark('Noir total', '#000000', '#ffffff', '#ffffff'),

  // Fond de couleur
  bold('Rouge vif', '#c1121f', '#f6efe0', '#0b0b0a'), bold('Orange', '#f05a1a', '#0b0b0a', '#f4f1ea'), bold('Jaune taxi', '#f2c81b', '#0b0b0a', '#c1121f'),
  bold('Rose punk', '#ff2e88', '#0b0b0b', '#f5e000'), bold('Violet', '#5a2ea6', '#f4f1ea', '#c9f03a'), bold('Bleu Klein', '#1432d9', '#f4f1ea', '#ffd400'),
  bold('Turquoise', '#16a3a0', '#0b0b0a', '#f6efe0'), bold('Vert bouteille', '#0f4a35', '#f1ead2', '#e8c52a'), bold('Kaki armée', '#5b5f35', '#f1ead2', '#0b0b0a'),
  bold('Marron cuir', '#4a2c1a', '#f1e3c8', '#e8a317'),

  // Fond clair
  light('Papier', '#ebe4cf', '#0b0b0a', '#c1121f'), light('Blanc et bleu', '#f4f1ea', '#0b0b0a', '#1432d9'), light('Crème et vert', '#f1ead2', '#10241a', '#1e7a4f'),
  light('Béton', '#cfcfca', '#0b0b0a', '#ff4a1c'), light('Rose pâle', '#f6d9df', '#1a0b10', '#c1121f'), light('Kraft', '#c9a878', '#1a120a', '#7a1e12'),
  light('Ciel', '#cfe4f2', '#0a1622', '#e8351e'), light('Menthe pâle', '#d9efe2', '#0b1a12', '#ff2e88'), light('Blanc pur', '#ffffff', '#000000', '#000000'),
];

/** Indice de l'ambiance affichée au départ. */
export const DEFAULT_THEME = THEMES.findIndex((theme) => theme.name === 'Sang');

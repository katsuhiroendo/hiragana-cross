const kinds = ['cracker', 'kusudama', 'applause'];
const palettes = [
  ['#ffd44d', '#ff7386', '#76ebd1', '#ae92ff', '#fff'],
  ['#ff9e54', '#ea759e', '#ffe67f', '#72d9f5', '#fff'],
  ['#ffcb66', '#77ede9', '#b4a2ff', '#ff839d', '#fff']
];

let removalTimer;

export const celebrationKind = stage => kinds[stage % kinds.length];

function element(className, text) {
  const node = document.createElement('span');
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

export function showCelebration(container, stage) {
  clearTimeout(removalTimer);
  const kind = celebrationKind(stage);
  const art = element('party-art');
  if (kind === 'cracker') {
    art.append(element('cracker-cone left'), element('cracker-cone right'));
  } else if (kind === 'kusudama') {
    art.append(element('party-string'), element('ball-half left'), element('ball-half right'), element('party-ribbon'));
  } else {
    art.append(element('clap side-left', '👏'), element('clap main-clap', '👏'), element('clap side-right', '👏'));
  }
  const confetti = element('party-confetti');
  const palette = palettes[Math.floor(stage / 3) % palettes.length];
  for (let i = 0; i < 40; i++) {
    const piece = element('party-piece', i % 6 === 0 ? '✦' : '');
    const angle = (i * 137.508 + stage * 31) * Math.PI / 180;
    const reach = 52 + (i * 37 % 125);
    const dx = Math.cos(angle) * reach;
    const dy = Math.sin(angle) * reach * .64;
    const start = kind === 'cracker' ? (i % 2 ? 96 : -96) : 0;
    piece.style.setProperty('--from', start + 'px');
    piece.style.setProperty('--dx', dx + start * .45 + 'px');
    piece.style.setProperty('--dy', dy + 'px');
    piece.style.setProperty('--spin', (i % 2 ? 1 : -1) * (125 + i * 8) + 'deg');
    piece.style.setProperty('--delay', (.34 + (i % 8) * .052) + 's');
    piece.style.setProperty('--ink-party', palette[i % palette.length]);
    confetti.append(piece);
  }
  container.dataset.kind = kind;
  container.replaceChildren(confetti, art);
  removalTimer = setTimeout(() => {
    container.replaceChildren();
    delete container.dataset.kind;
  }, 2300);
}

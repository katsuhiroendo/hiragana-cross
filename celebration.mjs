export const celebrationScenes = [
  ["sakura-petals", "🎉", "❀", "burst", "cracker"],
  ["lucky-cat", "🐱", "✧", "bounce", "applause"],
  ["garden-lantern", "🏮", "✦", "rise", "kusudama"],
  ["spring-butterfly", "🦋", "❋", "sweep", "cracker"],
  ["rice-ball", "🍙", "◆", "bounce", "kusudama"],
  ["apple-sparkles", "🍎", "✦", "arc", "cracker"],
  ["tea-steam", "🍵", "◌", "rise", "applause"],
  ["dango-parade", "🍡", "●", "sweep", "kusudama"],
  ["pencil-dash", "✏️", "✧", "sweep", "cracker"],
  ["notebook-pages", "📒", "▱", "drift", "kusudama"],
  ["school-bell", "🔔", "♪", "swing", "applause"],
  ["graduation-cap", "🎓", "✦", "arc", "cracker"],
  ["shopping-basket", "🧺", "◆", "bounce", "applause"],
  ["storefront-awning", "🏬", "▰", "rise", "kusudama"],
  ["gift-unwrapping", "🎁", "✶", "spin", "cracker"],
  ["coin-jingle", "🪙", "○", "rain", "applause"],
  ["festival-fan", "🪭", "❋", "swing", "kusudama"],
  ["festival-drum", "🥁", "♪", "bounce", "applause"],
  ["firework-flower", "🎆", "✷", "burst", "cracker"],
  ["goldfish-loop", "🐠", "○", "swim", "kusudama"],
  ["seashell-shower", "🐚", "·", "rain", "cracker"],
  ["whale-spout", "🐋", "❋", "rise", "kusudama"],
  ["sailboat-crossing", "⛵", "≋", "swim", "applause"],
  ["crab-sidestep", "🦀", "✧", "sweep", "cracker"],
  ["bamboo-leaves", "🎋", "✦", "swing", "kusudama"],
  ["rabbit-hop", "🐇", "◆", "bounce", "cracker"],
  ["sparrow-flight", "🐦", "❋", "arc", "applause"],
  ["dragonfly-hover", "🪰", "◌", "drift", "kusudama"],
  ["station-train", "🚃", "▰", "sweep", "cracker"],
  ["departure-ticket", "🎫", "✶", "spin", "kusudama"],
  ["travel-suitcase", "🧳", "◆", "bounce", "applause"],
  ["sky-plane", "✈️", "☁", "arc", "cracker"],
  ["crescent-rise", "🌙", "✦", "rise", "kusudama"],
  ["moon-rabbit", "🐰", "✧", "bounce", "applause"],
  ["shooting-star", "🌠", "✷", "sweep", "cracker"],
  ["night-owl", "🦉", "◌", "swing", "kusudama"],
  ["maple-leaves", "🍁", "✾", "rain", "cracker"],
  ["temple-pagoda", "🛕", "✧", "rise", "kusudama"],
  ["autumn-fox", "🦊", "◆", "bounce", "applause"],
  ["fallen-leaves", "🍂", "❀", "spin", "cracker"],
  ["harbor-ship", "🚢", "≋", "swim", "kusudama"],
  ["harbor-anchor", "⚓", "✦", "swing", "applause"],
  ["dolphin-leap", "🐬", "○", "arc", "cracker"],
  ["lighthouse-beacon", "🔦", "✶", "spin", "kusudama"],
  ["snow-crystal", "❄️", "✻", "rain", "cracker"],
  ["snowman", "⛄", "❄", "bounce", "applause"],
  ["warm-mittens", "🧤", "◈", "swing", "kusudama"],
  ["snow-village", "🏡", "❋", "drift", "cracker"],
  ["shrine-gate", "⛩️", "✧", "rise", "kusudama"],
  ["fortune-scroll", "📜", "✦", "spin", "cracker"],
  ["pine-decoration", "🎍", "❀", "swing", "applause"],
  ["new-year-mochi", "🎑", "◆", "bounce", "kusudama"],
  ["fuji-sunrise", "🌄", "✹", "rise", "cracker"],
  ["fuji-whirl", "🗻", "❋", "spin", "kusudama"],
  ["victory-crown", "👑", "✧", "arc", "applause"],
  ["grand-trophy", "🏆", "★", "burst", "cracker"],
];
const palettes = [
  ['#ffd44d', '#ff7386', '#76ebd1', '#ae92ff', '#fff'],
  ['#ff9e54', '#ea759e', '#ffe67f', '#72d9f5', '#fff'],
  ['#ffcb66', '#77ede9', '#b4a2ff', '#ff839d', '#fff']
];

let removalTimer;

export const celebrationKind = stage => celebrationScenes[stage][4];

function element(className, text) {
  const node = document.createElement('span');
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

export function showCelebration(container, stage) {
  clearTimeout(removalTimer);
  const [scene, symbol, glyph, motion, kind] = celebrationScenes[stage];
  const art = element('party-art');
  const motif = element('party-motif motion-' + motion, symbol);
  art.append(motif);
  if (scene === 'garden-lantern') {
    art.append(element('lantern-half left', symbol), element('lantern-half right', symbol));
    motif.classList.add('lantern-reveal');
  }
  if (kind === 'applause') art.append(element('clap side-left', '👏'), element('clap side-right', '👏'));
  const confetti = element('party-confetti');
  const palette = palettes[Math.floor(stage / 3) % palettes.length];
  for (let i = 0; i < 40; i++) {
    const piece = element('party-piece', i % 4 === 0 ? glyph : '');
    const angle = (i * 137.508 + stage * 31) * Math.PI / 180;
    const reach = 52 + (i * 37 % 125);
    let dx = Math.cos(angle) * reach;
    let dy = Math.sin(angle) * reach * .64;
    let start = 0;
    let fromY = 0;
    if (motion === 'rain' || motion === 'drift') {
      start = dx;
      dx += motion === 'drift' ? 65 : 12;
      fromY = -117;
      dy = 30 + i % 9 * 9;
    } else if (motion === 'rise') {
      dy = -25 - i % 9 * 11;
      fromY = 55;
    } else if (motion === 'sweep' || motion === 'swim') {
      start = -180;
      dx = 40 + i % 8 * 18;
      dy *= .42;
    } else if (motion === 'arc') {
      dy = -Math.abs(dy);
    }
    piece.style.setProperty('--from', start + 'px');
    piece.style.setProperty('--from-y', fromY + 'px');
    piece.style.setProperty('--dx', dx + start * .45 + 'px');
    piece.style.setProperty('--dy', dy + 'px');
    piece.style.setProperty('--spin', (i % 2 ? 1 : -1) * (125 + i * 8) + 'deg');
    piece.style.setProperty('--delay', (.34 + (i % 8) * .052) + 's');
    piece.style.setProperty('--ink-party', palette[i % palette.length]);
    confetti.append(piece);
  }
  container.dataset.kind = kind;
  container.dataset.scene = scene;
  container.replaceChildren(confetti, art);
  removalTimer = setTimeout(() => {
    container.replaceChildren();
    delete container.dataset.kind;
    delete container.dataset.scene;
  }, 2300);
}

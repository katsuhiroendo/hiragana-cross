import { copy, languages, words } from './content.mjs';

const $ = id => document.getElementById(id);
const saveKey = 'hiragana-cross:v1';
const empty = locale => ({ cells: Array(9).fill(''), clue: 0, cell: 0, revealed: [], locale });
const answer = Array(9).fill('');
for (const word of words) {
  word.cells.forEach((cell, index) => {
    if (answer[cell] && answer[cell] !== word.answer[index]) throw new Error('Invalid crossing');
    answer[cell] = word.answer[index];
  });
}
const validKana = value => typeof value === 'string' && /^[ぁ-ゖ]$/u.test(value);
function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(saveKey));
    if (!saved || !Array.isArray(saved.cells) || saved.cells.length !== 9 ||
        !saved.cells.every((value, index) => value === '' || (answer[index] && validKana(value))) ||
        !words[saved.clue]?.cells.includes(saved.cell) ||
        !languages.some(([locale]) => locale === saved.locale)) return null;
    return { ...saved, revealed: Array.isArray(saved.revealed) ? saved.revealed : [] };
  } catch { return null; }
}
function preferredLocale() {
  const browserLocale = navigator.language.split('-')[0];
  return languages.some(([locale]) => locale === browserLocale) ? browserLocale : 'en';
}

let saved = read();
let state = saved || empty(preferredLocale());
let playing = false;
const voice = new Audio();
const solved = word => word.cells.every((cell, index) => state.cells[cell] === word.answer[index]);
const complete = () => words.every(solved);
const locked = cell => state.revealed.includes(cell) || words.some(word => word.cells.includes(cell) && solved(word));
const languageIndex = () => languages.findIndex(([locale]) => locale === state.locale);
const t = key => copy[key][languageIndex()];

function persist() {
  try {
    localStorage.setItem(saveKey, JSON.stringify(state));
    saved = state;
    return true;
  } catch {
    $('status').textContent = t('failed');
    return false;
  }
}

function button(label, action) {
  const node = document.createElement('button');
  node.type = 'button';
  node.textContent = label;
  node.addEventListener('click', action);
  return node;
}

function selectCell(cell) {
  const relevant = words.map((word,index) => word.cells.includes(cell) ? index : -1).filter(index => index !== -1);
  const clue = relevant.includes(state.clue)
    ? relevant[(relevant.indexOf(state.clue) + Number(cell === state.cell)) % relevant.length]
    : relevant[0];
  state = { ...state, cell, clue };
  update();
}

function selectClue(clue) {
  const word = words[clue];
  state = { ...state, clue, cell: word.cells.find(cell => !locked(cell)) ?? word.cells[0] };
  update();
}

function input(value, reveal = false) {
  if (complete()) return;
  const word = words[state.clue];
  const current = word.cells.includes(state.cell) && !locked(state.cell)
    ? state.cell : word.cells.find(cell => !locked(cell));
  if (current === undefined) return;
  const cells = [...state.cells];
  cells[current] = value;
  state = { ...state, cells, revealed: reveal ? [...state.revealed, current] : state.revealed };
  if (value) {
    const next = [...word.cells.slice(word.cells.indexOf(current) + 1), ...word.cells].find(cell => !locked(cell) && !cells[cell]);
    if (next !== undefined) state.cell = next;
    else if (solved(word) && !complete()) {
      state.clue = words.findIndex(item => !solved(item));
      state.cell = words[state.clue].cells.find(cell => !locked(cell));
    } else state.cell = current;
  } else state.cell = current;
  update();
}

function revealLetter() {
  const word = words[state.clue];
  const cell = !locked(state.cell) ? state.cell : word.cells.find(candidate => !locked(candidate));
  if (cell !== undefined) input(answer[cell], true);
}

function update() {
  $('status').textContent = '';
  persist();
  render();
}

const flags = languages.map(([locale, flag, label]) => {
  const node = button(flag, () => {
    state = { ...state, locale };
    if (playing || saved) update();
    else render();
  });
  node.setAttribute('aria-label', label);
  node.lang = locale;
  $('languages').append(node);
  return node;
});
const tiles = answer.map((letter, cell) => {
  if (!letter) {
    const block = document.createElement('div');
    block.className = 'block';
    $('board').append(block);
    return null;
  }
  const tile = button('', () => selectCell(cell));
  tile.className = 'tile';
  tile.lang = 'ja';
  $('board').append(tile);
  return tile;
});
const clueButtons = words.map((word, index) => {
  const node = button('', () => selectClue(index));
  $('clues').append(node);
  return node;
});
const letterButtons = Array.from({ length: 4 }, () => {
  const node = button('', () => input(node.textContent));
  node.lang = 'ja';
  $('keys').append(node);
  return node;
});
const erase = button('⌫', () => input(''));
erase.className = 'erase';
$('keys').append(erase);

function render() {
  document.documentElement.lang = state.locale;
  document.querySelectorAll('[data-text]').forEach(node => { node.textContent = t(node.dataset.text); });
  flags.forEach((node, index) => node.setAttribute('aria-pressed', String(index === languageIndex())));
  $('home').hidden = playing;
  $('play').hidden = !playing;
  $('resume').hidden = !saved;
  if (!playing) return;
  const word = words[state.clue];
  const done = complete();
  tiles.forEach((tile, cell) => {
    if (!tile) return;
    tile.textContent = state.cells[cell];
    tile.classList.toggle('selected', word.cells.includes(cell));
    tile.classList.toggle('current', cell === state.cell && !done);
    tile.classList.toggle('solved', locked(cell));
    tile.setAttribute('aria-label', (cell + 1) + (tile.textContent ? ' · ' + tile.textContent : ''));
  });
  clueButtons.forEach((node,index) => {
    const clue = words[index];
    node.textContent = (index + 1) + (clue.direction === 'down' ? ' ↓' : ' →') + (solved(clue) ? ' ✓' : '');
    node.title = clue.clues[languageIndex()];
    node.setAttribute('aria-pressed', String(index === state.clue));
  });
  $('stage').textContent = done ? t('clear') : t('stage') + ' 1';
  $('board').classList.toggle('cleared', done);
  $('clue').textContent = (word.icon ? word.icon + '  ' : '') + word.clues[languageIndex()];
  const picture = $('clue-picture');
  picture.hidden = !word.image;
  if (word.image) picture.src = word.image;
  $('direction').textContent = word.direction === 'down' ? '↓' : '→';
  $('direction').setAttribute('aria-label', t(word.direction));
  $('listen').hidden = !solved(word);
  $('listen').setAttribute('aria-label', t('listen'));
  $('ime').placeholder = t('typing');
  $('ime').setAttribute('aria-label', t('typing'));
  $('ime').disabled = done;
  $('home-button').hidden = !done;
  $('reveal').disabled = done || solved(word);
  const next = !locked(state.cell) ? state.cell : word.cells.find(cell => !locked(cell));
  const correct = answer[next];
  const kana = [correct, ...[...'かきすなみらくさだ'].filter(letter => letter !== correct).slice(0, 3)].filter(Boolean).sort();
  letterButtons.forEach((node,index) => {
    node.textContent = kana[index] || '';
    node.disabled = !correct;
  });
  erase.disabled = done || solved(word);
  erase.setAttribute('aria-label', t('delete'));
}

$('start').onclick = () => {
  if (saved && !confirm(t('restart'))) return;
  state = empty(state.locale);
  playing = true;
  update();
};
$('resume').onclick = () => {
  if (!saved) return;
  state = saved;
  playing = true;
  render();
};
function exit() {
  if (persist()) {
    voice.pause();
    playing = false;
    render();
  }
}
$('exit').onclick = exit;
$('home-button').onclick = exit;
$('reveal').onclick = revealLetter;
$('direction').onclick = () => selectCell(state.cell);
$('listen').onclick = () => {
  voice.src = 'assets/voice/' + state.clue + '.mp3';
  voice.play().catch(() => {});
};
$('ime').addEventListener('input', event => {
  if (event.isComposing) return;
  for (const value of event.target.value.normalize('NFC')) {
    if (!validKana(value)) continue;
    const clue = state.clue;
    input(value);
    if (state.clue !== clue) break;
  }
  event.target.value = '';
});
render();

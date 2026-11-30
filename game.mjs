import { copy, languages, stages } from './content.mjs?v=17';
import { effect } from './audio.mjs?v=8';
import { clearCelebration, showCelebration } from './celebration.mjs?v=9';

import { pointsForMove } from './scoring.mjs';
import { topScores } from './ranking.mjs';

const $ = id => document.getElementById(id);

const JLS_API_ORIGIN = location.hostname === 'localhost' || location.hostname === '127.0.0.1'
  ? 'http://localhost:8787'
  : 'https://jls-prod.xendouk.workers.dev';
const SHARED_SECRET = 'jls-hiragana-cross-sso-secret-202611';

function parseBase64Url(str) {
  try {
    let b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  } catch {
    return null;
  }
}

async function verifyTicket(ticket, secret) {
  try {
    if (!ticket || typeof ticket !== 'string') return null;
    const parts = ticket.split('.');
    if (parts.length !== 2) return null;
    const [payloadB64, sigB64] = parts;
    const sigBytes = parseBase64Url(sigB64);
    if (!sigBytes) return null;

    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      enc.encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify']
    );
    const isValid = await crypto.subtle.verify('HMAC', key, sigBytes, enc.encode(payloadB64));
    if (!isValid) return null;

    const payloadBytes = parseBase64Url(payloadB64);
    if (!payloadBytes) return null;
    const payloadText = new TextDecoder().decode(payloadBytes);
    const payload = JSON.parse(payloadText);

    const now = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < now - 60) return null;
    if (payload.aud !== 'hiragana-cross') return null;
    if (!payload.uid) return null;

    return payload;
  } catch {
    return null;
  }
}

const urlParams = new URLSearchParams(window.location.search);
const ticketParam = urlParams.get('ticket');
const langParam = urlParams.get('lang');

let session = null;
if (ticketParam) {
  session = await verifyTicket(ticketParam, SHARED_SECRET);
  if (session) {
    session.ticket = ticketParam;
    try {
      sessionStorage.setItem('hiragana-cross-jls-session', JSON.stringify(session));
      localStorage.setItem('hiragana-cross-sso-ticket', ticketParam);
    } catch {}
    urlParams.delete('ticket');
    const newQuery = urlParams.toString();
    const newUrl = window.location.pathname + (newQuery ? '?' + newQuery : '') + window.location.hash;
    window.history.replaceState({}, document.title, newUrl);
  }
}

if (!session) {
  try {
    const stored = sessionStorage.getItem('hiragana-cross-jls-session');
    if (stored) session = JSON.parse(stored);
  } catch {}
}

if (session && !session.ticket) {
  try {
    const savedTicket = localStorage.getItem('hiragana-cross-sso-ticket');
    if (savedTicket) session.ticket = savedTicket;
  } catch {}
}

function preferredLocale() {
  const browserLocale = navigator.language.split('-')[0];
  return languages.some(([locale]) => locale === browserLocale) ? browserLocale : 'en';
}

// Access restricted if not signed in via JLS
if (!session || !session.uid) {
  const gate = $('jls-auth-gate');
  if (gate) gate.hidden = false;
  const initialLocale = langParam && languages.some(([l]) => l === langParam) ? langParam : preferredLocale();
  document.documentElement.lang = initialLocale;
  const langIdx = languages.findIndex(([l]) => l === initialLocale);
  document.querySelectorAll('[data-text]').forEach(node => {
    if (copy[node.dataset.text]) {
      node.textContent = copy[node.dataset.text][langIdx >= 0 ? langIdx : 0];
    }
  });
  throw new Error("JLS_AUTHENTICATION_REQUIRED");
}

if (session?.name) {
  const badge = $('player-badge');
  const nameEl = $('player-name');
  if (badge && nameEl) {
    nameEl.textContent = session.name;
    badge.hidden = false;
  }
}

const canReveal = session.role === 'teacher';
const saveKey = `hiragana-cross:${session.uid}`;
const boards = stages.map(({ size, words }) => {
  const cells = Array(size * size).fill('');
  for (const word of words) {
    word.cells.forEach((cell, index) => {
      if (cells[cell] && cells[cell] !== word.answer[index]) throw new Error('Invalid crossing');
      cells[cell] = word.answer[index];
    });
  }
  return cells;
});
const tracks = { a: 'Spring Tiles A', b: 'Spring Tiles B' };
const initialAudio = { sound: true, music: 'a', musicVolume: 28, effectVolume: 65 };
const volume = (value, fallback) => Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : fallback;
function audioSettings(settings) {
  return {
    sound: settings.sound !== false,
    music: settings.music === '' || Object.hasOwn(tracks, settings.music) ? settings.music : initialAudio.music,
    musicVolume: volume(settings.musicVolume, initialAudio.musicVolume),
    effectVolume: volume(settings.effectVolume, initialAudio.effectVolume)
  };
}
const empty = (locale, stage = 0, settings = initialAudio) =>
  ({ stage, puzzleId: stages[stage].id, revision: stages[stage].revision ?? 1, cells: boards[stage].map(() => ''), clue: 0, cell: stages[stage].words[0].cells[0], revealed: [], creditedWords: [], usedHint: false, stageScore: 0, totalScore: Number.isSafeInteger(settings.totalScore) ? settings.totalScore : 0, locale, ...audioSettings(settings) });
const validKana = value => typeof value === 'string' && /^[ぁ-ゖ]$/u.test(value);
let puzzleUpdated = false;
function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(saveKey));
    const stage = saved?.puzzleId
      ? stages.findIndex(puzzle => puzzle.id === saved.puzzleId)
      : saved?.stage === 1 ? 4 : 0;
    const answer = boards[stage];
    if (!answer || !saved || !Array.isArray(saved.cells) || saved.cells.length !== answer.length ||
        !languages.some(([locale]) => locale === saved.locale)) return null;
    if ((saved.revision ?? 1) !== (stages[stage].revision ?? 1)) {
      puzzleUpdated = true;
      return empty(saved.locale, stage, saved);
    }
    if (!saved.cells.every((value, index) => value === '' || (answer[index] && validKana(value))) ||
        !stages[stage].words[saved.clue]?.cells.includes(saved.cell)) return null;
    const creditedWords = Array.isArray(saved.creditedWords)
      ? [...new Set(saved.creditedWords.filter(index => Number.isInteger(index) && index >= 0 && index < stages[stage].words.length))]
      : stages[stage].words.flatMap((word, index) =>
        word.cells.every((cell, letter) => saved.cells[cell] === word.answer[letter]) ? [index] : []);
    return { ...saved, creditedWords, usedHint: saved.usedHint === true || Boolean(saved.revealed?.length), stageScore: Number.isSafeInteger(saved.stageScore) ? saved.stageScore : 0,
      totalScore: Number.isSafeInteger(saved.totalScore) ? saved.totalScore : 0, stage, puzzleId: stages[stage].id, ...audioSettings(saved), revealed: Array.isArray(saved.revealed) ? saved.revealed : [] };
  } catch { return null; }
}
const preferred = langParam && languages.some(([l]) => l === langParam)
  ? langParam
  : (session.locale && languages.some(([l]) => l === session.locale) ? session.locale : preferredLocale());

let saved = read();
let state = saved || empty(preferred);
if (saved && langParam && languages.some(([l]) => l === langParam)) {
  state.locale = langParam;
}
let playing = false;
let scoreChange = 0;
const voice = new Audio();
const music = new Audio();
const sceneMusic = new Audio();
music.loop = true;
let currentTrack = '';
let ducked = false;
let sceneMusicStarted = false;
for (const [id, label] of Object.entries(tracks)) $('music').add(new Option(label, id));

function mixMusic() {
  const volume = state.musicVolume / 100;
  music.volume = volume * (sceneMusicStarted ? .10 : ducked ? .20 : 1);
  sceneMusic.volume = volume;
}

function syncMusic() {
  mixMusic();
  if (!playing || document.hidden || !state.sound || !state.music || state.musicVolume === 0) {
    music.pause();
    if (sceneMusicStarted) stopSceneMusic();
    return;
  }
  if (state.music !== currentTrack) {
    currentTrack = state.music;
    music.src = 'assets/bgm/spring-tiles-' + currentTrack + '.mp3';
  }
  if (music.paused) void music.play().catch(() => {});
}

function stopSceneMusic() {
  sceneMusicStarted = false;
  sceneMusic.pause();
  mixMusic();
}

function playSceneMusic(track) {
  if (!playing || document.hidden || !state.sound || !state.music || !state.musicVolume || sceneMusicStarted) return;
  sceneMusic.src = 'assets/bgm/' + track + '.mp3';
  sceneMusicStarted = true;
  mixMusic();
  void sceneMusic.play().catch(stopSceneMusic);
}

sceneMusic.addEventListener('ended', stopSceneMusic);
sceneMusic.addEventListener('error', stopSceneMusic);

function stopVoice() {
  voice.pause();
  ducked = false;
  mixMusic();
}

voice.addEventListener('ended', stopVoice);
voice.addEventListener('error', stopVoice);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopVoice();
  syncMusic();
});
const puzzle = () => stages[state.stage];
const words = () => puzzle().words;
const answer = () => boards[state.stage];
let renderedStage = -1;
let tiles = [];
let clueButtons = [];
let wordFrame;
let celebratingStage = -1;
let clearPreviewTimer;
const clearPreviewMs = 1600;
const solved = word => word.cells.every((cell, index) => state.cells[cell] === word.answer[index]);
const complete = () => words().every(solved);
const locked = cell => state.revealed.includes(cell) || words().some(word => word.cells.includes(cell) && solved(word));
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
  const relevant = words().map((word,index) => word.cells.includes(cell) ? index : -1).filter(index => index !== -1);
  const clue = relevant.includes(state.clue)
    ? relevant[(relevant.indexOf(state.clue) + Number(cell === state.cell)) % relevant.length]
    : relevant[0];
  state = { ...state, cell, clue };
  update();
}

function selectClue(clue) {
  const word = words()[clue];
  state = { ...state, clue, cell: word.cells.find(cell => !locked(cell)) ?? word.cells[0] };
  update();
}

function input(value, reveal = false) {
  if (complete() || $('retry-dialog').open) return;
  const word = words()[state.clue];
  const current = word.cells.includes(state.cell) && !locked(state.cell)
    ? state.cell : word.cells.find(cell => !locked(cell));
  if (current === undefined) return;
  if (state.cells[current] === value && !reveal) return;
  const cells = [...state.cells];
  cells[current] = value;
  // A shared tile can finish either the across word or the down word.
  const incorrect = entry =>
    entry.cells.includes(current) &&
    entry.cells.every(cell => cells[cell]) &&
    entry.cells.some((cell, index) => cells[cell] !== entry.answer[index]);
  if (value && !reveal) {
    const failedClue = incorrect(word) ? state.clue : words().findIndex(incorrect);
    if (failedClue !== -1) {
      retryPuzzle(failedClue, cells);
      return;
    }
  }
  state = { ...state, cells, usedHint: state.usedHint || reveal, revealed: reveal ? [...state.revealed, current] : state.revealed };
  if (value) {
    const next = [...word.cells.slice(word.cells.indexOf(current) + 1), ...word.cells].find(cell => !locked(cell) && !cells[cell]);
    if (next !== undefined) state.cell = next;
    else if (solved(word) && !complete()) {
      state.clue = words().findIndex(item => !solved(item));
      state.cell = words()[state.clue].cells.find(cell => !locked(cell));
    } else state.cell = current;
  } else state.cell = current;
  const finished = complete();
  if (finished) {
    clearPreviewTimer = setTimeout(() => {
      clearPreviewTimer = undefined;
      render();
    }, clearPreviewMs);
  }
  const newlyCredited = words().flatMap((word, index) =>
    solved(word) && !state.creditedWords.includes(index) ? [index] : []);
  state.creditedWords = [...state.creditedWords, ...newlyCredited];
  const completedWords = newlyCredited.length;
  scoreChange = pointsForMove({ completedWords, hint: reveal,
    clearedWithoutHints: finished && !state.usedHint });
  state.stageScore += scoreChange;
  state.totalScore += scoreChange;
  if (state.sound) {
    const sound = finished ? 'sparkle' : completedWords ? 'word' : value ? 'tile' : 'erase';
    effect(sound, state.effectVolume / 100);
  }
  update();
}

function retryPuzzle(clue, cells) {
  const failedWord = words()[clue];
  for (const cell of failedWord.cells) cells[cell] = '';
  scoreChange = pointsForMove({ completedWords: 0, wrong: true });
  state = { ...state, cells, clue, cell: failedWord.cells[0],
    revealed: state.revealed.filter(cell => !failedWord.cells.includes(cell)),
    totalScore: state.totalScore + scoreChange, stageScore: state.stageScore + scoreChange };
  $('ime').value = '';
  update();
  stopVoice();
  const dialog = $('retry-dialog');
  dialog.showModal();
  showCelebration($('retry-show'), { retry: true,
    start: () => {
      if (!state.sound || document.hidden) return;
      ducked = true;
      mixMusic();
      playSceneMusic('storm-retry');
      effect('retry', state.effectVolume / 100);
    },
    finish: () => {
      ducked = false;
      stopSceneMusic();
      if (dialog.open) dialog.close();
    }
  });
}

$('retry-skip').onclick = () => clearCelebration($('retry-show'));
$('retry-dialog').addEventListener('cancel', event => {
  event.preventDefault();
  clearCelebration($('retry-show'));
});
$('retry-dialog').addEventListener('close', () => {
  if (playing) tiles[state.cell]?.focus({ preventScroll: true });
});

function revealLetter() {
  if (!canReveal) return;
  const word = words()[state.clue];
  const cell = !locked(state.cell) ? state.cell : word.cells.find(candidate => !locked(candidate));
  if (cell !== undefined) input(answer()[cell], true);
}

const rankingKey = 'hiragana-cross:ranking:v1';

function readRanking() {
  try { return topScores(JSON.parse(localStorage.getItem(rankingKey))); }
  catch { return []; }
}

function recordRanking() {
  const ranked = topScores(readRanking(), {
    uid: session.uid, name: typeof session.name === 'string' ? session.name : 'Player', score: state.totalScore
  });
  try { localStorage.setItem(rankingKey, JSON.stringify(ranked)); }
  catch { /* Gameplay remains available when storage is full. */ }
}

function renderRanking(container) {
  const scores = readRanking();
  const heading = document.createElement('h3');
  heading.textContent = t('topScores');
  const scope = document.createElement('p');
  scope.className = 'ranking-scope';
  scope.textContent = t('localScores');
  const items = document.createElement('ol');
  const format = new Intl.NumberFormat(state.locale);
  scores.forEach((score, index) => {
    const entry = document.createElement('li');
    const rank = document.createElement('span');
    const name = document.createElement('span');
    const total = document.createElement('strong');
    rank.className = 'rank-medal';
    rank.textContent = String(index + 1);
    name.className = 'rank-name';
    name.textContent = score.name;
    total.textContent = format.format(score.score);
    entry.append(rank, name, total);
    items.append(entry);
  });
  if (!scores.length) {
    const empty = document.createElement('p');
    empty.className = 'rank-empty';
    empty.textContent = t('noScores');
    container.replaceChildren(heading, scope, empty);
  } else container.replaceChildren(heading, scope, items);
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
function buildBoard() {
  renderedStage = state.stage;
  $('board').replaceChildren();
  $('clues').replaceChildren();
  $('board').style.setProperty('--size', puzzle().size);
  tiles = answer().map((letter, cell) => {
    if (!letter) {
      const block = document.createElement('div');
      block.className = 'block';
      $('board').append(block);
      return null;
    }
    const tile = button('', event => {
      selectCell(cell);
      if (event.pointerType === 'mouse' && !$('ime').disabled) $('ime').focus({ preventScroll: true });
    });
    tile.className = 'tile';
    tile.lang = 'ja';
    $('board').append(tile);
    return tile;
  });
  const sparks = document.createElement('div');
  sparks.className = 'clear-burst';
  sparks.setAttribute('aria-hidden', 'true');
  for (let index = 0; index < 20; index++) {
    const spark = document.createElement('i');
    spark.style.setProperty('--angle', (index * 18 + 9) + 'deg');
    spark.style.setProperty('--reach', (60 + (index % 4) * 5) + 'cqi');
    spark.style.setProperty('--delay', (index % 5) * 24 + 'ms');
    sparks.append(spark);
  }
  $('board').append(sparks);
  wordFrame = document.createElement('div');
  wordFrame.className = 'word-frame';
  wordFrame.setAttribute('aria-hidden', 'true');
  $('board').append(wordFrame);
  clueButtons = words().map((word, index) => {
    const node = button('', () => selectClue(index));
    $('clues').append(node);
    return node;
  });
}

function updateWordFrame(word, done) {
  if (!wordFrame) return;
  if (done || !word || !word.cells || !word.cells.length) {
    wordFrame.hidden = true;
    return;
  }
  const activeTiles = word.cells.map(cell => tiles[cell]).filter(Boolean);
  if (!activeTiles.length) {
    wordFrame.hidden = true;
    return;
  }
  wordFrame.hidden = false;
  wordFrame.dataset.direction = word.direction;

  let minLeft = Infinity;
  let minTop = Infinity;
  let maxRight = -Infinity;
  let maxBottom = -Infinity;

  for (const tile of activeTiles) {
    const l = tile.offsetLeft;
    const t = tile.offsetTop;
    const r = l + tile.offsetWidth;
    const b = t + tile.offsetHeight;
    if (l < minLeft) minLeft = l;
    if (t < minTop) minTop = t;
    if (r > maxRight) maxRight = r;
    if (b > maxBottom) maxBottom = b;
  }

  const pad = 3;
  wordFrame.style.left = `${minLeft - pad}px`;
  wordFrame.style.top = `${minTop - pad}px`;
  wordFrame.style.width = `${maxRight - minLeft + pad * 2}px`;
  wordFrame.style.height = `${maxBottom - minTop + pad * 2}px`;
}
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
  $('puzzle-updated').hidden = !puzzleUpdated || playing;
  if (!playing) {
    renderRanking($('home-ranking'));
    return;
  }
  if (renderedStage !== state.stage) buildBoard();
  const main = document.querySelector('main');
  main.dataset.theme = puzzle().theme;
  main.style.setProperty('--stage-color', puzzle().color);
  $('board').classList.toggle('dense', puzzle().size >= 8);
  $('clues').classList.toggle('dense', puzzle().size >= 8);
  $('size').textContent = puzzle().size + '×' + puzzle().size;
  const format = new Intl.NumberFormat(state.locale);
  $('stage-score').textContent = format.format(state.stageScore);
  $('total-score').textContent = format.format(state.totalScore);
  $('learned-words').setAttribute('aria-label', t('learned'));
  $('score-change').textContent = scoreChange ? (scoreChange > 0 ? '+' : '−') + format.format(Math.abs(scoreChange)) : '';
  $('score-change').dataset.negative = String(scoreChange < 0);
  $('sound').setAttribute('aria-pressed', String(state.sound));
  $('music').value = state.music;
  $('music-volume').value = state.musicVolume;
  $('effect-volume').value = state.effectVolume;
  const word = words()[state.clue];
  const done = complete();
  tiles.forEach((tile, cell) => {
    if (!tile) return;
    tile.textContent = state.cells[cell];
    tile.classList.toggle('selected', word.cells.includes(cell));
    tile.classList.toggle('current', cell === state.cell && !done);
    tile.classList.toggle('solved', locked(cell));
    tile.setAttribute('aria-label', (cell + 1) + (tile.textContent ? ' · ' + tile.textContent : ''));
  });
  updateWordFrame(word, done);
  clueButtons.forEach((node,index) => {
    const clue = words()[index];
    const completed = solved(clue);
    node.textContent = (index + 1) + (clue.direction === 'down' ? ' ↓' : ' →');
    node.classList.toggle('completed', completed);
    node.setAttribute('aria-label', [index + 1, t(clue.direction), ...(completed ? [t('wordSolved')] : [])].join(' · '));
    node.title = clue.clues[languageIndex()];
    node.setAttribute('aria-pressed', String(index === state.clue));
  });
  $('stage').textContent = done ? t('clear') : t('stage') + ' ' + (state.stage + 1);
  $('board').classList.toggle('cleared', done && clearPreviewTimer !== undefined);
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
  $('next').hidden = !done || state.stage === stages.length - 1;
  $('home-button').hidden = !done;
  renderCelebration(done && clearPreviewTimer === undefined);
  $('reveal-actions').hidden = !canReveal || done;
  $('reveal').disabled = !canReveal || done || solved(word);
  const next = !locked(state.cell) ? state.cell : word.cells.find(cell => !locked(cell));
  const correct = answer()[next];
  const kana = [correct, ...[...'かきすなみらくさだ'].filter(letter => letter !== correct).slice(0, 3)].filter(Boolean).sort();
  letterButtons.forEach((node,index) => {
    node.textContent = kana[index] || '';
    node.disabled = !correct;
  });
  erase.disabled = done || solved(word);
  erase.setAttribute('aria-label', t('delete'));
}

function playWord(index) {
  if (!state.sound) return;
  stopSceneMusic();
  const word = words()[index];
  const prefix = puzzle().size === 4 ? '1-v' + state.revision + '-' : '';
  const source = word.voiceId ?? prefix + index;
  ducked = true;
  mixMusic();
  voice.src = 'assets/voice/' + source + '.mp3';
  voice.play().catch(stopVoice);
}

function renderCelebration(done) {
  $('celebration').hidden = !done;
  $('play').classList.toggle('celebrating', done);
  if (!done) {
    celebratingStage = -1;
    clearCelebration($('celebration-show'));
    return;
  }
  $('celebration-title').textContent = t(state.stage === stages.length - 1 ? 'victory' : 'bravo');
  $('celebration-progress').textContent = t('stage') + ' ' + (state.stage + 1) + ' / ' + stages.length + ' · ' + t('clear');
  $('course-progress').max = stages.length;
  $('course-progress').value = state.stage + 1;
  if (celebratingStage === state.stage) {
    renderRanking($('clear-ranking'));
    return;
  }
  celebratingStage = state.stage;
  recordRanking();
  renderRanking($('clear-ranking'));
  showCelebration($('celebration-show'), { start: () => playSceneMusic(state.stage % 2 === 0 ? 'dragon-victory-a' : 'dragon-victory-b'), finish: stopSceneMusic });
  const reviewWords = new Map(words().map((word, index) => [word.answer, index]));
  $('learned-words').replaceChildren(...[...reviewWords].map(([answer, index]) => {
    const review = button(answer + ' 🔊', () => playWord(index));
    review.lang = 'ja';
    return review;
  }));
  $('celebration-title').focus({ preventScroll: true });
}

$('start').onclick = () => {
  if (saved && !confirm(t('restart'))) return;
  puzzleUpdated = false;
  scoreChange = 0;
  state = empty(state.locale, 0, { ...state, totalScore: 0 });
  playing = true;
  update();
  syncMusic();
};
$('resume').onclick = () => {
  if (!saved) return;
  state = saved;
  playing = true;
  if (puzzleUpdated) {
    puzzleUpdated = false;
    update();
  } else render();
  syncMusic();
};
function exit() {
  if (persist()) {
    clearTimeout(clearPreviewTimer);
    clearPreviewTimer = undefined;
    stopVoice();
    playing = false;
    scoreChange = 0;
    celebratingStage = -1;
    clearCelebration($('celebration-show'));
    syncMusic();
    render();
  }
}
$('exit').onclick = exit;
$('sound').onclick = () => {
  state = { ...state, sound: !state.sound };
  if (!state.sound) stopVoice();
  update();
  syncMusic();
};
$('music').onchange = event => {
  state = { ...state, music: event.target.value };
  update();
  syncMusic();
};
for (const [id, key] of [['music-volume', 'musicVolume'], ['effect-volume', 'effectVolume']]) {
  $(id).oninput = event => {
    state = { ...state, [key]: Number(event.target.value) };
    persist();
    syncMusic();
  };
}
$('next').onclick = () => {
  if (!complete() || state.stage + 1 >= stages.length) return;
  stopVoice();
  scoreChange = 0;
  state = empty(state.locale, state.stage + 1, state);
  update();
};
$('home-button').onclick = exit;
$('reveal').onclick = revealLetter;
$('direction').onclick = () => selectCell(state.cell);
$('listen').onclick = () => playWord(state.clue);
$('ime').addEventListener('keydown', event => {
  if (event.key === 'Backspace' && !event.isComposing && !$('ime').value) {
    event.preventDefault();
    input('');
  }
});
$('ime').addEventListener('input', event => {
  if (event.isComposing) return;
  for (const value of event.target.value.normalize('NFC')) {
    if (!validKana(value)) continue;
    const clue = state.clue;
    input(value);
    if (state.clue !== clue || $('retry-dialog').open) break;
  }
  event.target.value = '';
});
window.addEventListener('resize', () => {
  if (playing && renderedStage === state.stage) {
    updateWordFrame(words()[state.clue], complete());
  }
});
render();

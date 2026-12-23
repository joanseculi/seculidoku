const CELL = 56;
const GAP = 4;
const COLS = 10;
const ROWS = 10;

// Distribució arquitectònica 3 x 4 blocs. El SALÓ és una sola estància.
const ROW_BANDS = [[0, 3], [4, 6], [7, 9]];
const COL_BANDS = [[0, 2], [3, 5], [6, 7], [8, 9]];

const ROOM_GRID = [
  ['HAB1', 'SALÓ', 'HAB2', 'HAB3'],
  ['HAB4', 'SALÓ', 'CUINA', 'WC'],
  ['PATI1', 'HALL', 'HAB5', 'PATI2']
];

const ROOM_COLORS = {
  HAB1: '#fff7e6', SALÓ: '#ffe4b5', HAB2: '#fde2e4', HAB3: '#e6f7ff',
  HAB4: '#fff9db', CUINA: '#e0f2f1', WC: '#f3e5f5', PATI1: '#e8f5e9',
  HAB5: '#fce4ec', PATI2: '#fff3e0', HALL: '#eceff1'
};

const ROOM_LABELS = {
  HAB1: 'HAB1', SALÓ: 'SALÓ', HAB2: 'HAB2', HAB3: 'HAB3',
  HAB4: 'HAB4', CUINA: 'CUINA', WC: 'WC', PATI1: 'PATI1', HAB5: 'HAB5', PATI2: 'PATI2', HALL: 'HALL'
};

const ROOM_NAMES = {
  HAB1: 'habitació 1', SALÓ: 'saló', HAB2: 'habitació 2', HAB3: 'habitació 3',
  HAB4: 'habitació 4', CUINA: 'cuina', WC: 'lavabo', PATI1: 'pati 1',
  HAB5: 'habitació 5', PATI2: 'pati 2', HALL: 'hall'
};

function bandIndex(bands, v) {
  for (let i = 0; i < bands.length; i++) {
    const [a, b] = bands[i];
    if (v >= a && v <= b) return i;
  }
  return -1;
}

function roomAt(r, c) {
  const ri = bandIndex(ROW_BANDS, r);
  const ci = bandIndex(COL_BANDS, c);
  return ROOM_GRID[ri][ci];
}

// ---------- Objectes del plànol (caselles no ocupables per personatges) ----------
const OBJECTS = [
  { id: 'llit1', nom: 'Llit', emoji: '🛏️', room: 'HAB1', cells: [{ r: 1, c: 1 }] },
  { id: 'est1', nom: 'Estanteria', emoji: '📚', room: 'HAB1', cells: [{ r: 2, c: 0 }] },
  { id: 'llit2', nom: 'Llit', emoji: '🛏️', room: 'HAB2', cells: [{ r: 0, c: 6 }] },
  { id: 'est2', nom: 'Estanteria', emoji: '📚', room: 'HAB2', cells: [{ r: 1, c: 6 }] },
  { id: 'sofa1', nom: 'Sofà', emoji: '🛋️', room: 'SALÓ', cells: [{ r: 0, c: 3 }] },
  { id: 'sofa2', nom: 'Sofà', emoji: '🛋️', room: 'SALÓ', cells: [{ r: 1, c: 4 }] },
  { id: 'taula1', nom: 'Taula', emoji: '🪑', room: 'SALÓ', cells: [{ r: 4, c: 4 }] },
  { id: 'tv1', nom: 'TV', emoji: '📺', room: 'SALÓ', cells: [{ r: 8, c: 4 }] },
  { id: 'llit3', nom: 'Llit', emoji: '🛏️', room: 'HAB3', cells: [{ r: 0, c: 8 }] },
  { id: 'arm1', nom: 'Armari', emoji: '🗄️', room: 'HAB3', cells: [{ r: 1, c: 8 }] },
  { id: 'llit4', nom: 'Llit', emoji: '🛏️', room: 'HAB4', cells: [{ r: 4, c: 0 }] },
  { id: 'arm2', nom: 'Armari', emoji: '🗄️', room: 'HAB4', cells: [{ r: 5, c: 0 }] },
  { id: 'arm3', nom: 'Armari', emoji: '🗄️', room: 'CUINA', cells: [{ r: 4, c: 6 }] },
  { id: 'taula2', nom: 'Taula', emoji: '🪑', room: 'CUINA', cells: [{ r: 5, c: 6 }] },
  { id: 'est3', nom: 'Estanteria', emoji: '📚', room: 'WC', cells: [{ r: 4, c: 8 }] },
  { id: 'est4', nom: 'Estanteria', emoji: '📚', room: 'WC', cells: [{ r: 5, c: 8 }] },
  { id: 'arm4', nom: 'Armari', emoji: '🗄️', room: 'PATI1', cells: [{ r: 7, c: 0 }] },
  { id: 'est5', nom: 'Estanteria', emoji: '📚', room: 'PATI1', cells: [{ r: 8, c: 1 }] },
  { id: 'llit5', nom: 'Llit', emoji: '🛏️', room: 'HAB5', cells: [{ r: 7, c: 6 }] },
  { id: 'est6', nom: 'Estanteria', emoji: '📚', room: 'HAB5', cells: [{ r: 8, c: 6 }] },
  { id: 'arm5', nom: 'Armari', emoji: '🗄️', room: 'PATI2', cells: [{ r: 7, c: 8 }] },
  { id: 'est7', nom: 'Estanteria', emoji: '📚', room: 'PATI2', cells: [{ r: 8, c: 8 }] }
];

const BLOCKED = new Set();
OBJECTS.forEach(o => o.cells.forEach(p => BLOCKED.add(`${p.r},${p.c}`)));

// ---------- Personatges ----------
const CHARACTERS = [
  { id: 'avi', nom: 'Avi', emoji: '👴', pista: 'al costat del llit' },
  { id: 'tiet', nom: 'Tiet', emoji: '🧔', pista: 'al costat del sofà' },
  { id: 'anna', nom: 'Anna', emoji: '👩', pista: 'al costat de l\'armari' },
  { id: 'maria', nom: 'Maria', emoji: '👩', pista: 'al costat del llit' },
  { id: 'biel', nom: 'Biel', emoji: '👦', pista: 'al costat de la taula' },
  { id: 'antia', nom: 'Antía', emoji: '👧', pista: 'al costat de la taula' },
  { id: 'ferran', nom: 'Ferrán', emoji: '👨', pista: 'al costat del llit' },
  { id: 'aleix', nom: 'Aleix', emoji: '👦', pista: 'al costat de l\'armari' },
  { id: 'aina', nom: 'Aina', emoji: '👧', pista: 'al costat de l\'estanteria' },
  { id: 'lluna', nom: 'Lluna', emoji: '🐈', pista: 'amagada (no la reveals)' }
];

const CHAR_COLORS = {
  avi: '#8d6e63', tiet: '#7986cb', anna: '#e57373', maria: '#ba68c8',
  biel: '#4db6ac', antia: '#ff8a65', ferran: '#42a5f5', aleix: '#ffee58',
  aina: '#aed581', lluna: '#ffd54f'
};

// Solució secreta única: un ocupant per fila i per columna, cap en casella d'objecte.
// La Lluna comparteix estança (PATI2) amb exactament un altre personatge (Aina).
const SOLUCIO = {
  avi: { r: 0, c: 1 },
  tiet: { r: 1, c: 5 },
  anna: { r: 2, c: 7 },
  maria: { r: 3, c: 0 },
  biel: { r: 4, c: 3 },
  antia: { r: 5, c: 4 },
  ferran: { r: 6, c: 6 },
  aleix: { r: 7, c: 2 },
  aina: { r: 8, c: 9 },
  lluna: { r: 9, c: 8 }
};

// Estat
const placement = {}; // id -> {r,c}
const gridOcc = {};   // "r,c" -> id

const boardEl = document.getElementById('board');
const charsEl = document.getElementById('chars');
const msgEl = document.getElementById('msg');
const checkBtn = document.getElementById('check');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const modalOk = document.getElementById('modal-ok');

// ---------- Tauler ----------
function buildBoard() {
  boardEl.style.gridTemplateColumns = `repeat(${COLS}, ${CELL}px)`;
  boardEl.style.gridTemplateRows = `repeat(${ROWS}, ${CELL}px)`;

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.r = r;
      cell.dataset.c = c;
      const room = roomAt(r, c);
      cell.dataset.room = room;
      cell.style.backgroundColor = ROOM_COLORS[room] || '#fff';

      const label = document.createElement('span');
      label.className = 'room-label';
      label.textContent = ROOM_LABELS[room];
      cell.appendChild(label);

      if (BLOCKED.has(`${r},${c}`)) {
        cell.classList.add('blocked');
        const obj = OBJECTS.find(o => o.cells.some(p => p.r === r && p.c === c));
        if (obj) {
          const oEl = document.createElement('span');
          oEl.className = 'object';
          oEl.textContent = obj.emoji;
          cell.appendChild(oEl);
          const nEl = document.createElement('span');
          nEl.className = 'object-name';
          nEl.textContent = obj.nom;
          cell.appendChild(nEl);
        }
      }

      boardEl.appendChild(cell);
    }
  }
}

function cellKey(r, c) { return `${r},${c}`; }
function cellEl(r, c) { return boardEl.querySelector(`.cell[data-r="${r}"][data-c="${c}"]`); }

// ---------- Personatges ----------
function createCharEl(ch) {
  const el = document.createElement('div');
  el.className = 'char';
  el.dataset.id = ch.id;
  el.style.borderColor = CHAR_COLORS[ch.id] || CHAR_COLORS.lluna;
  el.innerHTML = `<span style="font-size:26px">${ch.emoji}</span><span class="name">${ch.nom}</span><span class="hint">${ch.pista}</span>`;
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    if (justDragged) return;
    const id = el.dataset.id;
    if (!placement[id]) return;
    removeChar(id);
    highlightConflicts();
  });
  return el;
}

function renderChars() {
  charsEl.innerHTML = '';
  CHARACTERS.forEach(ch => {
    const slot = document.createElement('div');
    slot.className = 'char-slot';
    slot.dataset.id = ch.id;
    const el = createCharEl(ch);
    el.classList.add('palette');
    slot.appendChild(el);
    charsEl.appendChild(slot);
  });
}

function placeCharOnBoard(id, r, c) {
  const el = document.querySelector(`.char[data-id="${id}"]`);
  if (!el) return;
  const old = placement[id];
  if (old) delete gridOcc[cellKey(old.r, old.c)];

  const cell = cellEl(r, c);
  el.classList.remove('palette');
  el.classList.add('inboard');
  cell.appendChild(el);
  el.style.position = 'absolute';
  el.style.left = '0';
  el.style.top = '0';
  el.style.width = '100%';
  el.style.height = '100%';
  el.style.borderColor = CHAR_COLORS[id] || '#8d6e63';
  placement[id] = { r, c };
  gridOcc[cellKey(r, c)] = id;
}

function removeChar(id) {
  const el = document.querySelector(`.char[data-id="${id}"]`);
  if (!el) return;
  const p = placement[id];
  if (p) delete gridOcc[cellKey(p.r, p.c)];
  delete placement[id];
  el.classList.remove('inboard');
  el.classList.add('palette');
  const slot = document.querySelector(`.char-slot[data-id="${id}"]`);
  if (slot) slot.appendChild(el);
  el.style.position = '';
  el.style.left = '';
  el.style.top = '';
  el.style.width = '';
  el.style.height = '';
}

// ---------- Arrastratge ----------
let dragId = null;
let startX = 0, startY = 0;
let initR = null, initC = null;
let justDragged = false;

function onPointerDown(e) {
  const el = e.currentTarget;
  const id = el.dataset.id;
  if (dragId !== null) return;
  dragId = id;
  el.classList.add('dragging');
  el.setPointerCapture(e.pointerId);
  justDragged = false;

  const p = placement[id];
  let rect;
  if (p) {
    const cell = cellEl(p.r, p.c);
    rect = cell.getBoundingClientRect();
    initR = p.r; initC = p.c;
  } else {
    rect = el.getBoundingClientRect();
    initR = null; initC = null;
  }
  startX = e.clientX - rect.left;
  startY = e.clientY - rect.top;
}

function onPointerMove(e) {
  if (dragId === null) return;
  justDragged = true;
  const el = document.querySelector(`.char[data-id="${dragId}"]`);
  el.style.position = 'fixed';
  el.style.left = (e.clientX - startX) + 'px';
  el.style.top = (e.clientY - startY) + 'px';
  el.style.width = CELL + 'px';
  el.style.height = CELL + 'px';
  el.style.zIndex = 30;
}

function cellFromPoint(x, y) {
  const boardRect = boardEl.getBoundingClientRect();
  if (x < boardRect.left || x > boardRect.right || y < boardRect.top || y > boardRect.bottom) return null;
  const c = Math.floor((x - boardRect.left) / (CELL + GAP));
  const r = Math.floor((y - boardRect.top) / (CELL + GAP));
  if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return null;
  return { r, c };
}

function onPointerUp(e) {
  if (dragId === null) return;
  const el = document.querySelector(`.char[data-id="${dragId}"]`);
  const x = e.clientX, y = e.clientY;
  const target = cellFromPoint(x, y);

  el.classList.remove('dragging');
  el.style.position = '';
  el.style.left = '';
  el.style.top = '';
  el.style.width = '';
  el.style.height = '';
  el.style.zIndex = '';

  const id = dragId;
  dragId = null;
  initR = null; initC = null;
  justDragged = false;
  el.releasePointerCapture(e.pointerId);

  if (target) {
    const { r, c } = target;
    if (BLOCKED.has(`${r},${c}`)) {
      // Casella amb objecte: no es pot ocupar
      removeChar(id);
    } else {
      const occId = gridOcc[cellKey(r, c)];
      if (occId && occId !== id) {
        const origin = placement[id];
        if (origin) {
          placeCharOnBoard(occId, origin.r, origin.c);
          placeCharOnBoard(id, r, c);
        } else {
          removeChar(occId);
          placeCharOnBoard(id, r, c);
        }
      } else {
        placeCharOnBoard(id, r, c);
      }
    }
  } else {
    removeChar(id);
  }

  highlightConflicts();
}

function highlightConflicts() {
  const rows = {}, cols = {};
  CHARACTERS.forEach(ch => {
    const p = placement[ch.id];
    if (!p) return;
    rows[p.r] = (rows[p.r] || 0) + 1;
    cols[p.c] = (cols[p.c] || 0) + 1;
  });
  document.querySelectorAll('.cell').forEach(cell => {
    const r = +cell.dataset.r, c = +cell.dataset.c;
    const occ = gridOcc[cellKey(r, c)];
    if (!occ) { cell.classList.remove('conflict'); return; }
    const bad = (rows[r] > 1) || (cols[c] > 1);
    cell.classList.toggle('conflict', bad);
  });
}

// ---------- Comprovar ----------
function check() {
  const placedIds = CHARACTERS.map(ch => ch.id).filter(id => placement[id]);
  if (placedIds.length < CHARACTERS.length) {
    showMsg('Falten personatges per col·locar.', 'warn');
    return;
  }

  let ok = true;
  CHARACTERS.forEach(ch => {
    const p = placement[ch.id];
    const s = SOLUCIO[ch.id];
    if (!p || p.r !== s.r || p.c !== s.c) ok = false;
  });

  if (ok) {
    const llunaRoom = roomAt(SOLUCIO.lluna.r, SOLUCIO.lluna.c);
    const trobat = CHARACTERS.find(ch => ch.id !== 'lluna' && roomAt(SOLUCIO[ch.id].r, SOLUCIO[ch.id].c) === llunaRoom);
    const nomTrobat = trobat ? trobat.nom : '—';
    modalTitle.textContent = 'Solució correcta!';
    modalText.textContent = `Has situat tots els personatges. La Lluna estava al ${ROOM_NAMES[llunaRoom]} i qui l'ha trobat és ${nomTrobat}.`;
    openModal();
  } else {
    showMsg('No és la solució correcta. Ho intentis de nou.', 'error');
  }
}

function showMsg(text, kind) {
  msgEl.textContent = text;
  msgEl.className = 'msg ' + kind;
  setTimeout(() => { msgEl.textContent = ''; msgEl.className = 'msg'; }, 4000);
}

function openModal() { modal.classList.remove('hidden'); }
function closeModal() { modal.classList.add('hidden'); }

modalOk.addEventListener('click', closeModal);
checkBtn.addEventListener('click', check);

// ---------- Inicialització ----------
function init() {
  buildBoard();
  renderChars();

  CHARACTERS.forEach(ch => {
    const el = document.querySelector(`.char[data-id="${ch.id}"]`);
    el.addEventListener('pointerdown', onPointerDown);
  });
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
}

init();

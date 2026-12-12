// EMBERFALL — Cards of the Ashen Spire. A complete roguelike deckbuilder in plain ES modules:
// climb a branching map of eight floors, draft a deck from 30 original cards, read enemy
// intents, spend energy, collect relics and potions, and face the Keeper of the Drowned Bell.
// Seeded runs (mulberry32), keyboard + mouse, WebAudio synth sound, zero network requests.

import { CARDS, STARTER_DECK, ENEMIES, ENCOUNTERS, ELITES, RELICS, POTIONS, EVENTS } from './data.js';
import { cardArt, fighterArt } from './art.js';
import { initAudio, toggleMute, sfx } from './audio.js';

const $ = (s) => document.querySelector(s);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- seeded RNG ----------
function hashSeed(str) { let h = 2166136261; for (const c of String(str)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function mulberry32(a) { return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ---------- run state ----------
let uid = 1;
const inst = (id, up = false) => ({ id, up, uid: uid++ });
let R = null;   // run
let B = null;   // battle
let screen = 'menu';

function newRun(seedStr) {
  const rng = mulberry32(hashSeed(seedStr));
  R = {
    seed: seedStr, rng, hp: 72, maxHp: 72, gold: 99,
    deck: STARTER_DECK.map((id) => inst(id)), relics: [], potions: ['fire_potion'],
    pos: null, floor: 0, featherUsed: false,
    stats: { battles: 0, elites: 0, cardsPlayed: 0, damageDealt: 0, goldEarned: 0, rooms: 0 },
    map: genMap(rng),
  };
  return R;
}
const ri = (a, b) => a + Math.floor(R.rng() * (b - a + 1));
const pick = (arr) => arr[Math.floor(R.rng() * arr.length)];
function shuffle(arr) { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(R.rng() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; }

// ---------- map ----------
function genMap(rng) {
  const counts = [2, 3, 3, 2, 3, 3, 2, 1];
  const nodes = [], edges = [];
  counts.forEach((count, fi) => {
    const floor = fi + 1;
    for (let i = 0; i < count; i++) {
      let type;
      if (floor === 8) type = 'boss';
      else if (floor === 1) type = 'battle';
      else if (floor === 7) type = i === 0 ? 'rest' : 'shop';
      else {
        const roll = rng();
        type = roll < 0.46 ? 'battle' : roll < 0.60 ? 'elite' : roll < 0.76 ? 'event'
          : roll < 0.88 ? 'rest' : 'shop';
        if (floor === 4 && i === 0) type = 'rest';
      }
      nodes.push({
        id: `f${floor}n${i}`, floor, type, done: false,
        x: count === 1 ? 380 : 130 + (500 / (count - 1)) * i + (rng() * 36 - 18),
        y: 492 - fi * 64,
      });
    }
  });
  for (let f = 1; f < 8; f++) {
    const cur = nodes.filter((n) => n.floor === f), nxt = nodes.filter((n) => n.floor === f + 1);
    for (const n of cur) {
      const sorted = [...nxt].sort((a, b) => Math.abs(a.x - n.x) - Math.abs(b.x - n.x));
      edges.push([n.id, sorted[0].id]);
      if (sorted[1] && rng() < 0.55) edges.push([n.id, sorted[1].id]);
    }
    for (const m of nxt) if (!edges.some((e) => e[1] === m.id)) {
      const near = [...cur].sort((a, b) => Math.abs(a.x - m.x) - Math.abs(b.x - m.x))[0];
      edges.push([near.id, m.id]);
    }
  }
  return { nodes, edges };
}
const nodeById = (id) => R.map.nodes.find((n) => n.id === id);
function availableNodes() {
  if (!R.pos) return R.map.nodes.filter((n) => n.floor === 1).map((n) => n.id);
  return R.map.edges.filter((e) => e[0] === R.pos).map((e) => e[1]);
}

// ---------- card helpers ----------
function cardDef(c) { return CARDS[c.id]; }
function cardN(c) { const d = cardDef(c); return c.up && d.up ? d.up.n : d.n; }
function cardText(c) { return cardDef(c).text.replace('{n}', `<b>${cardN(c)}</b>`); }
function cardFx(c) {
  const fx = { ...cardDef(c).fx };
  if (c.up) for (const k of ['dmg', 'dmgAll', 'block', 'heal', 'draw', 'burnAll', 'strength', 'energyNext'])
    if (k in fx) { fx[k] = cardN(c); break; }
  return fx;
}
const RARITY_MARK = { starter: '◆', common: '●', uncommon: '◆', rare: '★', special: '☠' };
function cardHTML(c, cls = '') {
  const d = cardDef(c);
  return `<div class="card r-${d.rarity} ${cls}" data-uid="${c.uid}">
    <div class="cost">${d.cost}</div>
    <div class="cname">${d.name}${c.up ? '+' : ''}</div>
    <div class="cart">${cardArt(d.art)}</div>
    <div class="ctype">${d.type.toUpperCase()}</div>
    <div class="ctext">${cardText(c)}</div>
    <div class="crarity" title="${d.rarity}">${RARITY_MARK[d.rarity]}</div></div>`;
}
function randomCardId(minRarity = null) {
  const pool = Object.entries(CARDS).filter(([, d]) => ['common', 'uncommon', 'rare'].includes(d.rarity));
  const roll = R.rng();
  let want = roll < 0.55 ? 'common' : roll < 0.87 ? 'uncommon' : 'rare';
  if (minRarity === 'uncommon' && want === 'common') want = 'uncommon';
  if (minRarity === 'rare') want = 'rare';
  return pick(pool.filter(([, d]) => d.rarity === want))[0];
}
const hasRelic = (id) => R.relics.includes(id);
function gainRelic(id) {
  if (!id || hasRelic(id)) return null;
  R.relics.push(id);
  if (id === 'gilded_tongs') R.gold += 40;
  sfx.relic(); renderTop();
  return RELICS[id];
}
function randomRelic() {
  const left = Object.keys(RELICS).filter((id) => !hasRelic(id));
  return left.length ? gainRelic(pick(left)) : null;
}

// ---------- screens / top bar ----------
function show(name) {
  screen = name;
  for (const s of ['menu', 'map', 'battle', 'choice', 'end'])
    $(`#screen-${s}`).classList.toggle('hidden', s !== name);
  renderTop();
}
function renderTop() {
  if (!R) return;
  $('#stat-hp').innerHTML = `♥ <b>${Math.max(0, R.hp)}/${R.maxHp}</b>`;
  $('#stat-gold').innerHTML = `● <b>${R.gold}</b>`;
  $('#stat-floor').innerHTML = `Floor <b>${Math.max(1, R.floor)}/8</b>`;
  $('#stat-deck').innerHTML = `🂠 Deck <b>${R.deck.length}</b>`;
  $('#stat-relics').textContent = R.relics.map((id) => RELICS[id].icon).join(' ');
  $('#stat-relics').title = R.relics.map((id) => `${RELICS[id].name} — ${RELICS[id].text}`).join('\n');
}
let toastTimer = null;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.remove('hidden');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add('hidden'), 2600);
}
function banner(msg, ms = 1100) {
  const b = $('#banner'); b.textContent = msg; b.classList.remove('hidden');
  setTimeout(() => b.classList.add('hidden'), ms);
}

// ---------- map screen ----------
const NODE_ICON = { battle: '⚔', elite: '☠', event: '✦', rest: '⌂', shop: '⚖', boss: '♛' };
function renderMap() {
  const avail = new Set(availableNodes());
  $('#map-svg').innerHTML = R.map.edges.map(([a, b]) => {
    const A = nodeById(a), Bn = nodeById(b);
    const taken = A.done && (Bn.done || R.pos === b);
    return `<path class="${taken ? 'taken' : ''}" d="M${A.x} ${A.y} C ${A.x} ${A.y - 34}, ${Bn.x} ${Bn.y + 34}, ${Bn.x} ${Bn.y}"/>`;
  }).join('');
  $('#map-nodes').innerHTML = R.map.nodes.map((n) => {
    const cls = ['node', n.type, n.done ? 'done' : '', R.pos === n.id ? 'current' : '',
      avail.has(n.id) ? 'open' : ''].join(' ');
    return `<div class="${cls}" style="left:${n.x}px;top:${n.y}px" data-node="${n.id}"
      title="Floor ${n.floor} — ${n.type}">${NODE_ICON[n.type]}</div>`;
  }).join('');
  document.querySelectorAll('.node.open').forEach((el) =>
    el.addEventListener('click', () => enterNode(el.dataset.node)));
  show('map');
}

function enterNode(id) {
  const n = nodeById(id);
  R.pos = id; R.floor = n.floor; R.stats.rooms++;
  initAudio(); sfx.click();
  if (n.type === 'battle' || n.type === 'elite' || n.type === 'boss') startBattle(n);
  else if (n.type === 'rest') restRoom();
  else if (n.type === 'shop') shopRoom();
  else eventRoom();
}
function finishNode() { nodeById(R.pos).done = true; renderMap(); }

// ---------- battle ----------
function makeEnemy(key, floorScale = 0) {
  const d = ENEMIES[key];
  const hp = ri(d.hp[0], d.hp[1]) + floorScale * 2;
  const e = { key, name: d.name, art: d.art, hp, maxHp: hp, block: 0, strength: 0,
    weak: 0, vuln: 0, burn: 0, lastMove: null, intent: null, nextIntent: null };
  e.intent = chooseMove(e); e.nextIntent = chooseMove(e);
  return e;
}
function chooseMove(e) {
  const moves = ENEMIES[e.key].moves;
  let m = pick(moves);
  if (moves.length > 1 && m === e.lastMove && R.rng() < 0.7) m = pick(moves.filter((x) => x !== m));
  e.lastMove = m;
  return m;
}
function startBattle(node) {
  let keys;
  if (node.type === 'boss') keys = ['drowned_bellkeeper'];
  else if (node.type === 'elite') keys = [pick(ELITES)];
  else keys = pick(ENCOUNTERS[Math.min(7, node.floor)]);
  B = {
    node, enemies: keys.map((k) => makeEnemy(k, node.floor - 1)),
    draw: shuffle(R.deck.map((c) => ({ ...c }))), hand: [], discard: [], exhaust: [],
    block: hasRelic('ember_charm') ? 6 : 0,
    energy: 0, maxEnergy: hasRelic('kiln_heart') ? 4 : 3,
    strength: hasRelic('ash_rosary') ? 1 : 0, weak: 0, vuln: 0, burn: 0,
    powers: {}, energyNext: 0, retainBlock: false, firstAttack: true,
    turn: 0, selected: null, busy: false, over: false,
  };
  show('battle');
  banner(node.type === 'boss' ? '♛ THE DROWNED BELL' : node.type === 'elite' ? '☠ ELITE' : `Floor ${node.floor}`, 1000);
  if (node.type === 'boss') sfx.bell();
  startPlayerTurn(true);
}
function drawCards(n) {
  for (let i = 0; i < n; i++) {
    if (!B.draw.length) { B.draw = shuffle(B.discard); B.discard = []; }
    if (!B.draw.length) break;
    B.hand.push(B.draw.pop());
  }
  sfx.draw();
}
function startPlayerTurn(first = false) {
  B.turn++;
  if (!B.retainBlock) B.block = 0;
  B.retainBlock = false;
  B.energy = B.maxEnergy + B.energyNext; B.energyNext = 0;
  if (B.burn > 0) { hurtPlayer(B.burn, true); B.burn--; if (checkDeath()) return; }
  if (B.powers.furnace) B.block += B.powers.furnace;
  let draw = 5 + (first && hasRelic('moth_lantern') ? 1 : 0);
  if (B.powers.phoenix) { draw += B.powers.phoenix; B.energy += 1; }
  drawCards(draw);
  if (B.weak > 0) B.weak--;
  if (B.vuln > 0) B.vuln--;
  renderBattle();
}
function statusesHTML(x, isHero = false) {
  const s = [];
  if (x.strength) s.push(`<span class="status" title="Strength">💪 ${x.strength}</span>`);
  if (x.weak) s.push(`<span class="status" title="Weak: attacks deal 25% less">🌀 ${x.weak}</span>`);
  if (x.vuln) s.push(`<span class="status" title="Vulnerable: takes 50% more">💔 ${x.vuln}</span>`);
  if (x.burn) s.push(`<span class="status" title="Burn: damage each turn">🔥 ${x.burn}</span>`);
  if (isHero && B.powers.furnace) s.push(`<span class="status" title="Furnace Heart">❤️‍🔥 ${B.powers.furnace}</span>`);
  if (isHero && B.powers.thorns) s.push(`<span class="status" title="Ember Ward">🌵 ${B.powers.thorns}</span>`);
  if (isHero && B.powers.phoenix) s.push(`<span class="status" title="Phoenix Rite">🪶 ${B.powers.phoenix}</span>`);
  return s.join('');
}
function intentHTML(e) {
  const m = e.intent;
  let label, cls = '';
  if (m.kind === 'attack') {
    let dmg = m.dmg + e.strength;
    if (e.weak > 0) dmg = Math.floor(dmg * 0.75);
    label = `⚔ ${m.label} · ${dmg}${m.hits ? `×${m.hits}` : ''}${m.burn ? ` +🔥${m.burn}` : ''}`;
    cls = 'atk';
  } else if (m.kind === 'defend') label = `🛡 ${m.label} · ${m.block}`;
  else if (m.kind === 'buff') label = `⬆ ${m.label} · +${m.strength}💪`;
  else label = `🌀 ${m.label}`;
  if (hasRelic('glass_eye') && e.nextIntent) label += ` <small>(next: ${e.nextIntent.label})</small>`;
  return `<div class="intent ${cls}">${label}</div>`;
}
function renderBattle() {
  if (!B) return;
  renderTop();
  $('#hero').innerHTML = `<div class="fighter" id="hero-fig">${fighterArt('hero', 180)}
    <div class="shadow"></div><div class="fname">The Kindler</div>
    <div class="hpbar"><div class="fill hero-fill" style="width:${Math.max(0, R.hp / R.maxHp * 100)}%"></div>
    <span>${Math.max(0, R.hp)} / ${R.maxHp}</span></div>
    ${B.block > 0 ? `<div class="block-badge">${B.block}</div>` : ''}
    <div class="statuses">${statusesHTML(B, true)}</div></div>`;
  $('#enemies').innerHTML = B.enemies.map((e, i) => `
    <div class="fighter ${B.selected !== null && cardDef(B.hand[B.selected]).target === 'enemy' ? 'targetable' : ''}"
         data-enemy="${i}">${intentHTML(e)}${fighterArt(e.art, e.key === 'drowned_bellkeeper' ? 215 : 175)}
      <div class="shadow"></div><div class="fname">${e.name}</div>
      <div class="hpbar"><div class="fill" style="width:${Math.max(0, e.hp / e.maxHp * 100)}%"></div>
      <span>${Math.max(0, e.hp)} / ${e.maxHp}</span></div>
      ${e.block > 0 ? `<div class="block-badge">${e.block}</div>` : ''}
      <div class="statuses">${statusesHTML(e)}</div></div>`).join('');
  document.querySelectorAll('[data-enemy]').forEach((el) =>
    el.addEventListener('click', () => { if (B.selected !== null) playCard(B.selected, +el.dataset.enemy); }));

  const n = B.hand.length;
  $('#hand').innerHTML = B.hand.map((c, i) => {
    const d = cardDef(c);
    const rot = (i - (n - 1) / 2) * 4, lift = Math.abs(i - (n - 1) / 2) * 7;
    const unplay = d.cost > B.energy || d.fx.unplayable;
    return cardHTML(c, `${unplay ? 'unplayable' : ''} ${B.selected === i ? 'selected' : ''}`)
      .replace('class="card', `style="transform:rotate(${rot}deg) translateY(${lift}px)" data-hand="${i}" class="card`);
  }).join('');
  document.querySelectorAll('[data-hand]').forEach((el) =>
    el.addEventListener('click', () => clickCard(+el.dataset.hand)));

  $('#draw-count').textContent = B.draw.length;
  $('#discard-count').textContent = B.discard.length;
  $('#exhaust-count').textContent = B.exhaust.length;
  $('#energy-now').textContent = B.energy;
  $('#energy-max').textContent = B.maxEnergy;
  $('#turn-label').textContent = B.busy ? 'Enemy turn…' : `Your turn · ${B.turn}`;
  $('#btn-end').disabled = B.busy || B.over;
  $('#potions').innerHTML = R.potions.map((p, i) =>
    `<div class="potion" data-potion="${i}" title="${POTIONS[p].name} — ${POTIONS[p].text}">${POTIONS[p].icon}</div>`).join('');
  document.querySelectorAll('[data-potion]').forEach((el) =>
    el.addEventListener('click', () => usePotion(+el.dataset.potion)));
}
function fxNum(targetEl, text, cls = '') {
  if (!targetEl) return;
  const field = $('#battle-field').getBoundingClientRect();
  const r = targetEl.getBoundingClientRect();
  const el = document.createElement('div');
  el.className = `fx-num ${cls}`; el.textContent = text;
  el.style.left = `${r.left - field.left + r.width / 2 - 14 + (Math.random() * 30 - 15)}px`;
  el.style.top = `${r.top - field.top + 30}px`;
  $('#fx-layer').appendChild(el);
  setTimeout(() => el.remove(), 1000);
}
const enemyEl = (i) => document.querySelector(`[data-enemy="${i}"]`);
const heroEl = () => $('#hero-fig');

function damageEnemy(e, raw, i) {
  let dmg = raw;
  if (e.vuln > 0) dmg = Math.floor(dmg * 1.5);
  const blocked = Math.min(e.block, dmg);
  e.block -= blocked; dmg -= blocked;
  e.hp -= dmg; R.stats.damageDealt += dmg;
  fxNum(enemyEl(i), blocked && !dmg ? `🛡${blocked}` : `-${dmg}`, 'dmg');
  enemyEl(i)?.classList.add('hit');
  return dmg;
}
function hurtPlayer(raw, ignoreBlock = false) {
  let dmg = raw;
  if (!ignoreBlock && B.vuln > 0) dmg = Math.floor(dmg * 1.5);
  if (!ignoreBlock) { const blocked = Math.min(B.block, dmg); B.block -= blocked; dmg -= blocked; }
  R.hp -= dmg;
  fxNum(heroEl(), dmg ? `-${dmg}` : '🛡', 'dmg');
  heroEl()?.classList.add('hit');
  if (dmg > 0) sfx.hurt();
  renderTop();
  return dmg;
}
function checkDeath() {
  if (R.hp > 0) return false;
  if (hasRelic('phoenix_feather') && !R.featherUsed) {
    R.featherUsed = true; R.hp = 12; banner('🪶 THE FEATHER BURNS', 1400); sfx.heal(); renderBattle();
    return false;
  }
  B.over = true; sfx.death();
  setTimeout(() => endRun(false), 900);
  return true;
}
function clickCard(i) {
  if (B.busy || B.over) return;
  initAudio();
  const c = B.hand[i], d = cardDef(c);
  if (d.fx.unplayable) { toast('Cold Ash cannot be played.'); sfx.error(); return; }
  if (d.cost > B.energy) { toast('Not enough energy.'); sfx.error(); return; }
  if (d.target === 'enemy' && B.enemies.filter((e) => e.hp > 0).length > 1) {
    B.selected = B.selected === i ? null : i;
    if (B.selected !== null) toast(`Choose a target for ${d.name}`);
    renderBattle();
  } else {
    const t = B.enemies.findIndex((e) => e.hp > 0);
    playCard(i, t);
  }
}
async function playCard(i, targetIdx) {
  if (B.busy || B.over) return;
  const c = B.hand[i], d = cardDef(c), fx = cardFx(c);
  if (!c || d.cost > B.energy) return;
  B.selected = null; B.energy -= d.cost; R.stats.cardsPlayed++;
  B.hand.splice(i, 1);
  (fx.exhaust ? B.exhaust : B.discard).push(c);
  sfx.play();
  const alive = () => B.enemies.map((e, j) => [e, j]).filter(([e]) => e.hp > 0);
  let killed = false;
  if (fx.dmg || fx.dmgAll) {
    heroEl()?.classList.add('lunge');
    let bonus = B.strength;
    if (B.firstAttack && hasRelic('bell_clapper')) bonus += 6;
    B.firstAttack = false;
    const hits = fx.hits || 1;
    for (let h = 0; h < hits; h++) {
      if (fx.dmgAll) { for (const [e, j] of alive()) damageEnemy(e, fx.dmgAll + bonus, j); }
      else {
        const e = B.enemies[targetIdx];
        if (e && e.hp > 0) { damageEnemy(e, fx.dmg + bonus, targetIdx); if (e.hp <= 0) killed = true; }
      }
      renderBattle(); await sleep(210);
    }
    (fx.dmgAll && fx.dmgAll >= 15 ? sfx.bigAttack : sfx.attack)();
  }
  const t = B.enemies[targetIdx];
  if (fx.burn && t) t.burn += fx.burn;
  if (fx.burnAll) B.enemies.forEach((e) => { if (e.hp > 0) e.burn += fx.burnAll; });
  if (fx.vuln && t) t.vuln += fx.vuln;
  if (fx.vulnAll) B.enemies.forEach((e) => { if (e.hp > 0) e.vuln += fx.vulnAll; });
  if (fx.weak && t) t.weak += fx.weak;
  if (fx.weakAll) B.enemies.forEach((e) => { if (e.hp > 0) e.weak += fx.weakAll; });
  if (fx.block) { B.block += fx.block; fxNum(heroEl(), `+${fx.block}🛡`, 'block'); sfx.block(); }
  if (fx.heal) { R.hp = Math.min(R.maxHp, R.hp + fx.heal); fxNum(heroEl(), `+${fx.heal}`, 'heal'); sfx.heal(); }
  if (fx.strength) B.strength += fx.strength;
  if (fx.energyNext) B.energyNext += fx.energyNext;
  if (fx.retainBlock) B.retainBlock = true;
  if (fx.power) {
    B.powers[fx.power] = (B.powers[fx.power] || 0) + cardN(c);
    if (hasRelic('soot_boots')) B.block += 8;
    toast(`${d.name} — power active`);
  }
  if (fx.draw) drawCards(fx.draw);
  if (fx.discardRandom && B.hand.length) B.discard.push(...B.hand.splice(Math.floor(R.rng() * B.hand.length), 1));
  if (killed && fx.killEnergy) B.energy += fx.killEnergy;
  renderBattle();
  if (B.enemies.every((e) => e.hp <= 0)) { B.over = true; setTimeout(winBattle, 650); }
}
async function usePotion(i) {
  if (!B || B.busy || B.over) return;
  const p = R.potions[i]; if (!p) return;
  initAudio(); sfx.potion();
  R.potions.splice(i, 1);
  if (p === 'fire_potion') {
    const j = B.enemies.findIndex((e) => e.hp > 0);
    if (j >= 0) damageEnemy(B.enemies[j], 20, j);
  } else if (p === 'block_potion') B.block += 14;
  else if (p === 'energy_potion') B.energy += 2;
  else if (p === 'heal_potion') R.hp = Math.min(R.maxHp, R.hp + 16);
  toast(`${POTIONS[p].name} used`);
  renderBattle();
  if (B.enemies.every((e) => e.hp <= 0)) { B.over = true; setTimeout(winBattle, 650); }
}
async function endTurn() {
  if (!B || B.busy || B.over) return;
  initAudio();
  B.busy = true; B.selected = null;
  // Cold Ash bites from hand
  const ash = B.hand.filter((c) => c.id === 'cold_ash').length;
  B.discard.push(...B.hand); B.hand = [];
  if (ash) { hurtPlayer(2 * ash, true); if (checkDeath()) return; }
  renderBattle();
  await sleep(420);
  for (let i = 0; i < B.enemies.length; i++) {
    const e = B.enemies[i];
    if (e.hp <= 0) continue;
    e.block = 0;
    const m = e.intent;
    enemyEl(i)?.classList.add('lunge');
    if (m.kind === 'attack') {
      let dmg = m.dmg + e.strength;
      if (e.weak > 0) dmg = Math.floor(dmg * 0.75);
      for (let h = 0; h < (m.hits || 1); h++) {
        hurtPlayer(dmg);
        if (B.powers.thorns && e.hp > 0) damageEnemy(e, B.powers.thorns, i);
        renderBattle(); await sleep(300);
        if (checkDeath()) return;
      }
      if (m.burn) B.burn += m.burn;
    } else if (m.kind === 'defend') { e.block += m.block; fxNum(enemyEl(i), `+${m.block}🛡`, 'block'); }
    else if (m.kind === 'buff') { e.strength += m.strength; fxNum(enemyEl(i), `+${m.strength}💪`, 'heal'); }
    else if (m.kind === 'debuff') {
      if (m.weak) B.weak += m.weak;
      if (m.vuln) B.vuln += m.vuln;
      fxNum(heroEl(), m.weak ? '🌀 Weak' : '💔 Vulnerable', 'dmg');
    }
    if (e.burn > 0 && e.hp > 0) {
      e.hp -= e.burn; fxNum(enemyEl(i), `🔥-${e.burn}`, 'dmg'); sfx.burn(); e.burn--;
    }
    if (e.weak > 0) e.weak--;
    if (e.vuln > 0) e.vuln--;
    e.intent = e.nextIntent; e.nextIntent = chooseMove(e);
    renderBattle();
    await sleep(380);
    if (B.enemies.every((x) => x.hp <= 0)) { B.over = true; setTimeout(winBattle, 500); return; }
  }
  B.busy = false;
  startPlayerTurn();
}
function winBattle() {
  const node = B.node;
  R.stats.battles++;
  if (node.type === 'elite') R.stats.elites++;
  if (hasRelic('brass_lung')) R.hp = Math.min(R.maxHp, R.hp + 4);
  sfx.victory();
  if (node.type === 'boss') { endRun(true); return; }
  let gold = node.type === 'elite' ? ri(38, 55) : ri(14, 28);
  if (hasRelic('coal_purse')) gold = Math.round(gold * 1.25);
  R.gold += gold; R.stats.goldEarned += gold; sfx.gold();
  const relic = node.type === 'elite' ? randomRelic() : null;
  const potion = R.rng() < 0.4 && R.potions.length < 3 ? pick(Object.keys(POTIONS)) : null;
  if (potion) R.potions.push(potion);
  const choices = [0, 1, 2].map(() => inst(randomCardId(node.type === 'elite' ? 'uncommon' : null)));
  choiceScreen({
    title: node.type === 'elite' ? '☠ Elite Felled' : 'Victory',
    sub: 'The ash settles. Choose a card to add to your deck — or walk on.',
    lines: [`● +${gold} gold`,
      relic ? `${relic.icon} Relic: <b>${relic.name}</b> — ${relic.text}` : '',
      potion ? `${POTIONS[potion].icon} Potion: <b>${POTIONS[potion].name}</b>` : ''].filter(Boolean),
    cards: choices,
    onCard: (c) => { R.deck.push(c); toast(`${cardDef(c).name} added to deck`); finishNode(); },
    actions: [{ label: 'Skip card', fn: finishNode }],
  });
}

// ---------- choice screens (reward / rest / shop / event) ----------
function choiceScreen({ title, sub, lines = [], cards = null, cardPrice = null, onCard = null, options = null, actions = [] }) {
  $('#choice-title').innerHTML = title;
  $('#choice-sub').innerHTML = sub;
  let html = lines.map((l) => `<div class="reward-line">${l}</div>`).join('');
  if (cards) html += `<div class="card-row">${cards.map((c, i) =>
    `<div>${cardHTML(c, 'static')}${cardPrice ? `<div class="shop-note" style="text-align:center">● ${cardPrice(c)} gold</div>` : ''}</div>`
      .replace('data-uid', `data-choice="${i}" data-uid`)).join('')}</div>`;
  if (options) html += options.map((o, i) =>
    `<button class="opt-btn" data-opt="${i}" ${o.disabled ? 'disabled style="opacity:.45"' : ''}>${o.label}<small>${o.sub || ''}</small></button>`).join('');
  $('#choice-body').innerHTML = html;
  $('#choice-actions').innerHTML = actions.map((a, i) =>
    `<button class="big-btn small" data-action="${i}">${a.label}</button>`).join('');
  if (cards && onCard) document.querySelectorAll('[data-choice]').forEach((el) =>
    el.addEventListener('click', () => onCard(cards[+el.dataset.choice])));
  if (options) document.querySelectorAll('[data-opt]').forEach((el) =>
    el.addEventListener('click', () => options[+el.dataset.opt].fn()));
  document.querySelectorAll('[data-action]').forEach((el) =>
    el.addEventListener('click', () => actions[+el.dataset.action].fn()));
  show('choice');
}
function upgradeChoiceScreen(after) {
  const upgradable = R.deck.filter((c) => !c.up && cardDef(c).up);
  if (!upgradable.length) { toast('No card can be upgraded.'); after(); return; }
  choiceScreen({
    title: 'Upgrade a Card', sub: 'The forge-fire remembers every card it has touched.',
    cards: upgradable.slice(0, 8).map((c) => ({ ...c, up: true, _ref: c })),
    onCard: (c) => { c._ref.up = true; toast(`${cardDef(c).name}+ forged`); sfx.relic(); after(); },
    actions: [{ label: 'Not now', fn: after }],
  });
}
function restRoom() {
  const heal = Math.round(R.maxHp * 0.3);
  choiceScreen({
    title: '⌂ A Hearth in the Ash',
    sub: 'Someone kept this fire alive. It asks nothing of you.',
    options: [
      { label: `Rest — heal ${heal} HP`, sub: `You are at ${R.hp}/${R.maxHp}.`, fn: () => {
          R.hp = Math.min(R.maxHp, R.hp + heal); sfx.heal();
          if (hasRelic('iron_ladle')) {
            const c = pick(R.deck.filter((x) => !x.up && cardDef(x).up));
            if (c) { c.up = true; toast(`Iron Ladle upgraded ${cardDef(c).name}`); }
          }
          finishNode(); } },
      { label: 'Forge — upgrade a card', sub: 'Sharpen one card for the floors above.',
        fn: () => upgradeChoiceScreen(finishNode) },
    ],
  });
}
function shopRoom() {
  const stock = [0, 1, 2, 3].map(() => inst(randomCardId()));
  const price = (c) => Math.round(({ common: 45, uncommon: 75, rare: 130 }[cardDef(c).rarity] || 50)
    * (hasRelic('gilded_tongs') ? 0.85 : 1));
  const render = () => choiceScreen({
    title: '⚖ The Moth Merchant',
    sub: `“Bright things for bright coin.” You hold ● ${R.gold} gold.`,
    cards: stock, cardPrice: price,
    onCard: (c) => {
      const p = price(c);
      if (R.gold < p) { toast('Not enough gold.'); sfx.error(); return; }
      R.gold -= p; R.deck.push(c); stock.splice(stock.indexOf(c), 1);
      sfx.gold(); toast(`${cardDef(c).name} bought`); render();
    },
    options: [
      { label: 'Remove a card from your deck — ● 75', sub: 'The moth eats it, memories and all.',
        disabled: R.gold < 75, fn: () => {
          choiceScreen({ title: 'Remove a Card', sub: 'Choose wisely; the moth is hungry.',
            cards: R.deck.slice(0, 10),
            onCard: (c) => { R.gold -= 75; R.deck.splice(R.deck.indexOf(c), 1); toast(`${cardDef(c).name} removed`); render(); },
            actions: [{ label: 'Back', fn: render }] }); } },
      { label: 'Buy a random potion — ● 40', sub: R.potions.length >= 3 ? 'Your belt is full (3).' : 'A vial of something luminous.',
        disabled: R.gold < 40 || R.potions.length >= 3, fn: () => {
          R.gold -= 40; const p = pick(Object.keys(POTIONS)); R.potions.push(p);
          sfx.potion(); toast(`${POTIONS[p].name} bought`); render(); } },
    ],
    actions: [{ label: 'Leave the shop', fn: finishNode }],
  });
  render();
}
function eventRoom() {
  const ev = pick(EVENTS);
  choiceScreen({
    title: `✦ ${ev.title}`, sub: ev.body,
    options: ev.options.map((o) => ({
      label: o.label, sub: o.sub, disabled: o.needGold && R.gold < o.needGold,
      fn: () => resolveEvent(o.fx),
    })),
  });
}
function resolveEvent(fx) {
  const done = (msg) => { if (msg) toast(msg); finishNode(); };
  if (fx === 'none') return done('You walk on.');
  if (fx === 'shrine_relic') { R.hp -= 6; const r = randomRelic(); if (R.hp <= 0) { R.hp = 1; } return done(r ? `${r.icon} ${r.name} claimed` : 'The ash is only ash.'); }
  if (fx === 'upgrade_random') { const c = pick(R.deck.filter((x) => !x.up && cardDef(x).up)); if (c) c.up = true; return done(c ? `${cardDef(c).name}+` : 'Nothing to upgrade.'); }
  if (fx === 'moth_potions') { R.gold -= 50; for (let i = 0; i < 2 && R.potions.length < 3; i++) R.potions.push(pick(Object.keys(POTIONS))); return done('Two vials, still warm.'); }
  if (fx === 'moth_remove') { const i = Math.floor(R.rng() * R.deck.length); const [c] = R.deck.splice(i, 1); R.gold += 30; return done(`The moth ate ${cardDef(c).name}. +30 gold`); }
  if (fx === 'heal18') { R.hp = Math.min(R.maxHp, R.hp + 18); sfx.heal(); return done('+18 HP'); }
  if (fx === 'upgrade_choice') return upgradeChoiceScreen(finishNode);
  if (fx === 'potion_heal') { if (R.potions.length < 3) R.potions.push('heal_potion'); return done('Ember Draught bottled.'); }
  if (fx === 'forge_rare') { R.deck.push(inst('cold_ash')); const c = inst(randomCardId('rare')); R.deck.push(c); return done(`Rare card: ${cardDef(c).name} (and Cold Ash…)`); }
  if (fx === 'gold45') { R.gold += 45; sfx.gold(); return done('+45 gold'); }
  return done('');
}

// ---------- end ----------
function endRun(won) {
  $('#end-kicker').textContent = won ? 'THE BELL RINGS TRUE' : 'THE EMBER FADES';
  $('#end-title').textContent = won ? '♛ You rang the Drowned Bell' : `You fell on floor ${R.floor}`;
  $('#end-sub').textContent = won
    ? 'Ash falls downward again, the way it should. The spire sleeps, and your deck becomes a story other Kindlers tell.'
    : 'The spire keeps your cards. Somewhere above, a moth is already selling them.';
  const s = R.stats;
  $('#end-stats').innerHTML = [
    [won ? '8/8' : `${R.floor}/8`, 'floors climbed'], [s.battles, 'battles won'],
    [s.elites, 'elites felled'], [s.cardsPlayed, 'cards played'],
    [s.damageDealt, 'damage dealt'], [`● ${s.goldEarned}`, 'gold earned'],
    [R.deck.length, 'cards in deck'], [R.relics.length, 'relics claimed'],
  ].map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join('');
  $('#end-deck').innerHTML = R.deck.map((c) =>
    `<span class="deck-chip">${cardDef(c).name}${c.up ? '+' : ''}</span>`).join('');
  if (won) { sfx.bell(); setTimeout(() => sfx.victory(), 500); }
  show('end');
}

// ---------- overlays ----------
function openOverlay(title, html) {
  $('#overlay-title').textContent = title;
  $('#overlay-body').innerHTML = html;
  $('#overlay').classList.remove('hidden');
}
function deckOverlay() {
  if (!R) return;
  const sorted = [...R.deck].sort((a, b) => cardDef(a).cost - cardDef(b).cost || cardDef(a).name.localeCompare(cardDef(b).name));
  openOverlay(`Your Deck (${R.deck.length})`, sorted.map((c) => cardHTML(c, 'static')).join(''));
}
function helpOverlay() {
  openOverlay('How to Play', `<p><b>Goal:</b> climb 8 floors of the Ashen Spire and defeat the Keeper of the Drowned Bell.<br><br>
    <b>Map:</b> pick a glowing room — ⚔ battle, ☠ elite (relic!), ✦ event, ⌂ rest, ⚖ shop, ♛ boss.<br><br>
    <b>Battle:</b> you draw 5 cards and gain 3 energy each turn. Click a card to play it;
    targeted cards then ask for an enemy. The badge above each enemy is its <b>intent</b> —
    what it will do after you end your turn. Block absorbs damage and expires each turn.<br><br>
    <b>Statuses:</b> 🔥 Burn ticks damage each turn · 💔 Vulnerable +50% damage taken ·
    🌀 Weak −25% damage dealt · 💪 Strength adds to every hit.<br><br>
    <b>Keys:</b> 1–9 select card · E end turn · D deck · M map · S sound · H help · Esc close.<br><br>
    Every run is seeded — share the seed, replay the spire.</p>`);
}

// ---------- background: painted spire, moon, rising embers ----------
const bg = $('#bg'), bctx = bg.getContext('2d');
let embers = Array.from({ length: 90 }, () => ({
  x: Math.random() * 1280, y: Math.random() * 800, r: 0.8 + Math.random() * 2.2,
  s: 0.25 + Math.random() * 0.8, sway: Math.random() * Math.PI * 2,
}));
function drawBG(t) {
  const g = bctx.createLinearGradient(0, 0, 0, 800);
  g.addColorStop(0, '#1c1026'); g.addColorStop(0.45, '#33182a'); g.addColorStop(0.78, '#57281c'); g.addColorStop(1, '#2a140c');
  bctx.fillStyle = g; bctx.fillRect(0, 0, 1280, 800);
  // moon
  const mg = bctx.createRadialGradient(1050, 130, 10, 1050, 130, 150);
  mg.addColorStop(0, 'rgba(255,226,174,.95)'); mg.addColorStop(0.25, 'rgba(255,200,130,.55)'); mg.addColorStop(1, 'rgba(255,180,100,0)');
  bctx.fillStyle = mg; bctx.beginPath(); bctx.arc(1050, 130, 150, 0, 7); bctx.fill();
  bctx.fillStyle = '#ffe2ae'; bctx.beginPath(); bctx.arc(1050, 130, 44, 0, 7); bctx.fill();
  bctx.fillStyle = 'rgba(232,179,75,.35)';
  bctx.beginPath(); bctx.arc(1032, 118, 9, 0, 7); bctx.arc(1064, 146, 6, 0, 7); bctx.fill();
  // distant spires
  bctx.fillStyle = 'rgba(28,16,30,.85)';
  for (const [x, w, h] of [[60, 90, 420], [190, 60, 300], [1120, 80, 380], [990, 50, 260]]) {
    bctx.beginPath(); bctx.moveTo(x, 800); bctx.lineTo(x + w / 2, 800 - h); bctx.lineTo(x + w, 800); bctx.fill();
  }
  // the Ashen Spire itself, centre-back
  bctx.fillStyle = 'rgba(20,11,16,.92)';
  bctx.beginPath();
  bctx.moveTo(545, 800); bctx.lineTo(585, 300); bctx.lineTo(615, 190); bctx.lineTo(640, 120);
  bctx.lineTo(665, 190); bctx.lineTo(695, 300); bctx.lineTo(735, 800); bctx.closePath(); bctx.fill();
  bctx.fillStyle = '#e8b34b';
  for (let i = 0; i < 9; i++) {
    const y = 250 + i * 58, w = 26 + i * 7;
    const flicker = 0.55 + 0.45 * Math.sin(t / 300 + i * 1.7);
    bctx.globalAlpha = flicker;
    bctx.fillRect(640 - w / 2, y, 7, 11); bctx.fillRect(640 + w / 2 - 7, y + 14, 7, 11);
  }
  bctx.globalAlpha = 1;
  // bell arch glow at summit
  const sg = bctx.createRadialGradient(640, 150, 4, 640, 150, 90);
  sg.addColorStop(0, 'rgba(79,216,196,.5)'); sg.addColorStop(1, 'rgba(79,216,196,0)');
  bctx.fillStyle = sg; bctx.beginPath(); bctx.arc(640, 150, 90, 0, 7); bctx.fill();
  // ground
  const gg = bctx.createLinearGradient(0, 620, 0, 800);
  gg.addColorStop(0, 'rgba(42,22,14,0)'); gg.addColorStop(1, '#170c07');
  bctx.fillStyle = gg; bctx.fillRect(0, 620, 1280, 180);
  bctx.fillStyle = 'rgba(255,150,70,.14)';
  bctx.beginPath(); bctx.ellipse(640, 742, 470, 42, 0, 0, 7); bctx.fill();
  // rising embers (ash falls upward here)
  for (const e of embers) {
    e.y -= e.s; e.sway += 0.01; e.x += Math.sin(e.sway) * 0.35;
    if (e.y < -6) { e.y = 806; e.x = Math.random() * 1280; }
    bctx.globalAlpha = 0.35 + 0.6 * Math.abs(Math.sin(e.sway * 2));
    bctx.fillStyle = '#ffb347';
    bctx.beginPath(); bctx.arc(e.x, e.y, e.r, 0, 7); bctx.fill();
  }
  bctx.globalAlpha = 1;
  requestAnimationFrame(drawBG);
}
requestAnimationFrame(drawBG);

// ---------- input ----------
$('#btn-start').addEventListener('click', () => {
  initAudio(); sfx.bell();
  newRun($('#seed-input').value.trim() || 'emberfall');
  renderMap();
  toast('Choose your first room, Kindler.');
});
$('#btn-random-seed').addEventListener('click', () => {
  $('#seed-input').value = Math.random().toString(36).slice(2, 9);
});
$('#btn-again').addEventListener('click', () => { show('menu'); $('#seed-input').value = Math.random().toString(36).slice(2, 9); });
$('#btn-end').addEventListener('click', endTurn);
$('#stat-deck').addEventListener('click', deckOverlay);
$('#btn-map').addEventListener('click', () => { if (R && screen === 'battle') toast('Finish this battle to move on.'); else if (R) renderMap(); });
$('#btn-sound').addEventListener('click', () => { initAudio(); toast(toggleMute() ? 'Sound off' : 'Sound on'); });
$('#btn-help').addEventListener('click', helpOverlay);
$('#overlay-close').addEventListener('click', () => $('#overlay').classList.add('hidden'));
$('#overlay').addEventListener('click', (e) => { if (e.target.id === 'overlay') $('#overlay').classList.add('hidden'); });
document.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'escape') { $('#overlay').classList.add('hidden'); if (B) { B.selected = null; renderBattle(); } return; }
  if (e.target.tagName === 'INPUT') return;
  if (k === 'd') deckOverlay();
  else if (k === 'h') helpOverlay();
  else if (k === 's') { initAudio(); toast(toggleMute() ? 'Sound off' : 'Sound on'); }
  else if (k === 'm' && R && screen !== 'battle') renderMap();
  else if (screen === 'battle' && B && !B.busy) {
    if (k === 'e') endTurn();
    else if (/^[1-9]$/.test(k) && B.hand[+k - 1]) clickCard(+k - 1);
  }
});

// ---------- screenshot staging (?shot=…) — real game states, deterministically seeded ----------
function stageShot(kind) {
  newRun('emberfall-cover');
  R.relics = ['ember_charm', 'moth_lantern', 'bell_clapper'];
  R.gold = 164; R.hp = 58;
  R.deck.push(inst('pyre_lance'), inst('wildfire'), inst('supernova'), inst('furnace_heart', true), inst('glass_shards'));
  if (kind === 'menu') { show('menu'); return; }
  if (kind === 'map') {
    R.floor = 3;
    for (const n of R.map.nodes) if (n.floor <= 2) n.done = true;
    R.pos = R.map.nodes.find((n) => n.floor === 2).id;
    nodeById(R.pos).done = true;
    renderMap(); return;
  }
  if (kind === 'reward') {
    R.floor = 4;
    choiceScreen({
      title: '☠ Elite Felled', sub: 'The ash settles. Choose a card to add to your deck — or walk on.',
      lines: ['● +52 gold', '🏮 Relic: <b>Moth Lantern</b> — Draw 1 extra card on turn 1.', '⚡ Potion: <b>Spark Potion</b>'],
      cards: [inst('supernova'), inst('phoenix_rite'), inst('drowned_bell')],
      onCard: () => {}, actions: [{ label: 'Skip card', fn: () => {} }],
    });
    return;
  }
  // battle / boss cover states
  const boss = kind === 'boss';
  R.floor = boss ? 8 : 5;
  const node = { id: 'shot', floor: R.floor, type: boss ? 'boss' : 'battle' };
  startBattle(node);
  if (!boss) {
    B.enemies = [makeEnemy('bell_wraith', 4), makeEnemy('kiln_golem', 4)];
    B.enemies[0].hp = 31; B.enemies[0].burn = 3; B.enemies[0].vuln = 1;
    B.enemies[1].hp = 47; B.enemies[1].block = 14;
    B.enemies[0].intent = ENEMIES.bell_wraith.moves[2];
    B.enemies[1].intent = ENEMIES.kiln_golem.moves[0];
  } else {
    B.enemies[0].hp = 112; B.enemies[0].burn = 4; B.enemies[0].vuln = 2;
    B.enemies[0].intent = ENEMIES.drowned_bellkeeper.moves[0];
  }
  B.block = 11; B.strength = 2; B.powers = { furnace: 3 };
  B.hand = [inst('supernova'), inst('ember_strike', true), inst('ash_guard'), inst('wildfire'), inst('pyre_lance')];
  B.draw = R.deck.slice(0, 7); B.discard = R.deck.slice(0, 4);
  B.energy = 3; B.turn = 3;
  renderBattle();
}

const params = new URLSearchParams(location.search);
$('#seed-input').value = params.get('seed') || Math.random().toString(36).slice(2, 9);
if (params.get('shot')) stageShot(params.get('shot'));
else { newRun($('#seed-input').value); show('menu'); }

// EMBERFALL content: the card pool, enemies, relics, potions and events of the Ashen Spire.
// Every name, creature and effect here is original to this game. Card text uses {n} for the
// main number so upgrades can re-render it; fx describes what the engine does when played.

export const CARDS = {
  // --- starting deck ---
  ember_strike: { name: 'Ember Strike', cost: 1, type: 'Attack', rarity: 'starter', target: 'enemy',
    text: 'Deal {n} damage.', n: 6, up: { n: 9 }, fx: { dmg: 6 }, art: 'flame' },
  ash_guard: { name: 'Ash Guard', cost: 1, type: 'Skill', rarity: 'starter', target: 'self',
    text: 'Gain {n} Block.', n: 5, up: { n: 8 }, fx: { block: 5 }, art: 'shield' },
  kindle: { name: 'Kindle', cost: 0, type: 'Skill', rarity: 'starter', target: 'self',
    text: 'Draw {n} card. Exhaust.', n: 1, up: { n: 2 }, fx: { draw: 1, exhaust: true }, art: 'spark' },
  // --- common ---
  cinder_arc: { name: 'Cinder Arc', cost: 1, type: 'Attack', rarity: 'common', target: 'all',
    text: 'Deal {n} damage to ALL enemies.', n: 4, up: { n: 6 }, fx: { dmgAll: 4 }, art: 'arc' },
  twin_sparks: { name: 'Twin Sparks', cost: 1, type: 'Attack', rarity: 'common', target: 'enemy',
    text: 'Deal {n} damage twice.', n: 4, up: { n: 5 }, fx: { dmg: 4, hits: 2 }, art: 'twin' },
  soot_veil: { name: 'Soot Veil', cost: 1, type: 'Skill', rarity: 'common', target: 'self',
    text: 'Gain {n} Block. Apply 1 Weak to ALL enemies.', n: 6, up: { n: 9 },
    fx: { block: 6, weakAll: 1 }, art: 'veil' },
  coal_toss: { name: 'Coal Toss', cost: 0, type: 'Attack', rarity: 'common', target: 'enemy',
    text: 'Deal {n} damage. Apply 2 Burn.', n: 3, up: { n: 5 }, fx: { dmg: 3, burn: 2 }, art: 'coal' },
  bell_toll: { name: 'Bell Toll', cost: 1, type: 'Attack', rarity: 'common', target: 'enemy',
    text: 'Deal {n} damage. Apply 1 Vulnerable.', n: 7, up: { n: 10 },
    fx: { dmg: 7, vuln: 1 }, art: 'bell' },
  stoke: { name: 'Stoke the Coals', cost: 1, type: 'Skill', rarity: 'common', target: 'self',
    text: 'Gain {n} Energy next turn. Draw 1.', n: 1, up: { n: 2 },
    fx: { energyNext: 1, draw: 1 }, art: 'stoke' },
  ironbark: { name: 'Ironbark Mantle', cost: 2, type: 'Skill', rarity: 'common', target: 'self',
    text: 'Gain {n} Block.', n: 12, up: { n: 16 }, fx: { block: 12 }, art: 'bark' },
  moth_dance: { name: 'Moth Dance', cost: 1, type: 'Skill', rarity: 'common', target: 'self',
    text: 'Draw {n} cards. Discard 1 at random.', n: 2, up: { n: 3 },
    fx: { draw: 2, discardRandom: 1 }, art: 'moth' },
  // --- uncommon ---
  pyre_lance: { name: 'Pyre Lance', cost: 2, type: 'Attack', rarity: 'uncommon', target: 'enemy',
    text: 'Deal {n} damage. If it kills, gain 1 Energy.', n: 14, up: { n: 18 },
    fx: { dmg: 14, killEnergy: 1 }, art: 'lance' },
  glass_shards: { name: 'Glass Shards', cost: 1, type: 'Attack', rarity: 'uncommon', target: 'enemy',
    text: 'Deal {n} damage 3 times.', n: 3, up: { n: 4 }, fx: { dmg: 3, hits: 3 }, art: 'shards' },
  furnace_heart: { name: 'Furnace Heart', cost: 1, type: 'Power', rarity: 'uncommon', target: 'self',
    text: 'At the start of your turn, gain {n} Block.', n: 3, up: { n: 5 },
    fx: { power: 'furnace' }, art: 'heart' },
  wildfire: { name: 'Wildfire', cost: 1, type: 'Skill', rarity: 'uncommon', target: 'all',
    text: 'Apply {n} Burn to ALL enemies.', n: 3, up: { n: 5 }, fx: { burnAll: 3 }, art: 'wildfire' },
  second_wind: { name: 'Second Wind', cost: 1, type: 'Skill', rarity: 'uncommon', target: 'self',
    text: 'Heal {n} HP. Exhaust.', n: 6, up: { n: 10 }, fx: { heal: 6, exhaust: true }, art: 'wind' },
  anvil_drop: { name: 'Anvil Drop', cost: 2, type: 'Attack', rarity: 'uncommon', target: 'enemy',
    text: 'Deal {n} damage. Apply 2 Weak.', n: 11, up: { n: 15 },
    fx: { dmg: 11, weak: 2 }, art: 'anvil' },
  ember_ward: { name: 'Ember Ward', cost: 1, type: 'Power', rarity: 'uncommon', target: 'self',
    text: 'Whenever you are attacked, deal {n} back.', n: 3, up: { n: 5 },
    fx: { power: 'thorns' }, art: 'ward' },
  smoke_step: { name: 'Smoke Step', cost: 0, type: 'Skill', rarity: 'uncommon', target: 'self',
    text: 'Gain {n} Block. Draw 1.', n: 4, up: { n: 7 }, fx: { block: 4, draw: 1 }, art: 'smoke' },
  // --- rare ---
  supernova: { name: 'Supernova', cost: 3, type: 'Attack', rarity: 'rare', target: 'all',
    text: 'Deal {n} damage to ALL enemies. Exhaust.', n: 22, up: { n: 30 },
    fx: { dmgAll: 22, exhaust: true }, art: 'nova' },
  phoenix_rite: { name: 'Phoenix Rite', cost: 2, type: 'Power', rarity: 'rare', target: 'self',
    text: 'At the start of your turn, draw {n} extra card and gain 1 Energy.', n: 1, up: { n: 2 },
    fx: { power: 'phoenix' }, art: 'phoenix' },
  molten_core: { name: 'Molten Core', cost: 1, type: 'Power', rarity: 'rare', target: 'self',
    text: 'Gain {n} Strength.', n: 2, up: { n: 3 }, fx: { strength: 2 }, art: 'core' },
  drowned_bell: { name: 'Voice of the Bell', cost: 2, type: 'Attack', rarity: 'rare', target: 'all',
    text: 'Deal {n} damage to ALL. Apply 2 Vulnerable to ALL.', n: 10, up: { n: 14 },
    fx: { dmgAll: 10, vulnAll: 2 }, art: 'bellvoice' },
  ash_phalanx: { name: 'Ash Phalanx', cost: 2, type: 'Skill', rarity: 'rare', target: 'self',
    text: 'Gain {n} Block. Block does not expire next turn.', n: 14, up: { n: 20 },
    fx: { block: 14, retainBlock: true }, art: 'phalanx' },
  // --- curse-like / special ---
  cold_ash: { name: 'Cold Ash', cost: 1, type: 'Status', rarity: 'special', target: 'self',
    text: 'Unplayable. At end of turn, take 2 damage.', n: 0, fx: { unplayable: true }, art: 'ash' },
};

export const STARTER_DECK = ['ember_strike','ember_strike','ember_strike','ember_strike',
  'ash_guard','ash_guard','ash_guard','ash_guard','kindle','bell_toll'];

export const ENEMIES = {
  cinder_imp: { name: 'Cinder Imp', hp: [24, 30], art: 'imp', moves: [
    { kind: 'attack', dmg: 6, label: 'Jab' }, { kind: 'attack', dmg: 4, hits: 2, label: 'Double Jab' },
    { kind: 'buff', strength: 2, label: 'Stoke' }] },
  glass_moth: { name: 'Glass Moth', hp: [20, 26], art: 'moth', moves: [
    { kind: 'attack', dmg: 5, label: 'Wing Cut' }, { kind: 'debuff', weak: 1, label: 'Dust' },
    { kind: 'attack', dmg: 8, label: 'Dive' }] },
  ash_hound: { name: 'Ash Hound', hp: [32, 40], art: 'hound', moves: [
    { kind: 'attack', dmg: 8, label: 'Bite' }, { kind: 'attack', dmg: 6, burn: 2, label: 'Ember Bite' },
    { kind: 'defend', block: 8, label: 'Crouch' }] },
  bell_wraith: { name: 'Bell Wraith', hp: [38, 46], art: 'wraith', moves: [
    { kind: 'attack', dmg: 9, label: 'Toll' }, { kind: 'debuff', vuln: 1, label: 'Crack' },
    { kind: 'attack', dmg: 5, hits: 3, label: 'Chime Storm' }] },
  kiln_golem: { name: 'Kiln Golem', hp: [52, 62], art: 'golem', moves: [
    { kind: 'attack', dmg: 11, label: 'Slam' }, { kind: 'defend', block: 14, label: 'Harden' },
    { kind: 'buff', strength: 3, label: 'Overfire' }] },
  soot_archer: { name: 'Soot Archer', hp: [30, 36], art: 'archer', moves: [
    { kind: 'attack', dmg: 7, label: 'Ash Arrow' }, { kind: 'attack', dmg: 10, label: 'Heavy Shaft' },
    { kind: 'debuff', weak: 2, label: 'Smoke Shot' }] },
  // elites
  cinder_knight: { name: 'Cinder Knight', hp: [78, 88], art: 'knight', elite: true, moves: [
    { kind: 'attack', dmg: 12, label: 'Oathblade' }, { kind: 'defend', block: 16, label: 'Raise Shield' },
    { kind: 'attack', dmg: 7, hits: 2, label: 'Twin Oaths' }, { kind: 'buff', strength: 2, label: 'Rekindle' }] },
  moth_queen: { name: 'The Moth Queen', hp: [70, 80], art: 'queen', elite: true, moves: [
    { kind: 'attack', dmg: 6, hits: 3, label: 'Wingbeat' }, { kind: 'debuff', weak: 2, label: 'Pollen' },
    { kind: 'attack', dmg: 15, label: 'Piercing Dive' }] },
  // boss
  drowned_bellkeeper: { name: 'Keeper of the Drowned Bell', hp: [150, 150], art: 'keeper', boss: true, moves: [
    { kind: 'attack', dmg: 14, label: 'First Toll' }, { kind: 'attack', dmg: 8, hits: 2, label: 'Double Toll' },
    { kind: 'debuff', vuln: 2, label: 'Crack the World' }, { kind: 'defend', block: 20, label: 'Sunken Guard' },
    { kind: 'buff', strength: 2, label: 'The Bell Drinks' }] },
};

export const ENCOUNTERS = {
  1: [['cinder_imp'], ['glass_moth', 'cinder_imp'], ['ash_hound']],
  2: [['glass_moth', 'glass_moth'], ['soot_archer'], ['cinder_imp', 'ash_hound']],
  3: [['bell_wraith'], ['soot_archer', 'glass_moth'], ['kiln_golem']],
  4: [['ash_hound', 'ash_hound'], ['bell_wraith', 'cinder_imp'], ['kiln_golem', 'glass_moth']],
  5: [['soot_archer', 'soot_archer'], ['bell_wraith', 'bell_wraith'], ['kiln_golem', 'ash_hound']],
  6: [['cinder_imp', 'bell_wraith', 'glass_moth'], ['kiln_golem', 'soot_archer']],
  7: [['bell_wraith', 'kiln_golem'], ['ash_hound', 'soot_archer', 'cinder_imp']],
};
export const ELITES = ['cinder_knight', 'moth_queen'];

export const RELICS = {
  ember_charm: { name: 'Ember Charm', icon: '🔥', text: 'Start each battle with 6 Block.' },
  brass_lung: { name: 'Brass Lung', icon: '🫁', text: 'Heal 4 HP after each battle.' },
  moth_lantern: { name: 'Moth Lantern', icon: '🏮', text: 'Draw 1 extra card on turn 1.' },
  kiln_heart: { name: 'Kiln Heart', icon: '❤️‍🔥', text: '+1 max Energy. (Now 4.)' },
  gilded_tongs: { name: 'Gilded Tongs', icon: '🥢', text: 'Cards cost 15% less gold in shops; gain 40 gold now.' },
  ash_rosary: { name: 'Ash Rosary', icon: '📿', text: 'Start each battle with 1 Strength.' },
  bell_clapper: { name: 'Bell Clapper', icon: '🔔', text: 'Your first Attack each battle deals +6.' },
  soot_boots: { name: 'Soot Boots', icon: '🥾', text: 'Gain 8 Block whenever you play a Power.' },
  phoenix_feather: { name: 'Phoenix Feather', icon: '🪶', text: 'Once per run, survive death at 12 HP.' },
  glass_eye: { name: 'Glass Eye', icon: '👁️', text: 'See enemy intents one turn ahead (shown as next).' },
  coal_purse: { name: 'Coal Purse', icon: '👛', text: 'Gain 25% more gold from battles.' },
  iron_ladle: { name: 'Iron Ladle', icon: '🥄', text: 'Rest sites also upgrade a random card.' },
};

export const POTIONS = {
  fire_potion: { name: 'Fire Potion', icon: '🧪', text: 'Deal 20 damage to an enemy.' },
  block_potion: { name: 'Stone Potion', icon: '🪨', text: 'Gain 14 Block.' },
  energy_potion: { name: 'Spark Potion', icon: '⚡', text: 'Gain 2 Energy this turn.' },
  heal_potion: { name: 'Ember Draught', icon: '🍵', text: 'Heal 16 HP.' },
};

export const EVENTS = [
  { id: 'shrine', title: 'A Shrine of Cold Ash', body: 'A kneeling statue holds a bowl of grey ash that is still, impossibly, warm.',
    options: [
      { label: 'Press your palm into the ash', sub: 'Lose 6 HP. Gain a random relic.', fx: 'shrine_relic' },
      { label: 'Whisper a name into the bowl', sub: 'Upgrade a random card.', fx: 'upgrade_random' },
      { label: 'Walk away', sub: 'Nothing happens.', fx: 'none' }] },
  { id: 'moth', title: 'The Moth Merchant', body: 'A moth the size of a dog fans its glass wings over a blanket of wares.',
    options: [
      { label: 'Trade 50 gold for its brightest vial', sub: 'Gain 2 random potions.', fx: 'moth_potions', needGold: 50 },
      { label: 'Let it taste your deck', sub: 'Remove a random card. Gain 30 gold.', fx: 'moth_remove' },
      { label: 'Decline politely', sub: 'Nothing happens.', fx: 'none' }] },
  { id: 'fountain', title: 'The Upward Fountain', body: 'Water falls upward here, from a cracked basin into a hole in the ceiling.',
    options: [
      { label: 'Drink from the rising stream', sub: 'Heal 18 HP.', fx: 'heal18' },
      { label: 'Hold a card in the spray', sub: 'Upgrade a card of your choice.', fx: 'upgrade_choice' },
      { label: 'Bottle some for later', sub: 'Gain an Ember Draught.', fx: 'potion_heal' }] },
  { id: 'forge', title: 'The Abandoned Forge', body: 'The bellows breathe on their own. Something in the coals is shaped like a card.',
    options: [
      { label: 'Reach into the coals', sub: 'Take a Cold Ash. Gain a rare card.', fx: 'forge_rare' },
      { label: 'Work the bellows', sub: 'Gain 45 gold.', fx: 'gold45' },
      { label: 'Leave it breathing', sub: 'Nothing happens.', fx: 'none' }] },
];

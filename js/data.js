// All tunable content. Add a dinosaur, skin, perk, recipe or wheel prize by adding a line.
const spikes = (e, z0, z1, n, h, sl, r = .012) => { for (let i = 0; i < n; i++) { const z = z0 + (z1 - z0) * i / (n - 1), p = e.top(z); p.z = z; e.cone(p, e.V(0, 1, -.5), r, h * (.6 + .4 * Math.sin(Math.PI * i / (n - 1))), sl); } };
const TREX = [4, 1, 0, 3, 3], RAP = [1, 0, 3], STE = [1, 0, 2], PAR = [1, 0, 3, 2];
// diet: h plants / c meat. hp, dmg and speed are at level 1. len is metres, nose to tail.
export const DINOS = {
  compy: { name: 'Compsognathus', model: 'raptor', slots: RAP, len: 1.7, seatZ: 0, bones: { Head: 1.25 }, diet: 'c', hp: 40, dmg: 5, speed: 8, temper: 'shy', rare: 0, cost: 150, tame: 2, biome: ['beach', 'jungle', 'desert'], voice: 3.2, small: 1, perk: 'Finds extra coins', nat: ['#5d7a35', '#d9d49a', '#2f4a22'], extra: e => e.eye(.42, .377, .013) },
  raptor: { name: 'Velociraptor', model: 'raptor', slots: RAP, len: 4.4, seatZ: .02, diet: 'c', hp: 130, dmg: 17, speed: 13, temper: 'mean', rare: 1, cost: 450, tame: 4, biome: ['jungle', 'plains', 'desert'], voice: 1.9, perk: 'Fastest runner on land', nat: ['#7a4a2a', '#dcb98a', '#2c1c14'], natP: 'stripes', extra: e => e.eye(.42, .377, .011) },
  dilo: { name: 'Dilophosaurus', model: 'raptor', slots: RAP, len: 5.4, seatZ: .02, diet: 'c', hp: 150, dmg: 15, speed: 11, temper: 'mean', rare: 1, cost: 420, tame: 4, biome: ['jungle', 'beach'], voice: 1.6, perk: 'Bite adds a poison burn', nat: ['#39695a', '#cfc48c', '#d2542e'], natP: 'spots', extra: e => { e.eye(.42, .377, .01); for (const s of [1, -1]) e.ribbon([.46, .44, .41, .38, .355].map(z => { const p = e.top(z); return e.V(p.x + s * .016, p.y - .004, z); }), [0, .04, .062, .055, .012], .004, 12); } },
  pachy: { name: 'Pachycephalosaurus', model: 'para', drop: [3], slots: PAR, len: 4.6, seatZ: 0, diet: 'h', hp: 170, dmg: 20, speed: 10, temper: 'calm', rare: 1, cost: 380, tame: 4, biome: ['plains', 'jungle'], voice: 1.5, perk: 'Charge knocks enemies back', nat: ['#6a5a3c', '#d8cba0', '#c9732f'], natP: 'spots', extra: e => { e.eye(.414, .446, .011); e.ball(e.V(-.012, .475, .385), .034, .036, .046, 12); for (let i = 0; i < 7; i++) { const a = i / 6 * Math.PI; e.cone(e.V(-.012 + Math.cos(a) * .033, .462, .385 - Math.sin(a) * .046), e.V(Math.cos(a), .4, -Math.sin(a)), .007, .02, 14); } } },
  para: { name: 'Parasaurolophus', model: 'para', slots: PAR, len: 7.5, seatZ: 0, diet: 'h', hp: 220, dmg: 14, speed: 11.5, temper: 'shy', rare: 0, cost: 300, tame: 3, biome: ['plains', 'beach', 'jungle', 'snow'], voice: 1.15, perk: 'Gathers berries and fiber', gather: { bush: 3 }, nat: ['#5f7d4a', '#dcd6a4', '#c4482e'], extra: e => e.eye(.414, .446, .01) },
  trike: { name: 'Triceratops', model: 'trike', slots: [1, 0, 4], len: 7.6, seatZ: .02, diet: 'h', hp: 380, dmg: 30, speed: 8.5, temper: 'calm', rare: 1, cost: 600, tame: 5, biome: ['plains', 'beach', 'swamp'], voice: .85, perk: 'Smashes rocks for stone', gather: { rock: 3, bush: 2 }, nat: ['#6f6552', '#cbb98e', '#9a4b32'], extra: e => e.eye(.373, .289, .01) },
  stego: { name: 'Stegosaurus', model: 'stego', slots: STE, len: 8.6, seatZ: .1, diet: 'h', hp: 420, dmg: 28, speed: 7.5, temper: 'calm', rare: 1, cost: 620, tame: 5, biome: ['jungle', 'pines', 'snow'], voice: .8, perk: 'Fells trees for wood', gather: { tree: 3 }, nat: ['#5b6a3a', '#cfc294', '#b5502c'], extra: e => e.eye(.462, .162, .007) },
  ankylo: { name: 'Ankylosaurus', model: 'stego', drop: [2], slots: STE, len: 7.2, seatZ: 0, bones: { Head: 1.35 }, diet: 'h', hp: 520, dmg: 34, speed: 7, temper: 'calm', rare: 2, cost: 900, tame: 6, biome: ['mountain', 'volcano', 'desert'], voice: .7, perk: 'Mines metal and crystal', gather: { rock: 3, ore: 3 }, nat: ['#77613e', '#cbb27a', '#4a3a28'], extra: e => { e.eye(.462, .162, .008); const t = e.tail(); e.ball(e.V(t.x, t.y - .005, t.z + .01), .05, .032, .045, 12); for (let z = -.36; z < .4; z += .052) { const c = e.top(z, 0, .035); for (const x of [-.075, -.04, 0, .04, .075]) { const w = Math.abs(z) < .3 ? 1 : .5, p = e.top(z, x * w, .025); if (p.y < c.y - .1) continue; e.cone(e.V(p.x, p.y, z), e.V(x * 7, 1, -.25), .02 * w, .04 * w, 12); } } for (const s of [1, -1]) for (let z = -.16; z < .22; z += .06) e.cone(e.V(s * .092, .2, z), e.V(s, .25, -.15), .018, .062, 14); } },
  ptera: { name: 'Pteranodon', model: 'raptor', slots: RAP, len: 4.2, seatZ: .06, fly: 1, wings: .95, wingZ: .1, wingY: .93, bones: { 'FrontUpLeg.R': .01, 'FrontUpLeg.L': .01, Tail1: .35, 'BackUpLeg.R': .8, 'BackUpLeg.L': .8 }, diet: 'c', hp: 150, dmg: 14, speed: 17, temper: 'shy', rare: 2, cost: 1100, tame: 6, biome: ['beach', 'mountain', 'snow'], voice: 2.3, perk: 'Flies across the whole island', nat: ['#5a6e78', '#e4d9bd', '#d3622f'], extra: e => { e.eye(.42, .377, .011); e.cone(e.V(-.014, .352, .46), e.V(0, -.12, 1), .027, .19, 14, e.nose()); e.cone(e.V(-.012, .392, .37), e.V(0, .62, -1), .022, .2, 12); } },
  apato: { name: 'Apatosaurus', model: 'brachio', slots: [1, 0], len: 20, den: 2.2, seatZ: 0, diet: 'h', hp: 1100, dmg: 45, speed: 8, temper: 'calm', rare: 2, cost: 1400, tame: 9, biome: ['plains', 'pines'], voice: .42, perk: 'Huge health, carries a camp', gather: { tree: 2 }, nat: ['#6c7265', '#c9c0a0', '#41504f'], extra: e => e.eye(.476, .203, .004) },
  carno: { name: 'Carnotaurus', model: 'trex', slots: TREX, len: 8.2, den: 1.1, seatZ: .04, bones: { Head: .92 }, diet: 'c', hp: 480, dmg: 42, speed: 11.5, temper: 'mean', rare: 2, cost: 1500, tame: 7, biome: ['plains', 'volcano', 'desert'], voice: .95, perk: 'Hits harder the longer it runs', nat: ['#8a4232', '#d9b48a', '#3a1c18'], natP: 'spots', extra: e => { e.eye(.395, .441, .009); for (const s of [1, -1]) e.cone(e.V(-.012 + s * .028, .458, .37), e.V(s * .7, 1, .1), .015, .07, 14); } },
  spino: { name: 'Spinosaurus', model: 'trex', slots: TREX, len: 14, den: 1.7, seatZ: .16, diet: 'c', hp: 850, dmg: 58, speed: 10, temper: 'mean', rare: 3, cost: 2400, tame: 9, biome: ['beach', 'swamp'], voice: .62, swim: 1, perk: 'Swims fast and heals in water', nat: ['#4c6660', '#d3c79c', '#c4502d'], natP: 'stripes', extra: e => { e.eye(.395, .441, .007); const z = [.13, .08, .03, -.03, -.09, -.15, -.21]; e.ribbon(z.map(a => { const p = e.top(a); return e.V(0, p.y, a); }), [.01, .12, .19, .22, .19, .11, .01], .005, 12); } },
  rex: { name: 'Tyrannosaurus', model: 'trex', slots: TREX, len: 13, den: 1.6, seatZ: .06, diet: 'c', hp: 1000, dmg: 72, speed: 10, temper: 'mean', rare: 3, cost: 3000, tame: 10, biome: ['pines', 'volcano', 'snow'], voice: .5, perk: 'Roar scares smaller dinos away', nat: ['#5c4a34', '#c9ae7e', '#2e2418'], natP: 'stripes', extra: e => e.eye(.395, .441, .008) },
  giga: { name: 'Giganotosaurus', model: 'trex', slots: TREX, len: 16, den: 1.9, seatZ: .06, bones: { Head: 1.08 }, diet: 'c', hp: 1500, dmg: 95, speed: 10.5, temper: 'mean', rare: 4, cost: 5200, tame: 14, biome: ['volcano', 'desert'], voice: .4, perk: 'The strongest bite there is', nat: ['#40403f', '#a39a86', '#b3301f'], natP: 'scales', extra: e => { e.eye(.395, .441, .008); spikes(e, .28, -.36, 15, .075, 12); } },
  drake: { name: 'Ember Drake', model: 'trex', slots: TREX, len: 12, den: 1.5, seatZ: .08, fly: 1, wings: 1.05, wingZ: .16, wingY: .97, wingX: .05, bones: { 'FrontUpLeg.R': .01, 'FrontUpLeg.L': .01 }, diet: 'c', hp: 1300, dmg: 80, speed: 19, temper: 'mean', rare: 5, cost: 9000, tame: 99, biome: [], voice: .55, perk: 'Flies, and burns what it bites', nat: ['#3a1512', '#8a2d18', '#ff6a1e', '#ffd23a'], natP: 'lava', glow: 1, extra: e => { e.eye(.395, .441, .01); spikes(e, .3, -.42, 17, .07, 14); for (const s of [1, -1]) { e.cone(e.V(-.012 + s * .03, .462, .33), e.V(s * .4, .55, -1), .017, .13, 14); e.cone(e.V(-.012 + s * .037, .425, .335), e.V(s * .7, .1, -1), .011, .07, 14); } } },
};
export const RARITY = ['Common', 'Uncommon', 'Rare', 'Epic', 'Mythic', 'Legendary'], RCOL = ['#9fb0a0', '#5fbf6a', '#3fa7e0', '#c265e0', '#ff5a3c', '#ffb21e'];
export const STARTERS = ['raptor', 'para', 'trike', 'dilo', 'pachy'];
export const natural = d => ({ a: d.nat[0], b: d.nat[1], c: d.nat[2], d: d.nat[3] || '#ffb52e', p: d.natP || 'plain', glow: d.glow || 0 });
// a back, b belly, c markings, d eyes, p pattern, glow
export const SKINS = {
  natural: { name: 'Natural', cost: 0 },
  mossback: { name: 'Mossback', cost: 120, a: '#3f6b2f', b: '#c8c68a', c: '#233d1c', p: 'spots' },
  sandstorm: { name: 'Sandstorm', cost: 120, a: '#d0a060', b: '#f3e2b8', c: '#8a5a2c', p: 'stripes' },
  zebra: { name: 'Zebra', cost: 200, a: '#f2efe6', b: '#ffffff', c: '#15151a', p: 'zebra' },
  bubblegum: { name: 'Bubblegum', cost: 220, a: '#ff7eb6', b: '#ffe0ef', c: '#62d5ff', d: '#ffffff', p: 'spots' },
  tiger: { name: 'Tiger', cost: 260, a: '#f08322', b: '#fff0d6', c: '#17110d', d: '#b8ff3a', p: 'stripes' },
  camo: { name: 'Jungle camo', cost: 260, a: '#5d6b36', b: '#a49a68', c: '#2c3a1f', d: '#7a5a34', p: 'camo' },
  reef: { name: 'Reef', cost: 320, a: '#0f8ea0', b: '#ffe2a8', c: '#ff6b45', d: '#ffffff', p: 'spots' },
  poison: { name: 'Poison frog', cost: 360, a: '#1c49d6', b: '#ffd21f', c: '#0a0f24', d: '#ff3a2a', p: 'spots' },
  frost: { name: 'Frostbite', cost: 520, a: '#bfe6f5', b: '#ffffff', c: '#4fc0ff', d: '#6ff0ff', p: 'ice', glow: .4 },
  toxic: { name: 'Toxic', cost: 560, a: '#23301c', b: '#4b5a2a', c: '#8cff1f', d: '#d4ff3a', p: 'scales', glow: .8 },
  skeleton: { name: 'Boneyard', cost: 620, a: '#16161c', b: '#26262e', c: '#f1ead6', d: '#ff3a2a', p: 'bones', glow: .6 },
  chrome: { name: 'Chrome', cost: 700, a: '#c9d2d8', b: '#f4f7f8', c: '#7c8890', d: '#38e0ff', p: 'metal' },
  gold: { name: 'Solid gold', cost: 900, a: '#ffb81c', b: '#ffe08a', c: '#d98200', d: '#ffffff', p: 'metal' },
  circuit: { name: 'Circuit', cost: 950, a: '#101a24', b: '#1c2c3a', c: '#18f0ff', d: '#ff2fd0', p: 'circuit', glow: 1 },
  magma: { name: 'Magma', cost: 1100, a: '#1d1411', b: '#3a1a12', c: '#ff5a10', d: '#ffd23a', p: 'lava', glow: 1 },
  rainbow: { name: 'Rainbow', cost: 1300, a: '#ff5a5a', b: '#ffffff', c: '#ffffff', d: '#ffffff', p: 'rainbow' },
  galaxy: { name: 'Galaxy', cost: 1500, a: '#160a3c', b: '#4a1b7a', c: '#e85cff', d: '#8cf6ff', p: 'galaxy', glow: 1 },
  void: { name: 'Voidwalker', cost: 0, wheel: 1, a: '#08060f', b: '#1b0f2c', c: '#8a3dff', d: '#ff3df0', p: 'lava', glow: 1 },
  aurora: { name: 'Aurora', cost: 0, wheel: 1, a: '#06262e', b: '#0f5a55', c: '#4dffb0', d: '#eaffff', p: 'galaxy', glow: 1 },
  // capsule machine only
  coral: { name: 'Coral bloom', r: 2, g: 1, a: '#ff8f7a', b: '#fff1e0', c: '#1fb5a8', d: '#ffffff', p: 'waves' },
  honey: { name: 'Honeycomb', r: 2, g: 1, a: '#f2a516', b: '#fff0b8', c: '#6b3a08', d: '#1a1208', p: 'hex' },
  dusk: { name: 'Dusk fade', r: 2, g: 1, a: '#3b2a6b', b: '#ffb08a', c: '#ff5f7e', d: '#ffe08a', p: 'ombre' },
  mint: { name: 'Mint chip', r: 2, g: 1, a: '#a8f0d0', b: '#ffffff', c: '#3a2418', d: '#3a2418', p: 'spots' },
  storm: { name: 'Stormcaller', r: 3, g: 1, a: '#232c3d', b: '#5a6a86', c: '#8fd8ff', d: '#ffffff', p: 'bolt', glow: 1 },
  tide: { name: 'Deep tide', r: 3, g: 1, a: '#04324a', b: '#0a7a8a', c: '#7dffe8', d: '#ffffff', p: 'waves', glow: .6 },
  ruby: { name: 'Ruby', r: 3, g: 1, a: '#c40f3a', b: '#ff7a94', c: '#6a0420', d: '#ffd0da', p: 'metal' },
  emerald: { name: 'Emerald', r: 3, g: 1, a: '#0a9a55', b: '#8af0b8', c: '#04502c', d: '#eafff2', p: 'metal' },
  nightglow: { name: 'Nightglow', r: 3, g: 1, a: '#0c1420', b: '#13283a', c: '#38ffb0', d: '#b8ffe0', p: 'spots', glow: 1 },
  sakura: { name: 'Petalfall', r: 3, g: 1, a: '#ffd6e4', b: '#ffffff', c: '#ff5f9a', d: '#8a2a55', p: 'camo' },
  plasma: { name: 'Plasma', r: 4, g: 1, a: '#1a0630', b: '#3d0d66', c: '#ff2fd0', d: '#6ff6ff', p: 'bolt', glow: 1 },
  hive: { name: 'Hive mind', r: 4, g: 1, a: '#10140a', b: '#23300e', c: '#c8ff1f', d: '#ffffff', p: 'hex', glow: 1 },
  glacier: { name: 'Glacier king', r: 4, g: 1, a: '#0d3a6b', b: '#d8f6ff', c: '#9fecff', d: '#ffffff', p: 'ice', glow: .8 },
  opal: { name: 'Black opal', r: 4, g: 1, a: '#1a1626', b: '#2f2a48', c: '#ffffff', d: '#ffffff', p: 'opal', glow: .5 },
  sunforged: { name: 'Sunforged', r: 5, g: 1, a: '#fff2c4', b: '#ffffff', c: '#ff9a1e', d: '#ffffff', p: 'lava', glow: 1 },
  eclipse: { name: 'Eclipse', r: 5, g: 1, a: '#050507', b: '#141018', c: '#ffcf5a', d: '#ff3a1a', p: 'waves', glow: 1 },
  nebula: { name: 'Nebula heart', r: 5, g: 1, a: '#0b2a6b', b: '#a81f8a', c: '#ffb86a', d: '#ffffff', p: 'galaxy', glow: 1 },
};
for (const k in SKINS) { const s = SKINS[k]; s.r ??= s.wheel ? 4 : s.cost > 1000 ? 4 : s.cost > 500 ? 3 : s.cost > 199 ? 2 : 1; s.cost ??= 0; }
export const skinFrom = s => s.g ? 'Capsules' : s.wheel ? 'Wheel' : 'Shop, capsules or wheel';
// capsule machine: price in coins, odds per rarity, coins back for a duplicate
export const GACHA = { one: 120, ten: 1080, odds: { 1: 30, 2: 38, 3: 22, 4: 8, 5: 2 }, dupe: { 1: 25, 2: 45, 3: 110, 4: 260, 5: 600 }, pity: 50 };
export const EMOTES = ['Hello!', 'Follow me', 'Help!', 'Nice one!', 'Over here', 'Thanks!', 'Let\'s fight', 'Wait for me'];
export const PEOPLE = { barbarian: { name: 'Bjorn', cost: 0, perk: 'Hits 10% harder', dmg: .1 }, rogue_hooded: { name: 'Wren', cost: 400, perk: 'Runs 10% faster', speed: .1 }, knight: { name: 'Osric', cost: 700, perk: 'Takes 15% less damage', armor: .15 }, mage: { name: 'Ysolde', cost: 700, perk: 'Tames 20% faster', tame: .2 } };
export const PERKS = {
  swift: { name: 'Swift feet', d: 'Run faster', per: '+6% speed', max: 5 }, hide: { name: 'Thick hide', d: 'Take less damage', per: '-6% damage taken', max: 5 }, vigor: { name: 'Vigor', d: 'More health', per: '+20 health', max: 5 },
  lungs: { name: 'Big lungs', d: 'More stamina', per: '+20 stamina', max: 5 }, gather: { name: 'Strong arms', d: 'Gather more', per: '+15% resources', max: 5 }, whisper: { name: 'Beast whisperer', d: 'Tame faster', per: '+12% taming', max: 5 },
  jaws: { name: 'Pack leader', d: 'Your dinos bite harder', per: '+10% dino damage', max: 5 }, lucky: { name: 'Lucky shell', d: 'Find more coins', per: '+15% coins', max: 5 }, regen: { name: 'Fast healer', d: 'You and your dinos heal quicker', per: '+30% healing', max: 5 }, rider: { name: 'Jockey', d: 'Mounts move faster', per: '+5% mount speed', max: 5 },
};
export const ITEMS = { wood: 'Wood', fiber: 'Fiber', stone: 'Stone', berry: 'Berries', meat: 'Raw meat', cooked: 'Cooked meat', hide: 'Hide', metal: 'Metal', crystal: 'Crystal', kibble: 'Kibble', dart: 'Sleep darts', bandage: 'Bandage', saddle: 'Saddle' };
export const RECIPES = [
  { id: 'axe', tool: 1, name: 'Stone axe', d: 'Gather wood and stone three times faster', cost: { wood: 5, stone: 5, fiber: 4 } },
  { id: 'club', tool: 1, name: 'Sleep club', d: 'Knocks dinos out so you can tame them', cost: { wood: 8, fiber: 6 } },
  { id: 'spear', tool: 1, name: 'Spear', d: 'Long reach, good damage', cost: { wood: 10, stone: 6, fiber: 8 } },
  { id: 'bow', tool: 1, name: 'Crossbow', d: 'Shoots sleep darts from a distance', cost: { wood: 25, fiber: 20, hide: 6 } },
  { id: 'blade', tool: 1, name: 'Crystal glaive', d: 'The best weapon on the island', cost: { metal: 25, crystal: 15, hide: 20 } },
  { id: 'dart', n: 6, name: 'Sleep darts', d: 'Ammo for the crossbow', cost: { wood: 3, stone: 2, berry: 6 } },
  { id: 'saddle', n: 1, name: 'Saddle', d: 'Fit one to a tamed dino to ride it', cost: { hide: 12, fiber: 15, wood: 6 } },
  { id: 'kibble', n: 2, name: 'Kibble', d: 'Any dino loves it. Tames three times faster', cost: { cooked: 2, berry: 10, fiber: 4 } },
  { id: 'bandage', n: 1, name: 'Bandage', d: 'Restores 50 health', cost: { fiber: 10, hide: 1 } },
  { id: 'cooked', n: 1, name: 'Cooked meat', d: 'Filling and heals. Stand near a campfire', cost: { meat: 1 }, near: 'campfire' },
];
export const BUILDS = [
  { id: 'foundation', name: 'Foundation', cost: { wood: 8, stone: 4 }, k: 'cell' }, { id: 'wall', name: 'Wall', cost: { wood: 6, fiber: 2 }, k: 'edge' }, { id: 'doorway', name: 'Doorway', cost: { wood: 6, fiber: 2 }, k: 'edge' }, { id: 'window', name: 'Window wall', cost: { wood: 6, fiber: 3 }, k: 'edge' },
  { id: 'ceiling', name: 'Ceiling', cost: { wood: 8, fiber: 4 }, k: 'cell' }, { id: 'stairs', name: 'Stairs', cost: { wood: 8 }, k: 'cell' }, { id: 'roof', name: 'Sloped roof', cost: { wood: 6, fiber: 8 }, k: 'cell' }, { id: 'stonewall', name: 'Stone wall', cost: { stone: 12, metal: 1 }, k: 'edge' },
  { id: 'fence', name: 'Fence', cost: { wood: 4 }, k: 'edge' }, { id: 'campfire', name: 'Campfire', cost: { wood: 6, stone: 6 }, k: 'free' }, { id: 'torch', name: 'Torch', cost: { wood: 3, fiber: 3 }, k: 'free' }, { id: 'bed', name: 'Bed (respawn)', cost: { wood: 10, hide: 4, fiber: 12 }, k: 'free' },
  { id: 'totem', name: 'Rex totem', cost: { wood: 20, crystal: 3 }, k: 'free' }, { id: 'lamp', name: 'Crystal lamp', cost: { crystal: 4, metal: 2 }, k: 'free' },
];
export const WHEEL = [ { t: 'coins', n: 50, w: 20, l: '50' }, { t: 'item', id: 'kibble', n: 5, w: 14, l: '5 kibble' }, { t: 'coins', n: 150, w: 14, l: '150' }, { t: 'item', id: 'saddle', n: 1, w: 10, l: 'Saddle' }, { t: 'skin', w: 8, l: 'Skin' }, { t: 'cap', n: 1, w: 18, l: 'Capsule' }, { t: 'point', n: 1, w: 7, l: 'Perk' }, { t: 'item', id: 'metal', n: 20, w: 10, l: '20 metal' }, { t: 'egg', w: 5, l: 'Dino egg' }, { t: 'coins', n: 1000, w: 2, l: '1000' } ];
export const SPIN_COST = 150;
export const QUESTS = [ ['wood', 'Gather 40 wood', 40, 80], ['stone', 'Gather 30 stone', 30, 80], ['berry', 'Pick 40 berries', 40, 60], ['kill', 'Defeat 5 wild dinos', 5, 120], ['tame', 'Tame a dino', 1, 150], ['build', 'Build 10 pieces', 10, 100], ['coin', 'Pick up 25 shell coins', 25, 90], ['ride', 'Ride for 1,500 metres', 1500, 100], ['crate', 'Open a sky crate', 1, 110], ['craft', 'Craft 5 things', 5, 70] ];

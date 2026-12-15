// ── ScorchQuest tuning + content data ────────────────────────────────────────

export const WORLD = { w: 3600, h: 3600 }
export const DAY_LENGTH = 320 // seconds for a full day/night cycle

export const HEROES = [
  {
    id: 'hero1',
    name: 'Rami',
    role: 'The Wanderer',
    idle: 'hero1_idle',
    run: 'hero1_run',
    accent: '#F2A03D',
    desc: 'Balanced survivor. Reads the dunes — finds more from every cache.',
    perk: '+35% scavenge yield',
    gather: 1.35,
    waterMul: 1,
    heatMul: 1,
    speed: 1,
    craftMul: 1,
    bars: { endurance: 0.6, speed: 0.6, scavenge: 0.95, build: 0.5 },
  },
  {
    id: 'hero2',
    name: 'Nour',
    role: 'The Engineer',
    idle: 'hero2_idle',
    run: 'hero2_run',
    accent: '#3FB6B0',
    desc: 'Cooling backpack keeps core heat low — but the fans drink your water.',
    perk: '−32% heat gain, thirstier',
    gather: 1,
    waterMul: 1.2,
    heatMul: 0.68,
    speed: 1,
    craftMul: 1,
    bars: { endurance: 0.5, speed: 0.6, scavenge: 0.5, build: 0.95 },
  },
  {
    id: 'hero3',
    name: 'Sahar',
    role: 'The Ranger',
    idle: 'hero3_idle',
    run: 'hero3_run',
    accent: '#7FB05A',
    desc: 'Fast over open sand, and sips slower than anyone else.',
    perk: '+14% speed, −18% thirst',
    gather: 1,
    waterMul: 0.82,
    heatMul: 1.05,
    speed: 1.14,
    craftMul: 1,
    bars: { endurance: 0.7, speed: 0.95, scavenge: 0.55, build: 0.4 },
  },
  {
    id: 'hero4',
    name: 'Farid',
    role: 'The Mechanic',
    idle: 'hero4_idle',
    run: 'hero4_run',
    accent: '#C0793C',
    desc: 'Solar pack, thick hide. Builds and repairs for far less scrap.',
    perk: '−30% build cost, tougher',
    gather: 1.15,
    waterMul: 1.05,
    heatMul: 0.92,
    speed: 0.94,
    craftMul: 0.7,
    bars: { endurance: 0.95, speed: 0.45, scavenge: 0.6, build: 0.85 },
  },
]

// Regions. The desert is the whole map; the rest are hotspots laid on top.
export const ZONES = [
  {
    id: 'desert', name: 'The Burning Desert', x: 1800, y: 1800, r: 0,
    tint: 0x000000, alpha: 0, heat: 1, label: false,
    loot: ['wood', 'metal', 'fabric'], enemies: 0,
    blurb: 'Open sand, no shade, the sun straight overhead. Cross it fast.',
  },
  {
    id: 'village', name: 'Abandoned Village', x: 880, y: 900, r: 430,
    tint: 0xB98A56, alpha: 0.34, heat: 0.92,
    loot: ['fabric', 'wood', 'metal'], enemies: 2,
    blurb: 'Half-buried huts. Fabric, timber and the occasional vulture.',
  },
  {
    id: 'canyon', name: 'Rocky Canyon', x: 2860, y: 880, r: 440,
    tint: 0xC4763F, alpha: 0.36, heat: 1.18,
    loot: ['metal', 'wood', 'metal'], enemies: 2,
    blurb: 'Rock walls hold the heat in. Rich in scrap, brutal by noon.',
  },
  {
    id: 'solar', name: 'Solar Power Station', x: 1800, y: 700, r: 380,
    tint: 0xE0C96B, alpha: 0.3, heat: 1.24,
    loot: ['tech', 'metal'], enemies: 1,
    blurb: 'Dead panels, live circuitry. The only source of tech parts.',
  },
  {
    id: 'oasis', name: 'Forgotten Oasis', x: 2820, y: 2760, r: 360,
    tint: 0x3E9AA8, alpha: 0.36, heat: 0.55,
    loot: ['water', 'water', 'food'], enemies: 0, water: true,
    blurb: 'The one open water on the map. Cool, wet, and far from cover.',
  },
  {
    id: 'bunker', name: 'Underground Shelter', x: 830, y: 2800, r: 350,
    tint: 0x7A6650, alpha: 0.4, heat: 0.36,
    loot: ['tech', 'metal', 'fabric'], enemies: 0, cool: true,
    blurb: 'Naturally cold. The best ground on the map for a permanent camp.',
  },
]

export const RESOURCES = {
  water: { label: 'Water', emoji: '💧', color: 0x49C6E5 },
  wood: { label: 'Wood', emoji: '🪵', color: 0xB07A3E },
  metal: { label: 'Scrap', emoji: '🔩', color: 0x9FB3C8 },
  fabric: { label: 'Fabric', emoji: '🧵', color: 0xE0C36B },
  food: { label: 'Rations', emoji: '🍖', color: 0xD9735A },
  tech: { label: 'Circuits', emoji: '⚙️', color: 0x7FE0C8 },
  cache: { label: 'Cache', emoji: '📦', color: 0x8FF0D8 },
}

// Crafting. cost values are scaled by the hero's craftMul (rounded, min 1).
export const RECIPES = [
  {
    id: 'drink', kind: 'instant', name: 'Drink Water', icon: '💧',
    cost: {}, desc: 'Gulp a stored water bottle. +38 hydration.',
    effect: '+38 hydration',
  },
  {
    id: 'ration', kind: 'instant', name: 'Eat Rations', icon: '🍖',
    cost: {}, desc: 'Eat stored food. +45 energy, +6 hydration.',
    effect: '+45 energy',
  },
  {
    id: 'repair', kind: 'instant', name: 'Repair Gear', icon: '🔧',
    cost: { metal: 2 }, desc: 'Patch a broken piece of cooling gear. Restores it instantly.',
    effect: 'Fixes 1 broken item',
  },
  {
    id: 'tent', kind: 'shelter', tier: 1, name: 'Desert Tent', icon: '⛺',
    cost: { wood: 3, fabric: 2 },
    desc: 'Pitch a sun shade where you stand. Blocks heat and sandstorms.',
    effect: 'Shade · blocks storm damage',
  },
  {
    id: 'hut', kind: 'shelter', tier: 2, name: 'Wooden Shelter', icon: '🏚️',
    cost: { wood: 6, metal: 4 },
    desc: 'Upgrade your camp. Wider shade, faster cooling.',
    effect: 'Wider shade · faster cooling',
  },
  {
    id: 'bunker', kind: 'shelter', tier: 3, name: 'Cooled Bunker', icon: '🏗️',
    cost: { metal: 8, tech: 4, wood: 4 },
    desc: 'Sealed and insulated. The desert cannot reach you here.',
    effect: 'Almost no heat gain',
  },
  {
    id: 'vest', kind: 'gear', name: 'Cooling Vest', icon: '🦺',
    cost: { fabric: 3, tech: 2 },
    desc: 'Woven coolant cells. Core heat builds 30% slower, forever.',
    effect: '−30% heat gain',
  },
  {
    id: 'fan', kind: 'gear', name: 'Solar Fan', icon: '🌀',
    cost: { metal: 3, tech: 2 },
    desc: 'Runs off the sun. Slowly pulls your core temperature down.',
    effect: 'Cooling over time',
  },
  {
    id: 'pack', kind: 'gear', name: 'Hydration Pack', icon: '🎒',
    cost: { fabric: 3, metal: 2 },
    desc: '+30 max hydration. Fill it at any water source.',
    effect: '+30 max hydration',
  },
  {
    id: 'collector', kind: 'gear', name: 'Condenser', icon: '🧊',
    cost: { wood: 4, metal: 3, tech: 1 },
    desc: 'Pulls a bottle of water out of the night air every 22s.',
    effect: '+1 water / 22s',
  },
  {
    id: 'flare', kind: 'instant', name: 'Flare Shot', icon: '🎆',
    cost: { tech: 1, fabric: 1 },
    desc: 'Light the sky. Reveals nearby crates and scares vultures for 12s.',
    effect: 'Reveal drops · scare birds',
  },
  {
    id: 'filter', kind: 'instant', name: 'Sand Filter', icon: '🧪',
    cost: { fabric: 1, wood: 1 },
    desc: 'Squeeze moisture from dry sand. +18 hydration without a bottle.',
    effect: '+18 hydration (no bottle)',
  },
  {
    id: 'torch', kind: 'gear', name: 'Night Torch', icon: '🔦',
    cost: { wood: 2, fabric: 1 },
    desc: 'Burns bright at night. Enemies keep more distance after dark.',
    effect: 'Night vision · less aggro',
  },
  {
    id: 'cooler', kind: 'gear', name: 'Clay Cooler', icon: '🏺',
    cost: { wood: 2, metal: 1, fabric: 1 },
    desc: 'Evaporative pot. Slow passive cooling while standing still.',
    effect: 'Passive cool when idle',
  },
]

export const SHELTER = [
  { radius: 0, name: 'No shelter' },
  { radius: 150, name: 'Desert Tent' },
  { radius: 215, name: 'Wooden Shelter' },
  { radius: 290, name: 'Cooled Bunker' },
]

export const WEATHER = {
  clear: { label: 'Clear sky', icon: '☀️', tone: 'good' },
  heatwave: { label: 'Heatwave', icon: '🔥', tone: 'bad' },
  sandstorm: { label: 'Sandstorm', icon: '🌪️', tone: 'bad' },
  dryspell: { label: 'Dry spell', icon: '🥵', tone: 'bad' },
}

// Ordered objective chain — one live goal at a time keeps the run readable.
export const OBJECTIVES = [
  {
    id: 'scavenge5', label: 'Scavenge 5 supplies', hint: 'Walk over glowing caches and debris', icon: '🎒',
    field: 'gathered', target: 5,
    reward: { items: { water: 1 }, score: 80 },
  },
  {
    id: 'water3', label: 'Collect 3 water', hint: 'Oasis south-east, or open water crates', icon: '💧',
    field: 'resWater', target: 3,
    reward: { items: { food: 1 }, score: 100 },
  },
  {
    id: 'scavenge10', label: 'Scavenge 10 supplies', hint: 'Keep walking the dunes', icon: '🎒',
    field: 'gathered', target: 10,
    reward: { items: { water: 1 }, score: 120 },
  },
  {
    id: 'shade', label: 'Pitch your first shelter', hint: 'Workbench → Desert Tent', icon: '⛺',
    field: 'tier', target: 1,
    reward: { items: { fabric: 2, metal: 1 }, score: 160 },
  },
  {
    id: 'wood5', label: 'Stockpile 5 wood', hint: 'Village and canyon debris', icon: '🪵',
    field: 'resWood', target: 5,
    reward: { items: { metal: 1 }, score: 140 },
  },
  {
    id: 'village', label: 'Reach the Abandoned Village', hint: 'North-west of the open sand', icon: '🏚️',
    field: 'villageSeen', target: 1,
    reward: { items: { fabric: 1, wood: 1 }, score: 180 },
  },
  {
    id: 'metal5', label: 'Stockpile 5 scrap', hint: 'Canyon walls and solar station', icon: '🔩',
    field: 'resMetal', target: 5,
    reward: { items: { water: 1 }, score: 150 },
  },
  {
    id: 'oasis', label: 'Reach the Forgotten Oasis', hint: 'South-east — the only open water', icon: '💧',
    field: 'oasisSeen', target: 1,
    reward: { items: { water: 2 }, score: 220 },
  },
  {
    id: 'fabric4', label: 'Gather 4 fabric', hint: 'Village huts and bunker cloth', icon: '🧵',
    field: 'resFabric', target: 4,
    reward: { items: { food: 1 }, score: 160 },
  },
  {
    id: 'gear', label: 'Build one piece of cooling gear', hint: 'Vest, fan, pack or condenser', icon: '🦺',
    field: 'gearCount', target: 1,
    reward: { items: { water: 1, food: 1 }, score: 240 },
  },
  {
    id: 'canyon', label: 'Enter the Rocky Canyon', hint: 'North-east — hot and rich in scrap', icon: '🪨',
    field: 'canyonSeen', target: 1,
    reward: { items: { metal: 2 }, score: 200 },
  },
  {
    id: 'scavenge20', label: 'Scavenge 20 supplies', hint: 'Every crate counts', icon: '🎒',
    field: 'gathered', target: 20,
    reward: { items: { water: 1, metal: 1 }, score: 260 },
  },
  {
    id: 'weather', label: 'Ride out a sandstorm', hint: 'Stay in shade until it passes', icon: '🌪️',
    field: 'storms', target: 1,
    reward: { items: { metal: 2 }, score: 280 },
  },
  {
    id: 'solar', label: 'Reach the Solar Power Station', hint: 'Due north — only source of circuits', icon: '☀️',
    field: 'solarSeen', target: 1,
    reward: { items: { tech: 1 }, score: 260 },
  },
  {
    id: 'tech2', label: 'Salvage 2 circuits', hint: 'Solar station and bunker', icon: '⚙️',
    field: 'resTech', target: 2,
    reward: { items: { water: 1 }, score: 240 },
  },
  {
    id: 'explore4', label: 'Survey 4 regions', hint: 'Push deeper into the wastes', icon: '🗺️',
    field: 'zones', target: 4,
    reward: { items: { tech: 1, metal: 2 }, score: 320 },
  },
  {
    id: 'food4', label: 'Stock 4 rations', hint: 'Oasis food crates and village stores', icon: '🍖',
    field: 'resFood', target: 4,
    reward: { items: { water: 1 }, score: 180 },
  },
  {
    id: 'drop1', label: 'Open a supply drop', hint: 'Crates fall when the air is thickest', icon: '📦',
    field: 'drops', target: 1,
    reward: { items: { fabric: 1 }, score: 200 },
  },
  {
    id: 'craft3', label: 'Craft 3 times', hint: 'Workbench — gear, food or shelter', icon: '🔧',
    field: 'crafted', target: 3,
    reward: { items: { metal: 1, wood: 1 }, score: 220 },
  },
  {
    id: 'hut', label: 'Upgrade to a Wooden Shelter', hint: 'Wider shade, faster cooling', icon: '🏚️',
    field: 'tier', target: 2,
    reward: { items: { wood: 3 }, score: 380 },
  },
  {
    id: 'heatwave', label: 'Survive a heatwave', hint: 'Shade and water until the sky softens', icon: '🔥',
    field: 'heatwaves', target: 1,
    reward: { items: { water: 2 }, score: 300 },
  },
  {
    id: 'scavenge30', label: 'Scavenge 30 supplies', hint: 'A true scavenger of the wastes', icon: '🎒',
    field: 'gathered', target: 30,
    reward: { items: { tech: 1, water: 1 }, score: 360 },
  },
  {
    id: 'bunkerZone', label: 'Find the Underground Shelter', hint: 'South-west — naturally cold', icon: '🕳️',
    field: 'bunkerSeen', target: 1,
    reward: { items: { tech: 1, fabric: 1 }, score: 280 },
  },
  {
    id: 'drops3', label: 'Open 3 supply drops', hint: 'Watch the sky when heat peaks', icon: '📦',
    field: 'drops', target: 3,
    reward: { items: { tech: 2 }, score: 420 },
  },
  {
    id: 'explore6', label: 'Survey all 6 regions', hint: 'Map every hotspot on the wastes', icon: '🗺️',
    field: 'zones', target: 6,
    reward: { items: { water: 2, tech: 1 }, score: 500 },
  },
  {
    id: 'day2', label: 'Survive to Day 2', hint: 'Night brings relief — use it', icon: '🌙',
    field: 'day', target: 2,
    reward: { items: { water: 2, food: 2 }, score: 520 },
  },
  {
    id: 'gear2', label: 'Wear two cooling pieces', hint: 'Combine vest, fan, pack, condenser', icon: '🦺',
    field: 'gearCount', target: 2,
    reward: { items: { water: 2 }, score: 400 },
  },
  {
    id: 'scavenge45', label: 'Scavenge 45 supplies', hint: 'Leave nothing in the sand', icon: '🎒',
    field: 'gathered', target: 45,
    reward: { items: { metal: 2, food: 1 }, score: 480 },
  },
  {
    id: 'craft8', label: 'Craft 8 times', hint: 'Build, repair, drink, eat', icon: '🔧',
    field: 'crafted', target: 8,
    reward: { items: { tech: 1 }, score: 360 },
  },
  {
    id: 'drops6', label: 'Open 6 supply drops', hint: 'The sky is a second warehouse', icon: '📦',
    field: 'drops', target: 6,
    reward: { items: { water: 2, tech: 1 }, score: 550 },
  },
  {
    id: 'day3', label: 'Survive to Day 3', hint: 'Few last this long in the open', icon: '🌙',
    field: 'day', target: 3,
    reward: { items: { water: 3, food: 2 }, score: 700 },
  },
  {
    id: 'gearAll', label: 'Assemble full cooling kit', hint: 'All four gear pieces', icon: '🛠️',
    field: 'gearCount', target: 4,
    reward: { items: { water: 2, food: 2 }, score: 650 },
  },
  {
    id: 'scavenge60', label: 'Scavenge 60 supplies', hint: 'Master scavenger of the dunes', icon: '🏆',
    field: 'gathered', target: 60,
    reward: { items: { tech: 2, water: 2 }, score: 720 },
  },
  {
    id: 'bunker', label: 'Seal a Cooled Bunker', hint: 'The desert cannot reach you there', icon: '🏗️',
    field: 'tier', target: 3,
    reward: { items: { water: 2 }, score: 900 },
  },
  {
    id: 'day4', label: 'Survive to Day 4', hint: 'Legend of the burning waste', icon: '☀️',
    field: 'day', target: 4,
    reward: { items: { water: 3, tech: 2 }, score: 1000 },
  },
]

export const RANKS = [
  { min: 0, name: 'Greenhorn', color: '#C9A271' },
  { min: 500, name: 'Sand Scavenger', color: '#E0B070' },
  { min: 1100, name: 'Sunwalker', color: '#FFB15C' },
  { min: 1900, name: 'Dust Runner', color: '#FF9B3D' },
  { min: 3000, name: 'Heatbreaker', color: '#FF7A1A' },
  { min: 4500, name: 'Mirage Saint', color: '#FFE6B0' },
]

export function rankFor(score) {
  let out = RANKS[0]
  for (const r of RANKS) if (score >= r.min) out = r
  return out
}

export const DROP = { first: 55, gap: 78, life: 78 }

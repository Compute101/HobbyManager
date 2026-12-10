// data.js — core data model, storage, defaults

export const GAME_SYSTEMS = {
  old_world: {
    id: 'old_world',
    label: 'Warhammer: The Old World',
    shortLabel: 'Old World',
    terms: { army: 'Army', group: 'Regiment', model: 'Warrior', session: 'Campaign' },
    theme: 'theme-old-world'
  },
  wh40k: {
    id: 'wh40k',
    label: 'Warhammer 40,000',
    shortLabel: '40K',
    terms: { army: 'Force', group: 'Squad', model: 'Operative', session: 'Mission' },
    theme: 'theme-40k'
  },
  horus_heresy: {
    id: 'horus_heresy',
    label: 'Horus Heresy',
    shortLabel: 'Heresy',
    terms: { army: 'Legion', group: 'Squad', model: 'Legionary', session: 'Campaign' },
    theme: 'theme-heresy'
  },
  age_of_sigmar: {
    id: 'age_of_sigmar',
    label: 'Age of Sigmar',
    shortLabel: 'AoS',
    terms: { army: 'Warhost', group: 'Warband', model: 'Warrior', session: 'Battle' },
    theme: 'theme-aos'
  },
  custom: {
    id: 'custom',
    label: 'Custom',
    shortLabel: 'Custom',
    terms: { army: 'Army', group: 'Unit', model: 'Model', session: 'Session' },
    theme: 'theme-default'
  }
};

export const DEFAULT_STAGES = [
  { id: 's1', name: 'Assembly',  points: 2, phase: 'assembly', skippable: false, threshold: 'table_ready' },
  { id: 's2', name: 'Prime',     points: 1, phase: 'painting', skippable: false, threshold: null },
  { id: 's3', name: 'Basecoat',  points: 2, phase: 'painting', skippable: false, threshold: null },
  { id: 's4', name: 'Shade',     points: 1, phase: 'painting', skippable: false, threshold: null },
  { id: 's5', name: 'Layer',     points: 1, phase: 'painting', skippable: true,  threshold: null },
  { id: 's6', name: 'Highlight', points: 2, phase: 'painting', skippable: true,  threshold: 'painted' },
  { id: 's7', name: 'Basing',    points: 1, phase: 'basing',   skippable: true,  threshold: 'finished' },
];

// Built-in model type presets
export const BUILTIN_MODEL_TYPES = [
  {
    id: 'infantry',
    name: 'Infantry',
    builtIn: true,
    stages: [
      { id: 's1', name: 'Assembly',  points: 2, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 1, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 2, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Shade',     points: 1, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Layer',     points: 1, phase: 'painting', skippable: true,  threshold: null },
      { id: 's6', name: 'Highlight', points: 2, phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's7', name: 'Basing',    points: 1, phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'jump_infantry',
    name: 'Jump Pack / Flying Infantry',
    builtIn: true,
    // Same shape as Infantry, but wings/jump packs add extra surface and
    // fiddly detail (feathers, exhaust vents, harness straps), so the
    // hands-on-model stages step up a notch. Prime and Basing are unchanged
    // since priming coverage and the base itself aren't affected.
    stages: [
      { id: 's1', name: 'Assembly',  points: 3, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 1, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 3, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Shade',     points: 2, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Layer',     points: 2, phase: 'painting', skippable: true,  threshold: null },
      { id: 's6', name: 'Highlight', points: 3, phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's7', name: 'Basing',    points: 1, phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'cavalry',
    name: 'Cavalry',
    builtIn: true,
    stages: [
      { id: 's1', name: 'Assembly',  points: 4, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 3, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 8, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Shade',     points: 3, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Layer',     points: 3, phase: 'painting', skippable: true,  threshold: null },
      { id: 's6', name: 'Highlight', points: 6, phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's7', name: 'Basing',    points: 3, phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'monster',
    name: 'Monster / Large',
    builtIn: true,
    stages: [
      { id: 's1', name: 'Assembly',  points: 18, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 9,  phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 18, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Shade',     points: 14, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Layer',     points: 9,  phase: 'painting', skippable: true,  threshold: null },
      { id: 's6', name: 'Highlight', points: 18, phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's7', name: 'Basing',    points: 14, phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'behemoth',
    name: 'Behemoth',
    builtIn: true,
    stages: [
      { id: 's1', name: 'Assembly',  points: 38, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 19, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 37, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Shade',     points: 25, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Layer',     points: 19, phase: 'painting', skippable: true,  threshold: null },
      { id: 's6', name: 'Highlight', points: 37, phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's7', name: 'Basing',    points: 25, phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'character',
    name: 'Character / Hero',
    builtIn: true,
    defaultSkipped: ['s8', 's9'],
    stages: [
      { id: 's1', name: 'Assembly',     points: 3, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',        points: 1, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',     points: 4, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Shade',        points: 2, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Layer',        points: 4, phase: 'painting', skippable: true,  threshold: null },
      { id: 's6', name: 'Highlight',    points: 5, phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's7', name: 'Face Detail',  points: 4, phase: 'painting', skippable: true,  threshold: null },
      { id: 's8', name: 'Freehand',     points: 5, phase: 'painting', skippable: true,  threshold: null },
      { id: 's9', name: 'OSL',          points: 5, phase: 'painting', skippable: true,  threshold: null },
      { id: 's10', name: 'Basing',      points: 2, phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'warmachine',
    name: 'War Machine',
    builtIn: true,
    // Crew count varies per machine (2-3 typical), so crew stages are tagged
    // group:'crew' and sized against the model's own crewQuantity instead of
    // its quantity (which is always 1 machine per entry). Threshold tags sit
    // on whichever stage — hull or crew — comes last within its phase, so
    // reaching a milestone always requires both halves to be done.
    defaultCrewQuantity: 3,
    stages: [
      { id: 'h1', name: 'Assembly',       points: 6, phase: 'assembly', skippable: false, threshold: null },
      { id: 'c1', name: 'Crew Assembly',  points: 2, phase: 'assembly', skippable: false, threshold: 'table_ready', group: 'crew' },
      { id: 'h2', name: 'Prime',          points: 3, phase: 'painting', skippable: false, threshold: null },
      { id: 'c2', name: 'Crew Prime',     points: 1, phase: 'painting', skippable: false, threshold: null, group: 'crew' },
      { id: 'h3', name: 'Basecoat',       points: 6, phase: 'painting', skippable: false, threshold: null },
      { id: 'c3', name: 'Crew Basecoat',  points: 2, phase: 'painting', skippable: false, threshold: null, group: 'crew' },
      { id: 'h4', name: 'Shade',          points: 3, phase: 'painting', skippable: false, threshold: null },
      { id: 'c4', name: 'Crew Shade',     points: 1, phase: 'painting', skippable: false, threshold: null, group: 'crew' },
      { id: 'h5', name: 'Layer',          points: 3, phase: 'painting', skippable: true,  threshold: null },
      { id: 'c5', name: 'Crew Layer',     points: 1, phase: 'painting', skippable: true,  threshold: null, group: 'crew' },
      { id: 'h6', name: 'Highlight',      points: 6, phase: 'painting', skippable: true,  threshold: null },
      { id: 'c6', name: 'Crew Highlight', points: 2, phase: 'painting', skippable: true,  threshold: 'painted', group: 'crew' },
      { id: 'h7', name: 'Basing',         points: 3, phase: 'basing',   skippable: true,  threshold: null },
      { id: 'c7', name: 'Crew Basing',    points: 1, phase: 'basing',   skippable: true,  threshold: 'finished', group: 'crew' },
    ]
  },
  {
    id: 'vehicle',
    name: 'Light Vehicle',
    builtIn: true,
    // No Basing stage — tanks and skimmers sit on the table (or a flight
    // stand) rather than a scenic base, so Highlight is the final stage and
    // carries the 'finished' threshold directly.
    stages: [
      { id: 's1', name: 'Assembly',  points: 12, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 6,  phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 10, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Shade',     points: 4,  phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Layer',     points: 6,  phase: 'painting', skippable: true,  threshold: null },
      { id: 's6', name: 'Highlight', points: 12, phase: 'painting', skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'large_vehicle',
    name: 'Large Vehicle',
    builtIn: true,
    // Double the surface area of a Light Vehicle — stage points scale up
    // proportionally rather than being an arbitrary round number. No Basing
    // stage — see Light Vehicle.
    stages: [
      { id: 's1', name: 'Assembly',  points: 24, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 12, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 20, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Shade',     points: 8,  phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Layer',     points: 12, phase: 'painting', skippable: true,  threshold: null },
      { id: 's6', name: 'Highlight', points: 24, phase: 'painting', skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'super_heavy_vehicle',
    name: 'Super-Heavy Vehicle',
    builtIn: true,
    // Baneblade-chassis tanks, gargants, and titans — quadruple a Light
    // Vehicle's stage points (50 → 200). No Basing stage — see Light Vehicle.
    stages: [
      { id: 's1', name: 'Assembly',  points: 48, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 24, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 40, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Shade',     points: 16, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Layer',     points: 24, phase: 'painting', skippable: true,  threshold: null },
      { id: 's6', name: 'Highlight', points: 48, phase: 'painting', skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'skimmer',
    name: 'Light Skimmer',
    builtIn: true,
    // Functionally identical to Light Vehicle — same painting workload —
    // this is purely a distinct type so anti-grav vehicles get the skimmer
    // icon instead of the tracked-tank icon in the pile pictogram. No Basing
    // stage — skimmers mount on a flight stand instead of a scenic base.
    stages: [
      { id: 's1', name: 'Assembly',  points: 12, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 6,  phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 10, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Shade',     points: 4,  phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Layer',     points: 6,  phase: 'painting', skippable: true,  threshold: null },
      { id: 's6', name: 'Highlight', points: 12, phase: 'painting', skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'large_skimmer',
    name: 'Large Skimmer',
    builtIn: true,
    // Double the surface area of a Light Skimmer, mirroring the Light/Large/
    // Super-Heavy split used for tracked Vehicles. No Basing stage — see
    // Light Skimmer.
    stages: [
      { id: 's1', name: 'Assembly',  points: 24, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 12, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 20, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Shade',     points: 8,  phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Layer',     points: 12, phase: 'painting', skippable: true,  threshold: null },
      { id: 's6', name: 'Highlight', points: 24, phase: 'painting', skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'super_heavy_skimmer',
    name: 'Super-Heavy Skimmer',
    builtIn: true,
    // Superheavy flyers/grav-tanks (e.g. Tau Manta) — quadruple a Light
    // Skimmer's stage points (50 → 200). No Basing stage — see Light Skimmer.
    stages: [
      { id: 's1', name: 'Assembly',  points: 48, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 24, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 40, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Shade',     points: 16, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Layer',     points: 24, phase: 'painting', skippable: true,  threshold: null },
      { id: 's6', name: 'Highlight', points: 48, phase: 'painting', skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'monstrous_infantry',
    name: 'Monstrous / Heavy Infantry',
    builtIn: true,
    stages: [
      { id: 's1', name: 'Assembly',  points: 3, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 2, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 4, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Shade',     points: 2, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Layer',     points: 2, phase: 'painting', skippable: true,  threshold: null },
      { id: 's6', name: 'Highlight', points: 3, phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's7', name: 'Basing',    points: 2, phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'swarm',
    name: 'Swarm',
    builtIn: true,
    stages: [
      { id: 's1', name: 'Assembly',  points: 2, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 2, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 4, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Shade',     points: 6, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Layer',     points: 2, phase: 'painting', skippable: true,  threshold: null },
      { id: 's6', name: 'Highlight', points: 2, phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's7', name: 'Basing',    points: 2, phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'jetbike',
    name: 'Jetbike',
    builtIn: true,
    stages: [
      { id: 's1', name: 'Assembly',  points: 7, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 3, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 6, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Shade',     points: 3, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Layer',     points: 3, phase: 'painting', skippable: true,  threshold: null },
      { id: 's6', name: 'Highlight', points: 5, phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's7', name: 'Basing',    points: 3, phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'monstrous_cavalry',
    name: 'Monstrous Cavalry',
    builtIn: true,
    stages: [
      { id: 's1', name: 'Assembly',  points: 8, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 4, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 7, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Shade',     points: 4, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Layer',     points: 4, phase: 'painting', skippable: true,  threshold: null },
      { id: 's6', name: 'Highlight', points: 7, phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's7', name: 'Basing',    points: 6, phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'chariot',
    name: 'Chariot',
    builtIn: true,
    stages: [
      { id: 's1', name: 'Assembly',     points: 9, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',        points: 5, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',     points: 9, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Shade',        points: 5, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Layer',        points: 4, phase: 'painting', skippable: true,  threshold: null },
      { id: 's6', name: 'Highlight',    points: 7, phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's7', name: 'Crew Detail',  points: 4, phase: 'painting', skippable: true,  threshold: null },
      { id: 's8', name: 'Basing',       points: 7, phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'character_horse',
    name: 'Character on Horseback',
    builtIn: true,
    stages: [
      { id: 's1', name: 'Assembly',     points: 4, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',        points: 3, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',     points: 8, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Shade',        points: 3, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Layer',        points: 4, phase: 'painting', skippable: true,  threshold: null },
      { id: 's6', name: 'Highlight',    points: 5, phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's7', name: 'Horse Detail', points: 4, phase: 'painting', skippable: true,  threshold: null },
      { id: 's8', name: 'Face Detail',  points: 3, phase: 'painting', skippable: true,  threshold: null },
      { id: 's9', name: 'Basing',       points: 1, phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'walker',
    name: 'Walker / Dreadnought',
    builtIn: true,
    stages: [
      { id: 's1', name: 'Assembly',     points: 11, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',        points: 4,  phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',     points: 11, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Shade',        points: 4,  phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Layer',        points: 4,  phase: 'painting', skippable: true,  threshold: null },
      { id: 's6', name: 'Highlight',    points: 8,  phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's7', name: 'Panel Detail', points: 4,  phase: 'painting', skippable: true,  threshold: null },
      { id: 's8', name: 'Basing',       points: 4,  phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'character_monster',
    name: 'Character on Ridden Monster',
    builtIn: true,
    stages: [
      { id: 's1',  name: 'Assembly',         points: 22, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2',  name: 'Prime',            points: 11, phase: 'painting', skippable: false, threshold: null },
      { id: 's3',  name: 'Monster Basecoat', points: 19, phase: 'painting', skippable: false, threshold: null },
      { id: 's4',  name: 'Monster Shade',    points: 11, phase: 'painting', skippable: false, threshold: null },
      { id: 's5',  name: 'Rider Basecoat',   points: 11, phase: 'painting', skippable: false, threshold: null },
      { id: 's6',  name: 'Rider Shade',      points: 7,  phase: 'painting', skippable: false, threshold: null },
      { id: 's7',  name: 'Layer',            points: 11, phase: 'painting', skippable: true,  threshold: null },
      { id: 's8',  name: 'Highlight',        points: 19, phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's9',  name: 'Face Detail',      points: 7,  phase: 'painting', skippable: true,  threshold: null },
      { id: 's10', name: 'Basing',           points: 7,  phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
  // Terrain splits several ways rather than sitting under one entry: a
  // barricade and a Fortress of Redemption are the same seven stages but
  // nowhere near the same evening. Scatter/Ruin/Fortification keep the
  // original proportions and just scale; Natural leans on Drybrush, which is
  // where nearly all the work on a hill or a wood actually goes.
  //   Barricade  - wall sections like the 11th edition starter box walls:
  //                scatter doubled.
  //   Machinery  - freestanding tech pieces (pylons, generators, capacitor
  //                stacks): barricade-sized, but the points shift from
  //                Drybrush to Details for the cabling, dials and glow.
  //   Small Ruin - a single ruined wall corner/facade: half a large ruin.
  //   Large Ruin - multi-storey ruins and buildings. Keeps the 'terrain' id
  //                and points of the old Building / Ruin type, so existing
  //                entries become Large Ruins unchanged.
  {
    id: 'terrain_scatter',
    name: 'Scatter / Objective',
    builtIn: true,
    stages: [
      { id: 's1', name: 'Assembly',  points: 2, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 1, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 2, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Drybrush',  points: 2, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Wash',      points: 1, phase: 'painting', skippable: false, threshold: null },
      { id: 's6', name: 'Details',   points: 1, phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's7', name: 'Basing',    points: 1, phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'terrain_barrier',
    name: 'Barricade / Wall',
    builtIn: true,
    stages: [
      { id: 's1', name: 'Assembly',  points: 4, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 2, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 4, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Drybrush',  points: 4, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Wash',      points: 2, phase: 'painting', skippable: false, threshold: null },
      { id: 's6', name: 'Details',   points: 2, phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's7', name: 'Basing',    points: 2, phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'terrain_machinery',
    name: 'Machinery / Industrial',
    builtIn: true,
    stages: [
      { id: 's1', name: 'Assembly',  points: 4, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 2, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 4, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Drybrush',  points: 3, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Wash',      points: 2, phase: 'painting', skippable: false, threshold: null },
      { id: 's6', name: 'Details',   points: 5, phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's7', name: 'Basing',    points: 2, phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'terrain_natural',
    name: 'Natural (Woods, Hills)',
    builtIn: true,
    stages: [
      { id: 's1', name: 'Assembly',  points: 4, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 3, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 5, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Drybrush',  points: 9, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Wash',      points: 4, phase: 'painting', skippable: false, threshold: null },
      { id: 's6', name: 'Details',   points: 3, phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's7', name: 'Basing',    points: 2, phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'terrain_ruin_small',
    name: 'Small Ruin',
    builtIn: true,
    stages: [
      { id: 's1', name: 'Assembly',  points: 6, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 3, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 4, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Drybrush',  points: 6, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Wash',      points: 3, phase: 'painting', skippable: false, threshold: null },
      { id: 's6', name: 'Details',   points: 3, phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's7', name: 'Basing',    points: 1, phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'terrain',
    name: 'Large Ruin / Building',
    builtIn: true,
    stages: [
      { id: 's1', name: 'Assembly',  points: 11, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 6,  phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 8,  phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Drybrush',  points: 11, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Wash',      points: 6,  phase: 'painting', skippable: false, threshold: null },
      { id: 's6', name: 'Details',   points: 6,  phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's7', name: 'Basing',    points: 2,  phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
  {
    id: 'terrain_fortification',
    name: 'Fortification',
    builtIn: true,
    stages: [
      { id: 's1', name: 'Assembly',  points: 27, phase: 'assembly', skippable: false, threshold: 'table_ready' },
      { id: 's2', name: 'Prime',     points: 13, phase: 'painting', skippable: false, threshold: null },
      { id: 's3', name: 'Basecoat',  points: 20, phase: 'painting', skippable: false, threshold: null },
      { id: 's4', name: 'Drybrush',  points: 27, phase: 'painting', skippable: false, threshold: null },
      { id: 's5', name: 'Wash',      points: 13, phase: 'painting', skippable: false, threshold: null },
      { id: 's6', name: 'Details',   points: 13, phase: 'painting', skippable: true,  threshold: 'painted' },
      { id: 's7', name: 'Basing',    points: 7,  phase: 'basing',   skippable: true,  threshold: 'finished' },
    ]
  },
];

// --- Hobby point rescale (scale 2) ---
//
// Stage points used to sit far too close together: a rank-and-file infantry
// model scored 10 and a Baneblade only 75, so with modelPoints() multiplying
// by squad size, one box of infantry outscored seven super-heavies. Scale 2
// re-pegs every type against a single infantry model (still 10 points) using
// the infantry-equivalents below, keeping each type's stage-to-stage
// proportions intact. Batch size stays linear on purpose — painting 100
// guardsmen genuinely is twenty times the slog of painting 5.
//
//   swarm 2 · jetbike/cavalry 3 · monstrous cavalry 4 · chariot/walker 5
//   light vehicle/skimmer 5 · monster 10 · large vehicle/skimmer 10
//   character on foot 2.5 (as-default) · on horse 3.5 · on monster 12.5
//   behemoth 20 · super-heavies 20
//
// Points a built-in type's stages carried before the rescale. Models snapshot
// their stage table at creation (see createModel), so without this the old
// scale would live on in every existing entry and quietly mix with the new
// one. Types whose totals didn't move (infantry, jump infantry, monstrous
// infantry, war machine) are absent — there is nothing to migrate.
const LEGACY_TYPE_POINTS = {
  cavalry: { s1: 3, s2: 2, s3: 6, s4: 2, s5: 2, s6: 4, s7: 2 },
  monster: { s1: 4, s2: 2, s3: 4, s4: 3, s5: 2, s6: 4, s7: 3 },
  behemoth: { s1: 6, s2: 3, s3: 6, s4: 4, s5: 3, s6: 6, s7: 4 },
  character: { s1: 2, s2: 1, s3: 3, s4: 2, s5: 3, s6: 4, s7: 3, s8: 4, s9: 4, s10: 2 },
  vehicle: { s1: 6, s2: 3, s3: 5, s4: 2, s5: 3, s6: 6 },
  large_vehicle: { s1: 12, s2: 6, s3: 10, s4: 4, s5: 6, s6: 12 },
  super_heavy_vehicle: { s1: 18, s2: 9, s3: 15, s4: 6, s5: 9, s6: 18 },
  skimmer: { s1: 6, s2: 3, s3: 5, s4: 2, s5: 3, s6: 6 },
  large_skimmer: { s1: 12, s2: 6, s3: 10, s4: 4, s5: 6, s6: 12 },
  super_heavy_skimmer: { s1: 18, s2: 9, s3: 15, s4: 6, s5: 9, s6: 18 },
  swarm: { s1: 1, s2: 1, s3: 2, s4: 3, s5: 1, s6: 1, s7: 1 },
  jetbike: { s1: 4, s2: 2, s3: 4, s4: 2, s5: 2, s6: 3, s7: 2 },
  monstrous_cavalry: { s1: 4, s2: 2, s3: 4, s4: 2, s5: 2, s6: 4, s7: 3 },
  chariot: { s1: 4, s2: 2, s3: 4, s4: 2, s5: 2, s6: 3, s7: 2, s8: 3 },
  character_horse: { s1: 3, s2: 2, s3: 6, s4: 2, s5: 3, s6: 4, s7: 3, s8: 2, s9: 1 },
  walker: { s1: 5, s2: 2, s3: 5, s4: 2, s5: 2, s6: 4, s7: 2, s8: 2 },
  character_monster: { s1: 6, s2: 3, s3: 5, s4: 3, s5: 3, s6: 2, s7: 3, s8: 5, s9: 2, s10: 2 },
  terrain: { s1: 4, s2: 2, s3: 3, s4: 4, s5: 2, s6: 2, s7: 1 },
};

export const HOBBY_POINT_SCALE = 2;

// Re-point one snapshotted stage table onto the current scale. A stage is only
// rewritten when it still carries exactly the old built-in value — anything
// else is a number the user typed by hand on that model, and deliberate
// tuning outranks a bulk rescale. Returns true if anything changed.
function repointStages(stages, typeId) {
  const legacy = LEGACY_TYPE_POINTS[typeId];
  const current = BUILTIN_MODEL_TYPES.find(t => t.id === typeId);
  if (!legacy || !current || !Array.isArray(stages)) return false;
  let changed = false;
  stages.forEach(s => {
    const was = legacy[s.id];
    const now = current.stages.find(c => c.id === s.id)?.points;
    if (was === undefined || now === undefined) return;
    if (s.points !== was || s.points === now) return;
    s.points = now;
    changed = true;
  });
  return changed;
}

// One-time lift of existing data onto the current point scale. Progress is
// stored as per-stage model counts and sessions as {modelId, stageId, qty},
// so nothing here touches history — totals and velocity simply recompute
// against the new stage values. Returns true when it ran, so the caller knows
// the result still needs persisting.
function migrateHobbyPointScale() {
  if (appData.config.hobbyPointScale >= HOBBY_POINT_SCALE) return false;
  Object.values(appData.models).forEach(m => {
    if (m.modelTypeId) repointStages(m.stages, m.modelTypeId);
  });
  const overrides = appData.config.modelTypeOverrides || {};
  Object.entries(overrides).forEach(([typeId, stages]) => repointStages(stages, typeId));
  appData.config.hobbyPointScale = HOBBY_POINT_SCALE;
  return true;
}

// Get all model types (built-in + custom), applying any user overrides to built-in stages
export function getAllModelTypes() {
  const overrides = appData.config.modelTypeOverrides || {};
  const custom = appData.config.modelTypes || [];
  const builtIn = BUILTIN_MODEL_TYPES.map(t =>
    overrides[t.id] ? { ...t, stages: overrides[t.id] } : t
  );
  return [...builtIn, ...custom];
}

export function getModelType(id) {
  return getAllModelTypes().find(t => t.id === id) || null;
}

// Broad visual/organizational groupings of model types, used to color-code
// pictograms so different kinds of models are distinguishable at a glance.
export const TYPE_GROUPS = {
  'Infantry-scale': ['infantry', 'swarm', 'monstrous_infantry', 'jump_infantry'],
  'Mounted':        ['cavalry', 'monstrous_cavalry', 'jetbike', 'chariot'],
  'Large':          ['monster', 'walker', 'behemoth'],
  'Characters':     ['character', 'character_horse', 'character_monster'],
  'Vehicles':       ['warmachine', 'vehicle', 'skimmer', 'large_vehicle', 'super_heavy_vehicle', 'large_skimmer', 'super_heavy_skimmer'],
  'Terrain':        ['terrain_scatter', 'terrain_barrier', 'terrain_machinery', 'terrain_natural', 'terrain_ruin_small', 'terrain', 'terrain_fortification'],
};

export const MODEL_GROUP_ORDER = [...Object.keys(TYPE_GROUPS), 'Custom', 'Other'];

export function resolveModelGroup(model) {
  const type = getModelType(model.modelTypeId);
  if (!type) return 'Other';
  for (const [group, ids] of Object.entries(TYPE_GROUPS)) {
    if (ids.includes(type.id)) return group;
  }
  return type.builtIn ? 'Other' : 'Custom';
}

export function saveModelTypeOverride(typeId, stages) {
  if (!appData.config.modelTypeOverrides) appData.config.modelTypeOverrides = {};
  appData.config.modelTypeOverrides[typeId] = stages;
  saveData();
}

export function resetModelTypeOverride(typeId) {
  if (!appData.config.modelTypeOverrides) return;
  delete appData.config.modelTypeOverrides[typeId];
  saveData();
}

export function saveCustomModelType(typeObj) {
  if (!appData.config.modelTypes) appData.config.modelTypes = [];
  const idx = appData.config.modelTypes.findIndex(t => t.id === typeObj.id);
  if (idx >= 0) {
    appData.config.modelTypes[idx] = typeObj;
  } else {
    appData.config.modelTypes.push(typeObj);
  }
  saveData();
}

export function deleteCustomModelType(id) {
  if (!appData.config.modelTypes) return;
  appData.config.modelTypes = appData.config.modelTypes.filter(t => t.id !== id);
  saveData();
}

// Thresholds: what milestone each model can reach
export const THRESHOLDS = {
  table_ready: { id: 'table_ready', label: 'Table Ready', icon: '⚔️', color: '#8b7355' },
  painted:     { id: 'painted',     label: 'Painted',     icon: '🎨', color: '#4a9d6f' },
  finished:    { id: 'finished',    label: 'Finished',    icon: '🏆', color: '#c5a028' },
};

export let appData = {
  // Global model pool: id -> model
  models: {},
  // Collections / game systems: id -> collection
  collections: {},
  // Army lists: id -> list
  lists: {},
  // Painting sessions: id -> session
  sessions: [],
  // Global config
  config: {
    stages: [...DEFAULT_STAGES],
    deadline: null,
    activeTheme: 'theme-default',
    modelTypes: [],
    modelTypeOverrides: {},
    weeklyGoal: 0,
    imageSize: 'small',
    pieChartMode: 'count',
    burndownWindowDays: 30, // pile burndown pace window: 30 or 90 days
    monthlyBudgetGBP: 0,
    budgetPeriod: 'monthly', // 'monthly' | 'annual' — display/input preference; monthlyBudgetGBP stays the source of truth
    hobbyPointScale: HOBBY_POINT_SCALE, // stage-point scale this data is on; older values are lifted by migrateHobbyPointScale()
    tipsDismissed: [], // tip ids the user asked never to see again
    tipsSnoozed: {}    // tip id -> ISO date string; hidden until that date passes
  },
  folders: {}, // id -> { id, name, collapsed }
  // Boxes bought as one purchase (e.g. a launch box like Armageddon).
  // id -> { id, name, price, purchaseDate }. Member models carry boxId, and
  // their worth is the box price spread across them by hobby points.
  boxes: {},
  // id -> { id, name, startDate, endDate, entries: [{id, modelId, note}] }
  // startDate/endDate are optional — unset, a sprint is just a manually-ordered
  // priority list (the old "Queue"); set, it gets a capacity check against pace.
  sprints: {},
  // id -> { id, name, gameSystemId, worth, reason, plannedMonth, collectionId, itemType, status, promotedModelId, purchaseDate }
  // itemType: 'model' (joins the pile on promotion) | 'gift' | 'codex' | 'sundry' (ledger-only, never joins the pile)
  purchaseQueue: {},
  // Pure, unplanned wishlisting — things you fancy with no month, no budget
  // commitment. id -> { id, name, gameSystemId, worth, forWhom, collectionId, itemType, note, dateAdded }
  // "Move to Requisitions" copies an entry into purchaseQueue when you're ready to plan it.
  wishlist: {},
  // Army projections — evaluate a whole army list before buying any of it.
  // id -> { id, name, gameSystemId, units, ratings: {personal, thematic, power}, notes, dateCreated }
  // units: [{ id, name, quantity, modelTypeId, owned, worth }]. Purely for
  // deciding whether to buy — never creates models or touches the pile.
  projections: {},
  // The active "clear the oldest thing" bounty, or null: { id, modelId, reward, dateSet }
  bounty: null,
  // Completed bounties, newest first: [{ id, modelName, ageDays, dateCompleted, reward, tier }]
  hallOfFame: [],
  // Earned achievement badges: badgeId -> ISO date first earned
  badges: {}
};

// Session dates are plain calendar dates (YYYY-MM-DD) in the user's local
// day, stored as-is. They used to be round-tripped through UTC on save/load,
// which shifted every date back a day per load west of UTC (and in UTC+13).
function localDateStr(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function loadData() {
  try {
    const raw = localStorage.getItem('hobbymanager_v2');
    if (raw) {
      const parsed = JSON.parse(raw);
      // Merge to ensure new fields exist
      appData = {
        models: parsed.models || {},
        collections: parsed.collections || {},
        lists: parsed.lists || {},
        sessions: parsed.sessions || [],
        folders: parsed.folders || {},
        boxes: parsed.boxes || {},
        // Sprints were called Queues before — fall back to that key so existing
        // data carries over untouched (they migrate in as dateless sprints).
        sprints: parsed.sprints || parsed.queues || {},
        purchaseQueue: parsed.purchaseQueue || {},
        wishlist: parsed.wishlist || {},
        projections: parsed.projections || {},
        bounty: parsed.bounty || null,
        hallOfFame: parsed.hallOfFame || [],
        badges: parsed.badges || {},
        config: {
          stages: parsed.config?.stages || [...DEFAULT_STAGES],
          deadline: parsed.config?.deadline || null,
          activeTheme: parsed.config?.activeTheme || 'theme-default',
          modelTypes: parsed.config?.modelTypes || [],
          modelTypeOverrides: parsed.config?.modelTypeOverrides || {},
          weeklyGoal: parsed.config?.weeklyGoal || 0,
          imageSize: parsed.config?.imageSize || 'small',
          pieChartMode: parsed.config?.pieChartMode || 'count',
          burndownWindowDays: parsed.config?.burndownWindowDays || 30,
          monthlyBudgetGBP: parsed.config?.monthlyBudgetGBP || 0,
          budgetPeriod: parsed.config?.budgetPeriod || 'monthly',
          hobbyPointScale: parsed.config?.hobbyPointScale || 1,
          tipsDismissed: parsed.config?.tipsDismissed || [],
          tipsSnoozed: parsed.config?.tipsSnoozed || {}
        }
      };
      if (migrateHobbyPointScale()) saveData();
    }
  } catch (e) {
    console.error('Failed to load data:', e);
  }
}

export function saveData() {
  try {
    localStorage.setItem('hobbymanager_v2', JSON.stringify(appData));
    driveSync.callback?.(appData);
  } catch (e) {
    console.error('Failed to save data:', e);
    alert('Could not save data — storage may be full.');
  }
  dataChangeHook.callback?.();
}

// Replace all in-memory data with a parsed snapshot (e.g. loaded from Drive).
// Normalises missing fields the same way as loadData(), then persists to localStorage.
export function replaceData(parsed) {
  if (!parsed?.models || !parsed?.collections) throw new Error('Invalid data structure');
  appData = {
    models: parsed.models || {},
    collections: parsed.collections || {},
    lists: parsed.lists || {},
    sessions: parsed.sessions || [],
    folders: parsed.folders || {},
    boxes: parsed.boxes || {},
    sprints: parsed.sprints || parsed.queues || {},
    purchaseQueue: parsed.purchaseQueue || {},
    wishlist: parsed.wishlist || {},
    projections: parsed.projections || {},
    bounty: parsed.bounty || null,
    hallOfFame: parsed.hallOfFame || [],
    badges: parsed.badges || {},
    config: {
      stages: parsed.config?.stages || [...DEFAULT_STAGES],
      deadline: parsed.config?.deadline || null,
      activeTheme: parsed.config?.activeTheme || 'theme-default',
      modelTypes: parsed.config?.modelTypes || [],
      modelTypeOverrides: parsed.config?.modelTypeOverrides || {},
      weeklyGoal: parsed.config?.weeklyGoal || 0,
      imageSize: parsed.config?.imageSize || 'small',
      pieChartMode: parsed.config?.pieChartMode || 'count',
      burndownWindowDays: parsed.config?.burndownWindowDays || 30,
      monthlyBudgetGBP: parsed.config?.monthlyBudgetGBP || 0,
      budgetPeriod: parsed.config?.budgetPeriod || 'monthly',
      hobbyPointScale: parsed.config?.hobbyPointScale || 1
    }
  };
  migrateHobbyPointScale();
  saveData();
}

export function uid() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

// Set by index.html to trigger a debounced Drive upload after every save.
export const driveSync = { callback: null };

// Set by index.html to run gamification checks (badges/bounty) after every save.
export const dataChangeHook = { callback: null };

// --- Model helpers ---

export function getModel(id) { return appData.models[id]; }

export function getAllModels() { return Object.values(appData.models); }

export function createModel({ name, quantity = 1, notes = '', gameSystemId = null, stages = null, skippedStages = [], folderId = null, image = null, modelTypeId = null, crewQuantity = null, worth = null, sentimentLove = null, purchaseDate = null, resaleValue = null, boxId = null, epicHero = false }) {
  const id = uid();
  const modelStages = stages || appData.config.stages.map(s => ({ ...s }));
  appData.models[id] = {
    id, name, quantity, notes, gameSystemId, folderId, image,
    stages: modelStages,
    skippedStages,
    modelTypeId,
    crewQuantity,
    worth,
    sentimentLove,
    purchaseDate,
    resaleValue,
    epicHero: !!epicHero,
    boxId: null,
    mothballed: false,
    mothballedDate: null,
    dateAdded: localDateStr(),
    progress: {},
    sessions: []
  };
  if (boxId && appData.boxes?.[boxId]) assignModelsToBox(boxId, [id]);
  else saveData();
  return id;
}

// The denominator a stage's progress is tracked against: a model's own
// quantity normally, or its crewQuantity for stages tagged group:'crew'
// (used by multi-part entries like War Machines, where crew count varies
// independently of the 1 machine the entry otherwise represents).
export function stageCap(stage, model) {
  if (stage && stage.group === 'crew') return model.crewQuantity || 0;
  return model.quantity;
}

// Fields that change a model's hobby-point total, and so its share of a box.
const BOX_WEIGHT_FIELDS = ['quantity', 'stages', 'skippedStages', 'crewQuantity'];

export function updateModel(id, fields) {
  const model = appData.models[id];
  if (!model) return;
  const oldBoxId = model.boxId || null;
  Object.assign(model, fields);
  const newBoxId = model.boxId || null;
  if (oldBoxId !== newBoxId) {
    if (newBoxId && appData.boxes?.[newBoxId]?.purchaseDate) model.purchaseDate = appData.boxes[newBoxId].purchaseDate;
    respreadBox(oldBoxId);
    respreadBox(newBoxId);
  } else if (newBoxId && BOX_WEIGHT_FIELDS.some(f => f in fields)) {
    respreadBox(newBoxId);
  }
  saveData();
}

export function deleteModel(id) {
  const boxId = appData.models[id]?.boxId;
  Object.values(appData.lists).forEach(list => {
    list.modelIds = list.modelIds.filter(mid => mid !== id);
    if (list.modelSplits) delete list.modelSplits[id];
  });
  delete appData.models[id];
  respreadBox(boxId);
  saveData();
}

// --- Boxes ---
// A box is one purchase holding several models (a launch box, a battleforce,
// a starter set). You rarely know what each kit inside "cost", so the box
// price is spread across its models in proportion to their hobby points —
// a Behemoth soaks up more of the price than a lone character. The result is
// written to each model's worth, so every £ figure elsewhere just works.

export function getAllBoxes() {
  return Object.values(appData.boxes || {}).sort((a, b) => (a.name || '').localeCompare(b.name || ''));
}

export function boxModels(boxId) {
  return Object.values(appData.models).filter(m => m.boxId === boxId);
}

// Split `price` across `models` by hobby points (by quantity if none have
// points), rounded to pennies with the remainder on the biggest share so
// the parts always add back up to the box price exactly.
// Returns Map(modelId -> £ share).
export function boxShares(price, models) {
  const shares = new Map();
  if (!models.length) return shares;
  let weights = models.map(m => modelPoints(m).total);
  if (!weights.some(w => w > 0)) weights = models.map(m => m.quantity || 1);
  const totalWeight = weights.reduce((a, b) => a + b, 0) || 1;
  const pennies = Math.round((price || 0) * 100);
  let allocated = 0, biggest = 0;
  models.forEach((m, i) => {
    const p = Math.floor(pennies * weights[i] / totalWeight);
    shares.set(m.id, p);
    allocated += p;
    // Ties break on id so the result doesn't depend on list order
    if (weights[i] > weights[biggest] || (weights[i] === weights[biggest] && m.id < models[biggest].id)) biggest = i;
  });
  const bigId = models[biggest].id;
  shares.set(bigId, shares.get(bigId) + (pennies - allocated));
  for (const [id, p] of shares) shares.set(id, p / 100);
  return shares;
}

export function respreadBox(boxId) {
  const box = boxId && appData.boxes?.[boxId];
  if (!box) return;
  const models = boxModels(boxId);
  boxShares(box.price, models).forEach((worth, id) => { appData.models[id].worth = worth; });
}

export function createBox({ name, price = 0, purchaseDate = null, modelIds = [] }) {
  const id = uid();
  if (!appData.boxes) appData.boxes = {};
  appData.boxes[id] = { id, name, price, purchaseDate };
  assignModelsToBox(id, modelIds);
  return id;
}

export function updateBox(id, fields) {
  const box = appData.boxes[id];
  if (!box) return;
  Object.assign(box, fields);
  if ('purchaseDate' in fields && box.purchaseDate) {
    boxModels(id).forEach(m => { m.purchaseDate = box.purchaseDate; });
  }
  respreadBox(id);
  saveData();
}

// Moves models into a box (out of whichever box they were in before), stamps
// them with the box's purchase date, and re-spreads every box touched.
export function assignModelsToBox(boxId, modelIds) {
  const box = appData.boxes[boxId];
  if (!box) return;
  const touched = new Set([boxId]);
  modelIds.forEach(id => {
    const m = appData.models[id];
    if (!m) return;
    if (m.boxId && m.boxId !== boxId) touched.add(m.boxId);
    m.boxId = boxId;
    if (box.purchaseDate) m.purchaseDate = box.purchaseDate;
  });
  touched.forEach(respreadBox);
  saveData();
}

// Deleting a box only unlinks it: models keep the worth they were last given.
export function deleteBox(id) {
  boxModels(id).forEach(m => { m.boxId = null; });
  delete appData.boxes[id];
  saveData();
}

// When a model came into the collection: its purchase date if one was
// recorded, otherwise the day it was added to the app.
export function modelAcquisitionDate(model) {
  if (model.purchaseDate) return new Date(model.purchaseDate + 'T00:00:00');
  return getModelDateAdded(model);
}

// --- Mothballing ---
// A mothballed model is one you have no intention of working on — for now, or
// maybe ever. It stays in the collection (and in any army list or sprint it
// already belonged to) but goes inert: no progress can be logged against it,
// and it drops out of every hobby stat — the pile, the Grey Brigade,
// rectitude, completion percentages. Nothing is destroyed while it sleeps,
// so unmothballing brings it back with its progress exactly as it was.

export function isMothballed(model) {
  return !!model?.mothballed;
}

export function getActiveModels() {
  return getAllModels().filter(m => !m.mothballed);
}

export function getMothballedModels() {
  return getAllModels().filter(m => m.mothballed);
}

export function setModelMothballed(id, mothballed) {
  const model = appData.models[id];
  if (!model) return;
  model.mothballed = !!mothballed;
  model.mothballedDate = mothballed ? localDateStr() : null;
  saveData();
}

export function logProgress(modelId, stageId, done, date) {
  const model = appData.models[modelId];
  if (!model) return;
  // Mothballed models are deactivated — guarded here so no caller can put
  // work against something the user has explicitly shelved.
  if (model.mothballed) return;
  const stage = (model.stages || appData.config.stages).find(s => s.id === stageId);
  const cap = stageCap(stage, model);
  if (!model.progress[stageId]) model.progress[stageId] = { done: 0, lastDate: null };
  model.progress[stageId].done = Math.max(0, Math.min(done, cap));
  model.progress[stageId].lastDate = date;
  saveData();
}

// --- Stats helpers ---

export function modelThreshold(model) {
  // Returns highest threshold reached: 'finished' | 'painted' | 'table_ready' | null | 'not_started'
  const stages = model.stages || appData.config.stages;
  const skipped = model.skippedStages || [];
  const activeStages = stages.filter(s => !skipped.includes(s.id));
  const hasAnyProgress = activeStages.some(s => (model.progress[s.id]?.done || 0) > 0);

  const hasThresholds = stages.some(s => s.threshold);
  if (!hasThresholds) {
    const allDone = activeStages.length > 0 &&
      activeStages.every(s => (model.progress[s.id]?.done || 0) >= stageCap(s, model));
    if (allDone) return 'finished';
    return hasAnyProgress ? null : 'not_started';
  }

  // Standard logic: check highest threshold first
  for (const thresh of ['finished', 'painted', 'table_ready']) {
    const threshStageIdx = stages.findIndex(s => s.threshold === thresh);
    if (threshStageIdx === -1) continue;
    const allDone = stages.slice(0, threshStageIdx + 1).every(s => {
      if (skipped.includes(s.id)) return true;
      return (model.progress[s.id]?.done || 0) >= stageCap(s, model);
    });
    if (allDone) return thresh;
  }
  return hasAnyProgress ? null : 'not_started';
}

export function unstartedCount(model) {
  // Mothballed models contribute nothing to the pile — zeroing it here is what
  // keeps them out of pileCount/pileWorth (and so out of rectitude) everywhere.
  if (model.mothballed) return 0;
  const stages = model.stages || appData.config.stages;
  const skipped = model.skippedStages || [];
  const activeStages = stages.filter(s => !skipped.includes(s.id));
  if (stages.some(s => s.group === 'crew')) {
    // Multi-part entries (e.g. War Machine + crew) are always exactly 1 unit —
    // "on the sprue" just means nothing on either the hull or crew side has begun.
    const hasAnyProgress = activeStages.some(s => (model.progress[s.id]?.done || 0) > 0);
    return hasAnyProgress ? 0 : model.quantity;
  }
  const maxDone = activeStages.reduce((max, s) => Math.max(max, model.progress[s.id]?.done || 0), 0);
  return Math.max(0, model.quantity - maxDone);
}

// A model's dateAdded, or (for models predating that field) derived from its
// uid's Date.now().toString(36) prefix — used for pile "shame" aging and for
// picking/scoring the oldest thing in the pile.
export function getModelDateAdded(model) {
  if (model.dateAdded) return new Date(model.dateAdded);
  const id = model.id || '';
  for (const len of [8, 9]) {
    if (id.length < len + 5) continue;
    const ts = parseInt(id.slice(0, len), 36);
    const year = new Date(ts).getFullYear();
    if (year >= 2020 && year <= 2100) return new Date(ts);
  }
  return null;
}

export function resolveGameSystemId(model) {
  if (model.gameSystemId) return model.gameSystemId;
  // For manually created models, infer from whichever list they belong to
  for (const list of Object.values(appData.lists)) {
    if ((list.modelIds || []).includes(model.id)) {
      const col = appData.collections?.[list.collectionId];
      if (col?.gameSystemId) return col.gameSystemId;
    }
  }
  return null;
}

// How many of a model's quantity are assembled/primed but not yet painted —
// the "Grey Brigade". This heuristic assumes a single ordered stage track;
// multi-part entries (hull + crew) don't map onto it, so skip them rather
// than report bogus counts.
export function greyBrigadeCount(model) {
  // Same as unstartedCount: a shelved model isn't languishing, it's parked.
  if (model.mothballed) return 0;
  const stages = model.stages || appData.config.stages;
  const skipped = model.skippedStages || [];

  if (stages.some(s => s.group === 'crew')) return 0;

  const assemblyStage = stages.find(s => s.threshold === 'table_ready');
  if (!assemblyStage) return 0;

  const assembled = Math.min(model.progress[assemblyStage.id]?.done || 0, model.quantity);
  if (assembled === 0) return 0;

  // Stages after Prime (assemblyIdx + 2 onward) up to and including the painted threshold
  const assemblyIdx = stages.indexOf(assemblyStage);
  const paintedStage = stages.find(s => s.threshold === 'painted');
  const paintedIdx = paintedStage ? stages.indexOf(paintedStage) : stages.length - 1;

  const actualPaintingStages = stages
    .slice(assemblyIdx + 2, paintedIdx + 1)
    .filter(s => !skipped.includes(s.id));

  const maxPainted = actualPaintingStages.reduce((max, s) =>
    Math.max(max, model.progress[s.id]?.done || 0), 0);

  return Math.max(0, assembled - maxPainted);
}

// Splits a unit's quantity across threshold tiers instead of bucketing the
// whole unit by whether EVERY model in it has crossed a given tier — e.g. a
// unit of 20 with 18 finished and 2 untouched reports {finished:18, ..., notStarted:2}
// rather than treating the whole 20 as a single not-yet-finished blob.
function thresholdBreakdown(stages, skipped, qty, doneAt) {
  const activeStages = stages.filter(s => !skipped.includes(s.id));
  const reachedThrough = idx => {
    let min = qty;
    for (let i = 0; i <= idx; i++) {
      if (skipped.includes(stages[i].id)) continue;
      min = Math.min(min, doneAt(stages[i]));
    }
    return min;
  };
  const maxStarted = activeStages.reduce((max, s) => Math.max(max, doneAt(s)), 0);

  const hasThresholds = stages.some(s => s.threshold);
  if (!hasThresholds) {
    const finished = activeStages.length ? reachedThrough(stages.length - 1) : 0;
    const inProgress = Math.max(0, maxStarted - finished);
    const notStarted = Math.max(0, qty - finished - inProgress);
    return { finished, painted: 0, tableReady: 0, inProgress, notStarted };
  }

  const counts = { finished: 0, painted: 0, tableReady: 0 };
  let prevReached = 0;
  ['finished', 'painted', 'table_ready'].forEach(thresh => {
    const idx = stages.findIndex(s => s.threshold === thresh);
    if (idx === -1) return;
    const reached = reachedThrough(idx);
    counts[thresh === 'table_ready' ? 'tableReady' : thresh] = Math.max(0, reached - prevReached);
    prevReached = reached;
  });

  const inProgress = Math.max(0, maxStarted - prevReached);
  const notStarted = Math.max(0, qty - prevReached - inProgress);
  return { ...counts, inProgress, notStarted };
}

// Per-tier counts for a whole model entry (finished/painted/tableReady/inProgress/notStarted sum to model.quantity).
export function modelThresholdBreakdown(model) {
  const stages = model.stages || appData.config.stages;
  const skipped = model.skippedStages || [];
  if (stages.some(s => s.group === 'crew')) {
    // Mixed-denominator entries (hull qty vs crew qty) aren't a batch that can be
    // bucketed fractionally — they're always 1 unit, gated all-or-nothing by modelThreshold.
    const thresh = modelThreshold(model);
    const counts = { finished: 0, painted: 0, tableReady: 0, inProgress: 0, notStarted: 0 };
    if (thresh === 'finished') counts.finished = model.quantity;
    else if (thresh === 'painted') counts.painted = model.quantity;
    else if (thresh === 'table_ready') counts.tableReady = model.quantity;
    else if (thresh === null) counts.inProgress = model.quantity;
    else counts.notStarted = model.quantity;
    return counts;
  }
  return thresholdBreakdown(stages, skipped, model.quantity, s => Math.min(model.progress[s.id]?.done || 0, model.quantity));
}

// How many of a model's quantity have crossed the 'finished' threshold — the
// far end of the track that unstartedCount/greyBrigadeCount bracket from below.
// Mothballed models score zero for the same reason they do there: a shelved
// model isn't on parade.
export function finishedCount(model) {
  if (model.mothballed) return 0;
  return modelThresholdBreakdown(model).finished;
}

// Per-tier counts for a virtual slice of a model (most-finished-first ordering), mirroring splitModelThreshold.
function splitThresholdBreakdown(model, splitSize, offset) {
  const stages = model.stages || appData.config.stages;
  const skipped = model.skippedStages || [];
  const doneAt = s => {
    const rawDone = model.progress[s.id]?.done || 0;
    return Math.max(0, Math.min(rawDone - offset, splitSize));
  };
  return thresholdBreakdown(stages, skipped, splitSize, doneAt);
}

export function modelPoints(model) {
  const stages = model.stages || appData.config.stages;
  const skipped = model.skippedStages || [];
  let total = 0, done = 0;
  stages.forEach(s => {
    if (skipped.includes(s.id)) return;
    const cap = stageCap(s, model);
    const pts = (s.points || 1) * cap;
    const prog = model.progress[s.id] || { done: 0 };
    total += pts;
    done += Math.min(prog.done, cap) * (s.points || 1);
  });
  return { total, done, pct: total ? Math.round(done / total * 100) : 0 };
}

// Hobby points for a single copy of this model's type — unlike modelPoints(),
// this ignores model.quantity (a squad's batch size), so a 20-strong infantry
// entry and a lone infantry model score the same "how big is one of these".
// Crew stages still scale by crewQuantity, since the crew is intrinsic to one
// war machine, not a batch of separate models.
export function singleModelPoints(model) {
  const stages = model.stages || appData.config.stages;
  const skipped = model.skippedStages || [];
  let total = 0;
  stages.forEach(s => {
    if (skipped.includes(s.id)) return;
    const cap = s.group === 'crew' ? (model.crewQuantity || 0) : 1;
    total += (s.points || 1) * cap;
  });
  return total;
}

export function listStats(list) {
  const modelSplits = list.modelSplits || {};
  let totalPts = 0, donePts = 0;
  let tableReady = 0, painted = 0, finished = 0, total = 0;

  (list.modelIds || []).forEach(id => {
    // A mothballed model stays in the list but leaves its totals — otherwise
    // shelving one would leave the list permanently short of 100%.
    const m = appData.models[id];
    if (!m || m.mothballed) return;
    const splits = modelSplits[id];
    if (splits && splits.length > 0) {
      let offset = 0;
      splits.forEach(split => {
        if (split.inList) {
          const pts = splitModelPoints(m, split.size, offset);
          const b = splitThresholdBreakdown(m, split.size, offset);
          totalPts += pts.total;
          donePts += pts.done;
          total += split.size;
          tableReady += b.finished + b.painted + b.tableReady;
          painted += b.finished + b.painted;
          finished += b.finished;
        }
        offset += split.size;
      });
    } else {
      const pts = modelPoints(m);
      const b = modelThresholdBreakdown(m);
      totalPts += pts.total;
      donePts += pts.done;
      total += m.quantity;
      tableReady += b.finished + b.painted + b.tableReady;
      painted += b.finished + b.painted;
      finished += b.finished;
    }
  });

  return {
    total, tableReady, painted, finished,
    totalPts, donePts,
    pct: totalPts ? Math.round(donePts / totalPts * 100) : 0
  };
}

// Collection-wide totals. Mothballed models are excluded: shelving something
// you'll never paint shouldn't go on dragging your completion down forever.
export function globalStats() {
  const models = getActiveModels();
  let totalPts = 0, donePts = 0;
  let tableReady = 0, painted = 0, finished = 0, total = 0;

  models.forEach(m => {
    const pts = modelPoints(m);
    const b = modelThresholdBreakdown(m);
    totalPts += pts.total;
    donePts += pts.done;
    total += m.quantity;
    tableReady += b.finished + b.painted + b.tableReady;
    painted += b.finished + b.painted;
    finished += b.finished;
  });

  return { total, tableReady, painted, finished, totalPts, donePts, pct: totalPts ? Math.round(donePts / totalPts * 100) : 0 };
}

// --- Collection helpers ---

export function createCollection({ name, gameSystemId, deadline = null }) {
  const id = uid();
  appData.collections[id] = { id, name, gameSystemId, deadline, listIds: [] };
  saveData();
  return id;
}

export function deleteCollection(id) {
  const col = appData.collections[id];
  if (col) {
    col.listIds.forEach(lid => delete appData.lists[lid]);
  }
  delete appData.collections[id];
  saveData();
}

// --- List helpers ---

export function createList({ name, collectionId }) {
  const id = uid();
  appData.lists[id] = { id, name, collectionId, modelIds: [], onRoadmap: false, roadmapOrder: 0, sprintIds: [] };
  const col = appData.collections[collectionId];
  if (col) col.listIds.push(id);
  saveData();
  return id;
}

export function deleteList(id) {
  const list = appData.lists[id];
  if (list) {
    const col = appData.collections[list.collectionId];
    if (col) col.listIds = col.listIds.filter(lid => lid !== id);
  }
  delete appData.lists[id];
  saveData();
}

export function addModelToList(listId, modelId) {
  const list = appData.lists[listId];
  if (list && !list.modelIds.includes(modelId)) {
    list.modelIds.push(modelId);
    saveData();
  }
}

export function removeModelFromList(listId, modelId) {
  const list = appData.lists[listId];
  if (list) {
    list.modelIds = list.modelIds.filter(id => id !== modelId);
    if (list.modelSplits) delete list.modelSplits[modelId];
    saveData();
  }
}

export function setModelSplits(listId, modelId, splits) {
  const list = appData.lists[listId];
  if (!list) return;
  if (!list.modelSplits) list.modelSplits = {};
  list.modelSplits[modelId] = splits;
  saveData();
}

export function removeModelSplits(listId, modelId) {
  const list = appData.lists[listId];
  if (!list || !list.modelSplits) return;
  delete list.modelSplits[modelId];
  saveData();
}

// Returns points for a virtual slice of a model (most-finished-first ordering).
// offset = number of models in preceding splits; splitSize = models in this split.
export function splitModelPoints(model, splitSize, offset) {
  const stages = model.stages || appData.config.stages;
  const skipped = model.skippedStages || [];
  let total = 0, done = 0;
  stages.forEach(s => {
    if (skipped.includes(s.id)) return;
    total += (s.points || 1) * splitSize;
    const rawDone = model.progress[s.id]?.done || 0;
    const splitDone = Math.max(0, Math.min(rawDone - offset, splitSize));
    done += splitDone * (s.points || 1);
  });
  return { total, done, pct: total ? Math.round(done / total * 100) : 0 };
}

// How many models within a virtual slice (most-finished-first ordering) have
// already completed every active stage, i.e. need no further work this slice.
// Used to tell "models bundled into this chunk" apart from "models in it that
// still need painting" — a chunk can include already-finished models for free
// (see chooseChunkSize in roadmap.js) so the two counts often differ.
export function splitModelDoneCount(model, splitSize, offset) {
  const stages = model.stages || appData.config.stages;
  const skipped = model.skippedStages || [];
  const activeStages = stages.filter(s => !skipped.includes(s.id));
  if (!activeStages.length) return splitSize;
  return activeStages.reduce((min, s) => {
    const rawDone = model.progress[s.id]?.done || 0;
    const splitDone = Math.max(0, Math.min(rawDone - offset, splitSize));
    return Math.min(min, splitDone);
  }, splitSize);
}

// Returns threshold for a virtual slice of a model (most-finished-first ordering).
export function splitModelThreshold(model, splitSize, offset) {
  const stages = model.stages || appData.config.stages;
  const skipped = model.skippedStages || [];
  const activeStages = stages.filter(s => !skipped.includes(s.id));

  const getSplitDone = s => {
    const rawDone = model.progress[s.id]?.done || 0;
    return Math.max(0, Math.min(rawDone - offset, splitSize));
  };

  const hasAnyProgress = activeStages.some(s => getSplitDone(s) > 0);

  const hasThresholds = stages.some(s => s.threshold);
  if (!hasThresholds) {
    const allDone = activeStages.length > 0 && activeStages.every(s => getSplitDone(s) >= splitSize);
    if (allDone) return 'finished';
    return hasAnyProgress ? null : 'not_started';
  }

  for (const thresh of ['finished', 'painted', 'table_ready']) {
    const threshStageIdx = stages.findIndex(s => s.threshold === thresh);
    if (threshStageIdx === -1) continue;
    const allDone = stages.slice(0, threshStageIdx + 1).every(s => {
      if (skipped.includes(s.id)) return true;
      return getSplitDone(s) >= splitSize;
    });
    if (allDone) return thresh;
  }
  return hasAnyProgress ? null : 'not_started';
}

// --- Roadmap helpers ---
// A List "on the roadmap" is treated as active/current work; everything else
// (including all models not attached to a roadmap list) is backlog/future work.

export function getRoadmapLists() {
  return Object.values(appData.lists)
    .filter(l => l.onRoadmap)
    .sort((a, b) => (a.roadmapOrder || 0) - (b.roadmapOrder || 0));
}

export function addListToRoadmap(listId) {
  const list = appData.lists[listId];
  if (!list || list.onRoadmap) return;
  const maxOrder = getRoadmapLists().reduce((max, l) => Math.max(max, l.roadmapOrder || 0), 0);
  list.onRoadmap = true;
  list.roadmapOrder = maxOrder + 1;
  saveData();
}

export function removeListFromRoadmap(listId) {
  const list = appData.lists[listId];
  if (!list) return;
  list.onRoadmap = false;
  saveData();
}

export function moveRoadmapList(listId, direction) {
  const ordered = getRoadmapLists();
  const idx = ordered.findIndex(l => l.id === listId);
  if (idx === -1) return;
  const newIdx = direction === 'up' ? idx - 1 : idx + 1;
  if (newIdx < 0 || newIdx >= ordered.length) return;
  const a = ordered[idx], b = ordered[newIdx];
  [a.roadmapOrder, b.roadmapOrder] = [b.roadmapOrder, a.roadmapOrder];
  saveData();
}

export function isModelOnRoadmap(modelId) {
  return getRoadmapLists().some(l => (l.modelIds || []).includes(modelId));
}

// A campaign accumulates a queue of sprints over its lifetime (short,
// ~2-week slices of its work) rather than one sprint spanning the whole
// campaign — see addCampaignSprint().
export function addCampaignSprint(listId, sprintId) {
  const list = appData.lists[listId];
  if (!list) return;
  if (!list.sprintIds) list.sprintIds = [];
  if (!list.sprintIds.includes(sprintId)) list.sprintIds.push(sprintId);
  saveData();
}

export function getCampaignSprints(list) {
  return (list.sprintIds || [])
    .map(id => appData.sprints?.[id])
    .filter(Boolean);
}

// --- Session helpers ---

export function logSession({ date, duration, notes, modelEntries, modelIds }) {
  // modelEntries: [{modelId, stageId, qty}]
  // modelIds: models worked on without finishing a stage (time only, no points)
  // Note: progress is applied separately by the caller via logProgress
  const id = uid();
  const session = { id, date, duration, notes, modelEntries };
  if (modelIds?.length) session.modelIds = modelIds;
  appData.sessions.push(session);
  saveData();
  return id;
}

// Every model a session touched — those that finished stages plus those that
// only had time logged against them.
export function sessionModelIds(s) {
  return [...new Set([
    ...(s.modelEntries || []).map(e => e.modelId),
    ...(s.modelIds || []),
  ])];
}

// Models in a session that got time but no stage progress.
export function sessionTimeOnlyModelIds(s) {
  const staged = new Set((s.modelEntries || []).map(e => e.modelId));
  return (s.modelIds || []).filter(id => !staged.has(id));
}

export function deleteSession(id) {
  appData.sessions = appData.sessions.filter(s => s.id !== id);
  saveData();
}

// --- Folder helpers ---

export function createFolder(name) {
  const id = uid();
  appData.folders[id] = { id, name, collapsed: false };
  saveData();
  return id;
}

export function updateFolder(id, fields) {
  if (!appData.folders[id]) return;
  Object.assign(appData.folders[id], fields);
  saveData();
}

export function deleteFolder(id) {
  // Unassign any models in this folder
  Object.values(appData.models).forEach(m => {
    if (m.folderId === id) m.folderId = null;
  });
  delete appData.folders[id];
  saveData();
}

export function getAllFolders() {
  return Object.values(appData.folders).sort((a, b) => a.name.localeCompare(b.name));
}

// --- Gamification: bounty, hall of fame, badges ---
// A "bounty" is a self-defined reward for finishing the oldest thing in the
// pile — the app can't know what motivates you, so it just holds you to
// whatever you typed in and makes the payoff feel like an event.

export function setBounty(modelId, reward) {
  appData.bounty = { id: uid(), modelId, reward, dateSet: localDateStr() };
  saveData();
}

export function clearBounty() {
  appData.bounty = null;
  saveData();
}

export function addHallOfFameEntry(entry) {
  if (!appData.hallOfFame) appData.hallOfFame = [];
  appData.hallOfFame.unshift(entry);
  saveData();
}

export function recordBadgeEarned(badgeId) {
  if (!appData.badges) appData.badges = {};
  if (appData.badges[badgeId]) return;
  appData.badges[badgeId] = localDateStr();
  saveData();
}

// --- Export / Import ---

export function exportJSON() {
  const blob = new Blob([JSON.stringify(appData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `hobbymanager_${localDateStr()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function importJSON(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (!parsed.models || !parsed.collections) throw new Error('Invalid file structure');
        if (!confirm('This will replace all current data. Continue?')) return;
        appData = parsed;
        if (!appData.boxes) appData.boxes = {};
        saveData();
        resolve();
      } catch (err) {
        reject(err);
      }
    };
    reader.readAsText(file);
  });
}

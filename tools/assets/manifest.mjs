// Welche Poly-Haven-Assets das Spiel nutzt. id = Name auf polyhaven.com
// Texturen: size = Kantenlänge der Farbtextur, nsize = Normalmap
// Modelle: ratio = Anteil der Dreiecke nach dem Vereinfachen, tex = Texturgröße,
// set = Sammlung mehrerer Varianten (z. B. vier Farne): jede Variante bleibt ein eigenes Teil
export const MANIFEST = {
  tex: {
    lawn:   { id: 'forrest_ground_01', size: 1024 },
    forest: { id: 'forest_leaves_04', size: 1024 },
    path:   { id: 'forest_ground_04', size: 512 },
    plank:  { id: 'wood_planks', size: 1024 },
    bark:   { id: 'bark_brown_02', size: 1024 },
    sand:   { id: 'playground_sand', size: 512 },
    gravel: { id: 'gravel_floor', size: 512 },
    rock:   { id: 'mossy_rock', size: 512 },
  },
  hdri: {
    sky: { id: 'kloofendal_48d_partly_cloudy_puresky', w: 512, gain: 0.55 },
  },
  models: {
    fern:    { id: 'fern_02', ratio: 0.3, error: 0.01, tex: 512, set: true },
    shrub:   { id: 'shrub_02', ratio: 0.1, error: 0.01, tex: 512, set: true },
    nettle:  { id: 'nettle_plant', ratio: 0.1, error: 0.01, tex: 512, set: true },
    sorrel:  { id: 'shrub_sorrel_01', ratio: 1, tex: 512, set: true },
    rocks:   { id: 'rock_moss_set_02', ratio: 0.05, error: 0.01, tex: 512, set: true },
    stone:   { id: 'stone_01', ratio: 0.01, error: 0.02, tex: 256 },
    branches:{ id: 'dry_branches_medium_01', ratio: 0.3, tex: 256, set: true },
    // Möbel
    bed1:    { id: 'vintage_day_bed', ratio: 1, tex: 512 },
    bed3:    { id: 'GothicBed_01', ratio: 0.3, error: 0.005, tex: 512 },
    nstand2: { id: 'painted_wooden_nightstand', ratio: 1, tex: 512 },
    armchair:{ id: 'ArmChair_01', ratio: 0.6, tex: 512 },
    sofa:    { id: 'Sofa_01', ratio: 1, tex: 512 },
    cabinet: { id: 'painted_wooden_cabinet', ratio: 1, tex: 512 },
    gcab:    { id: 'GothicCabinet_01', ratio: 0.4, error: 0.005, tex: 512 },
    plant:   { id: 'potted_plant_04', ratio: 0.2, error: 0.01, tex: 256 },
    oillamp: { id: 'vintage_oil_lamp', ratio: 0.15, error: 0.01, tex: 256 },
    mirror:  { id: 'ornate_mirror_01', ratio: 0.3, error: 0.005, tex: 512 },
    rtable:  { id: 'round_wooden_table_01', ratio: 0.5, tex: 512 },
    chair:   { id: 'painted_wooden_chair_01', ratio: 1, tex: 512 },
    stool:   { id: 'painted_wooden_stool', ratio: 1, tex: 256 },
    chand:   { id: 'lantern_chandelier_01', ratio: 0.6, tex: 256 },
    stump:   { id: 'tree_stump_01', ratio: 0.03, error: 0.01, tex: 512 },
    log:     { id: 'dead_tree_trunk', ratio: 0.03, tex: 512 },
    gnome:   { id: 'garden_gnome', ratio: 0.2, tex: 512 },
    firepit: { id: 'stone_fire_pit', ratio: 1, tex: 512 },
    chest:   { id: 'treasure_chest', ratio: 0.05, error: 0.008, tex: 512 },
    lantern: { id: 'wooden_lantern_01', ratio: 0.5, tex: 256 },
  },
};

// Bäume: werden mit trees.mjs gebaut (Stamm vereinfacht, Krone aus Blattbüschel-Karten)
// leaves = Muster für den Materialnamen der Blätter, clumps = Zahl der Büschel,
// woodRatio = Anteil der Dreiecke von Stamm und Ästen, variant = nur ein Teil eines Sammel-Modells
export const TREES = {
  tree_a: { id: 'tree_small_02', leaves: 'leaves', clumps: 110, cardScale: 1.3, woodRatio: 0.01, woodError: 0.04 },
};
TREES.tree_b = { id: 'island_tree_01', leaves: 'leaves', clumps: 110, cardScale: 1.3, woodRatio: 0.004, woodError: 0.08 };
TREES.fir = { id: 'fir_tree_01', variant: '_a_LOD0', leaves: 'twig', clumps: 170, shotScale: 0.9, cardScale: 1.4, woodRatio: 0.008, woodError: 0.04 };
TREES.fir2 = { id: 'fir_tree_01', variant: '_b_LOD0', leaves: 'twig', clumps: 150, shotScale: 0.9, cardScale: 1.4, woodRatio: 0.008, woodError: 0.04 };

// Figuren und Tiere von Quaternius (CC0): Ultimate Animated Character Pack (Nov 2019) und Ultimate Animated Animals (Juli 2021).
// Die Pakete sind nicht direkt abrufbar: von quaternius.com laden, entpacken und den Ordner an chars.mjs übergeben.
// Alle Menschen teilen ein Skelett. Ihre Animationen liegen einmal in 'hanim', die Figuren selbst ohne Animation.
// file = glTF-Name im Paket, ratio = Anteil der Dreiecke nach dem Vereinfachen
export const CHARS = {
  player:   { file: 'Cowboy_Male', ratio: 0.8 },
  cowgirl:  { file: 'Cowboy_Female', ratio: 0.42 },
  suitF:    { file: 'Suit_Female', ratio: 0.42 },
  suitM:    { file: 'Suit_Male', ratio: 0.42 },
  casualM:  { file: 'Casual_Male', ratio: 0.42 },
  casualF:  { file: 'Casual_Female', ratio: 0.42 },
  casual2M: { file: 'Casual2_Male', ratio: 0.8 },
  casual2F: { file: 'Casual2_Female', ratio: 0.42 },
  casual3M: { file: 'Casual3_Male', ratio: 0.49 },
  casual3F: { file: 'Casual3_Female', ratio: 0.35 },
  bald:     { file: 'Casual_Bald' },
  doctorF:  { file: 'Doctor_Female_Old', ratio: 0.42 },
  chefM:    { file: 'Chef_Male', ratio: 0.49 },
  chefF:    { file: 'Chef_Female', ratio: 0.35 },
  chefHat:  { file: 'Chef_Hat', ratio: 0.8 },
  oldM:     { file: 'OldClassy_Male', ratio: 0.49 },
  oldF:     { file: 'OldClassy_Female', ratio: 0.42 },
  viking:   { file: 'Viking_Male', ratio: 0.42 },
  goblin:   { file: 'Goblin_Male' },
  wizard:   { file: 'Wizard', ratio: 0.42 },
};
export const HANIM = { file: 'Casual_Male', clips: ['Idle', 'Walk', 'Run', 'Walk_Carry', 'Run_Carry', 'SitDown', 'PickUp', 'Punch', 'SwordSlash', 'Victory', 'Death'] };
export const ANIMALS = {
  alpaca: { file: 'Alpaca' },
  donkey: { file: 'Donkey' },
  pony:   { file: 'Horse' },
  deer:   { file: 'Deer' },
  stag:   { file: 'Stag' },
  wolf:   { file: 'Wolf' },
};
export const ANIMAL_CLIPS = ['Idle', 'Walk', 'Gallop', 'Eating', 'Death'];

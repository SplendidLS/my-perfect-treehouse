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
    stump:   { id: 'tree_stump_01', ratio: 0.03, error: 0.01, tex: 512 },
    log:     { id: 'dead_tree_trunk', ratio: 0.03, tex: 512 },
    gnome:   { id: 'garden_gnome', ratio: 0.2, tex: 512 },
    firepit: { id: 'stone_fire_pit', ratio: 1, tex: 512 },
    chest:   { id: 'treasure_chest', ratio: 0.05, error: 0.008, tex: 512 },
    lantern: { id: 'wooden_lantern_01', ratio: 0.5, tex: 256 },
  },
};

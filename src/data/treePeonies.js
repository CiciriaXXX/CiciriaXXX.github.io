import images from './treePeoniesImages.json';

const p = (text) => ({ type: 'paragraph', text });
const figure = (name, caption, alt) => ({ type: 'figure', ...images[name], caption, alt });
const graph = (name, caption, alt) => ({ ...figure(name, caption, alt), naturalSize: true });
const nodes = (blocks) => ({ type: 'details', title: 'Geometry Nodes', blocks });
const video = (name, caption, alt) => ({
  type: 'video', src: `/a-great-big-tree/peonies/${name}.mp4`,
  poster: `/a-great-big-tree/peonies/${name}-poster.webp`, caption, alt,
});
const panel = (id, title, blocks) => ({
  type: 'technical-panel', id: `tree-peonies-${id}`, title, media: [], blocks,
});

export const treePeonies = {
  id: 'peonies',
  title: 'Peonies',
  hideSubsectionsInContents: true,
  layout: 'compact',
  lang: 'en',
  blocks: [
    panel('appearance', '1. Painting Reference & Final Look', [
      {
        type: 'figure-gallery', layout: 'peonies-reference', media: [
          figure('painting-reference', 'Porcelain painting detail · Peng Rongxin', 'Red and white peonies with blue stems and leaves in the original porcelain painting.'),
          figure('final-render', 'Final render', 'Rendered red, pink, and white peonies with blue stems and leaves.'),
        ],
      },
      p('Stems, leaves, and stamens stay unlit to preserve crisp painted color, while petals add soft diffuse shading with art-directable shadow darkness, tint, and coverage.'),
    ]),
    panel('flower', '2. Flower Geometry Nodes', [
      p('I built the peonies procedurally in Blender Geometry Nodes so bloom shape, density, and animation could be tuned non-destructively. One shared radial generator drives both the three petal layers and the sepals, paired with procedurally modeled stamens.'),
      video('flower-demo', 'Flower Adjustment Demo', 'Adjusting the peony flower through Geometry Nodes parameters in Blender.'),
      nodes([
        graph('graph-petals', 'Petals & sepals · Shared generation logic', 'Geometry Nodes distributing petal and sepal instances around a circle and adjusting their orientation.'),
        graph('graph-single-stamen', 'Modeling a single stamen', 'Geometry Nodes forming the filament and the anther at its tip.'),
        graph('graph-stamens', 'Stamen arrangement', 'The complete Geometry Nodes graph combining and distributing the stamens.'),
      ]),
    ]),
    panel('plant', '3. Whole-Plant Geometry Nodes', [
      p('A higher-level node group nests the flower group onto a procedural stem curve with distributed leaves, letting me generate varied peony bushes from one setup.'),
      video('plant-demo', 'Whole-Plant Generation & Adjustment Demo', 'Adjusting the flower, stem, and leaves of a complete peony plant in Blender.'),
      nodes([
        graph('graph-leaves', 'Leaf distribution', 'Geometry Nodes distributing leaves along the stem curve and controlling their orientation.'),
        graph('graph-stem', 'Stem generation', 'Geometry Nodes generating and shaping the stem from a curve.'),
      ]),
    ]),
  ],
};

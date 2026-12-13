import images from './treeLeavesImages.json';

const p = (text) => ({ type: 'paragraph', text });
const figure = (name, caption, alt) => ({ type: 'figure', ...images[name], caption, alt });
const nodes = (name, caption, alt) => ({
  type: 'details', title: 'ASE Nodes',
  blocks: [{ ...figure(name, caption, alt), naturalSize: true }],
});
const panel = (id, title, blocks) => ({
  type: 'technical-panel', id: `tree-leaves-${id}`, title, media: [], blocks,
});

// Checked against LeafCluster.prefab, FoliageShape.shader and FoliageColor.shader.
export const treeLeaves = {
  id: 'tree-leaves',
  title: 'Leaves',
  lang: 'en',
  layout: 'compact',
  contentHeadingLevel: 6,
  blocks: [
    {
      type: 'technical-intro',
      media: figure('painting-reference', 'Porcelain painting detail · Peng Rongxin', 'The canopy in the porcelain painting, with dense dark leaf shapes and soft green and gray-green areas.'),
      blocks: [p('In the porcelain painting, dark leaf shapes are painted first and then washed with soft blended colors. I split my leaf rendering into the same two layers.')],
    },
    panel('shape', '1. Leaf Shapes', [
      p('**Spherical billboard clusters:** Static leaf cards exposed their flat planes in 3D and broke the painterly illusion. Grouping camera-facing billboards into clusters keeps the canopy full and expressive from any angle.'),
      {
        type: 'video', src: '/a-great-big-tree/leaves/leaf-cluster.mp4',
        poster: '/a-great-big-tree/leaves/leaf-cluster-poster.webp',
        caption: 'Leaf Cluster Demo',
        alt: 'A leaf cluster viewed from different angles, showing its arrangement of camera-facing billboards.',
      },
      p('**Balancing 3D readability and overdraw:** Most painted leaves hang downward, which looked awkward on rotating billboards viewed from below, so I arranged them into rounder clusters. In the original painting, the leaves are translucent dark ink that stays airy once layered with color washes; in real time, stacking that many translucent cards causes heavy overdraw, while solid black alpha-clipped cutouts look heavy and flat. Switching the clipped leaves to a soft two-tone blue-green gradient keeps overdraw low while preserving an airy, painterly canopy.'),
      nodes('graph-leaf-shape', 'Leaf shapes, colors & billboards', 'ASE nodes combining leaf cutouts, two leaf colors, spherical billboarding, and wind displacement.'),
    ]),
    panel('color', '2. Color Layer', [
      { ...figure('color-overlay', null, 'The isolated foliage color layer, with blue-green and yellow-green patches fading softly toward the mesh boundary.'), naturalSize: true, width: 520, height: Math.round(520 * images['color-overlay'].height / images['color-overlay'].width) },
      p('**Multiply color washes on rounded shells:** Wrapping each leaf cluster in a rounded mesh rendered with Multiply blending adds smooth, continuous color washes over the clipped leaves. Two view-space noise layers blend three palette tones and fade toward white near the silhouette (`RimRegion`), so the Multiply tint dissolves invisibly at the edges.'),
      nodes('graph-leaf-color', 'Three-color blending & edge transition', 'ASE nodes blending Color1, Color2, and Color3 with two noise layers and using RimRegion to control the edge color.'),
    ]),
  ],
};

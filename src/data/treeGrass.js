import images from './treeGrassImages.json';

const p = (text) => ({ type: 'paragraph', text });
const figure = (name, caption, alt) => ({ type: 'figure', ...images[name], caption, alt });
const nodes = (name, caption, alt) => ({
  type: 'details', title: 'ASE Nodes',
  blocks: [{ ...figure(name, caption, alt), naturalSize: true }],
});

// Checked against Grass.prefab, GrassUnlit.shader and TerrainColorCapture.
export const treeGrass = {
  id: 'grass',
  title: 'Grass',
  lang: 'en',
  layout: 'compact',
  blocks: [
    figure('painting-reference', 'Porcelain painting detail · Peng Rongxin', 'Grass in the porcelain painting, with yellow-green and blue-green areas, brighter tips, and darker roots and shadows.'),
    p('Grass is painted differently across regions of the original artwork. To unify it in real time, I distilled those variations into three shared traits: regional ground-matched color, brighter blade tips, and grounded scene shadows.'),
    {
      type: 'technical-intro',
      media: figure('grass-prefab', 'Grass Clump Prefab', 'A grass clump prefab built from cards with alpha-clipped textures.'),
      blocks: [p('Grass clumps are painted across the scene as Unity Terrain Details, using alpha clipping for crisp blade silhouettes.')],
    },
    p('**Driving grass color directly from terrain painting:** Instead of maintaining a separate grass color mask, an orthographic camera captures the terrain into a color map from above—placed beyond the grass draw distance so only the ground is captured. Each blade samples the ground color directly beneath it from world-space XZ, so painting the terrain automatically updates regional grass tones and blends roots seamlessly into the soil.'),
    {
      type: 'video', src: '/a-great-big-tree/grass/terrain-painting.mp4',
      poster: '/a-great-big-tree/grass/terrain-painting-poster.webp',
      caption: 'Grass Color Painting Demo',
      alt: 'Painting terrain textures in Unity updates regional grass colors through the terrain color map.',
    },
    p('The color map updates on demand while painting in the editor and is reused statically at runtime with zero capture overhead.'),
    nodes('graph-terrain-color', 'World position to terrain color UVs', 'ASE nodes mapping world position to terrain color UVs with TerrainBounds and sampling TerrainColor.'),
    p('**Brighter tips & grounded shadows:** An object-space `HeightMask` blends each blade from the sampled terrain tone at the base to a brighter `TopColor` at the tip. Main-light shadow attenuation tints shaded regions with `ShadowColor`, while cast shadows follow the alpha-clipped cutout.'),
    nodes('graph-color-shadow', 'Height gradient, shadows & blade cutouts', 'ASE nodes combining TerrainColor, TopColor, HeightMask, main-light shadows, and GrassTex alpha.'),
    p('**Multi-scale wind gusts:** Two scrolling world-space noise layers drive organic gusts across the field; scaling displacement by UV.y keeps roots anchored while tips sway freely.'),
    nodes('graph-wind', 'Wind noise & blade motion weights', 'ASE nodes combining two scrolling noise layers and multiplying by the texture-coordinate V component to produce WindWave.'),
  ],
};

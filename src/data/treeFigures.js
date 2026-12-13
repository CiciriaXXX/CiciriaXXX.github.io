import images from './treeFiguresImages.json';

const p = (text) => ({ type: 'paragraph', text });
const figure = (name, caption, alt) => ({ type: 'figure', ...images[name], caption, alt });
const graph = (name, caption, alt) => ({ ...figure(name, caption, alt), naturalSize: true });
const gallery = (media, layout) => ({ type: 'figure-gallery', media, layout });
const details = (blocks) => ({ type: 'details', title: 'ASE Nodes', blocks });
const panel = (id, title, blocks) => ({
  type: 'technical-panel', id: `tree-figures-${id}`, title, media: [], blocks,
});

// Based on the author's animal/character notes and captures; animal shading and
// character reveal checked against Cattle.shader and CharacterRevealShowcase.shader.
export const treeFigures = {
  id: 'animals-characters',
  title: 'Animals & Characters',
  hideSubsectionsInContents: true,
  lang: 'en',
  layout: 'compact',
  blocks: [
    panel('models', '1. Models', [
      p('To populate the scene with characters and animals within a solo timeline, I used an AI-assisted base-mesh pipeline: I drew reference sketches, generated untextured turnarounds with Image2, and produced initial meshes, UVs, and standing rigs/animations in Tripo3D. From there, I repaired missing faces, cleaned up animation jitter, and painted the final textures (with selected fabric patterns generated via Image2).'),
      p('**Balancing polygon budgets:** Full-body generated meshes spent too many triangles on facial geometry even though faces are hand-painted in texture. Generating body parts separately and assembling them kept topology density balanced where it mattered.'),
      gallery([
        figure('music-reference', null, 'Painting detail showing listeners and a guitarist beneath the tree.'),
        figure('music-models', null, 'Model composite: a seated listener, the back of a figure in a long dress, and a guitarist, from left to right.'),
      ], 'model-comparison'),
      gallery([
        figure('gathering-reference', null, 'Painting detail showing an umbrella holder and standing and seated figures.'),
        figure('gathering-models', null, 'Model composite: an umbrella holder, a figure in a floral dress, a seated figure in an orange dress, and a clapping figure, from left to right.'),
      ], 'model-comparison'),
      gallery([
        figure('conversation-reference', null, 'Painting detail showing two figures talking beneath the tree.'),
        figure('conversation-models', null, 'Model composite: a seated figure in a floral dress on the left and a figure in a purple dress holding her knees on the right.'),
      ], 'model-comparison'),
      gallery([
        figure('walking-reference', null, 'Painting detail showing a figure in a black-and-white dress and a figure in a yellow shirt.'),
        figure('walking-models', null, 'Model composite: a figure in a black-and-white dress on the left and a figure in a yellow shirt on the right.'),
      ], 'model-comparison'),
    ]),
    panel('animals', '2. Animal Rendering', [
      {
        type: 'technical-intro',
        media: figure('cattle-reference', 'Porcelain painting detail · Peng Rongxin', 'Cattle depicted with outlines and soft, irregular tonal transitions in the porcelain painting.'),
        blocks: [p('Although the animals are small in the painting, their outlines and soft, irregular tonal transitions remain visible. I developed the material for the cattle, then adapted it for the swans.')],
      },
      gallery([
        figure('cattle-outline', '01 · Outlines', 'Fine outlines on the cattle model.'),
        figure('cattle-diffuse', '02 · Diffuse shading', 'The cattle model with diffuse shading added.'),
      ]),
      p('**Shared outlines & soft tonal shading:** The shader reuses the tree’s perspective-compensated brushstroke outline and shapes `NdotL` with an adjustable threshold and softness to define gentle light and shadow regions.'),
      details([
        graph('graph-animal-outline', 'Outline width & noise variation', 'ASE nodes for outline extrusion and width variation.'),
        graph('graph-animal-lighting', 'Normal–light dot product', 'ASE nodes combining the normal–light dot product with light attenuation to produce NdotL.'),
      ]),
      gallery([
        figure('cattle-noise', '03 · Noise variation', 'Noise makes the tonal transitions across the cattle model irregular.'),
        figure('cattle-ink-edge', '04 · Darker tonal boundaries', 'The cattle model with darker edges added near the light–dark boundaries.'),
      ]),
      p('**Hand-painted breakup & pigment bleed:** Adding 3D noise breaks up smooth shading gradients into painterly patches, while a separate edge mask built from the unperturbed `NdotL` darkens the light–dark terminator—capturing the pooling ink edges seen in porcelain painting.'),
      details([
        graph('graph-animal-ink-edge', 'Dark edge range & concentration', 'ASE nodes generating the Edge weight from PrimeNdotL, EdgeCenter, and BleedPower.'),
      ]),
      gallery([
        figure('cattle-final', '05 · Accent colors & AO', 'The cattle model with local accent colors and grainy ambient occlusion.'),
        figure('swan-final', 'Swan material variant', 'A pale swan material using the same animal shader.'),
      ]),
      p('**Keeping happy-accident AO grain:** Low-sample AO baking produced subtle grain that closely echoed the mineral pigment texture of the original painting, so I kept it alongside local accent colors.'),
      p('**One shader across animals:** Although the painted swans are mostly white silhouettes, driving them with lighter presets of the same cattle shader keeps all animals visually cohesive in 3D.'),
      details([
        graph('graph-animal-composition', 'Shading, dark edges, accent colors & AO', 'ASE nodes combining animal shading, edge tinting, local accent colors, and ambient occlusion.'),
      ]),
    ]),
    panel('characters', '3. Character Rendering', [
      p('Characters pair painted textures and outlines with a vertical reveal shader—appearing with a white leading edge as if being sketched and colored directly into the world.'),
      {
        type: 'video', src: '/a-great-big-tree/figures/character-reveal.mp4',
        poster: '/a-great-big-tree/figures/character-reveal-poster.webp',
        caption: 'Character Reveal Demo', alt: 'A character gradually appears along a vertical reveal, with a white edge moving along the boundary.',
      },
      p('**Organic vertical dissolve:** Blending a world-space `HeightMask` with 3D `BrushNoise` turns a plain vertical wipe into an uneven, brushstroke-like reveal boundary.'),
      details([
        graph('graph-character-height', 'Vertical height mask', 'ASE nodes generating HeightMask from world-space height, the top height, and the reveal range.'),
        graph('graph-character-reveal', 'Reveal progress & clipping mask', 'ASE nodes blending HeightMask with BrushNoise and using reveal progress to generate RevealDistance and RevealMask.'),
      ]),
      p('**Synced white edge across mesh & outline:** Driving `EdgeMask` from the active reveal boundary turns newly formed areas briefly white—suggesting unpainted linework filling in with color. Sharing the same reveal and edge masks across both the character pass and its outline pass keeps them clipping and glowing together.'),
      details([
        graph('graph-character-edge', 'White edge width', 'ASE nodes using RevealDistance to generate the white edge mask, EdgeMask.'),
        graph('graph-character-composition', 'Texture, tint & white edge', 'ASE nodes combining the character texture, color tint, white reveal edge, and clipping mask.'),
      ]),
    ]),
  ],
};

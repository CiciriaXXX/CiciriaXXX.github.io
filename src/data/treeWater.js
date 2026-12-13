import images from './treeWaterImages.json';
import notes from './treeWaterNotes.json';

const p = (text) => ({ type: 'paragraph', text });
const figure = (name, caption, alt) => ({ type: 'figure', ...images[name], caption, alt });
const panel = (id, title, media, blocks, detailTitle, detailBlocks) => ({
  type: 'technical-panel', id: `tree-water-${id}`, title, media, blocks,
  detail: { type: 'details', title: detailTitle, blocks: detailBlocks },
});

// Surface rendering only; source captures and PengArt implementation checked October 22.
export const treeWaterRendering = {
  id: 'rendering',
  title: "Rendering · Water Surface",
  layout: 'compact',
  lang: 'en',
  blocks: [
    {
      type: 'technical-intro',
      media: figure('painting-reference', "Porcelain painting detail · Peng Rongxin", 'Swans, soft vertical reflections, and pale foam in Peng Rongxin’s porcelain painting.'),
      blocks: [p("The painting pairs deep blue water with soft, vertically streaked reflections and scattered patches of pale shoreline foam.")],
    },
    panel('reflection', "1. Reflections & Color Smearing", [
      figure('reflection-base', "01 · Planar reflection without the sky", 'Tree reflection without the white sky.'),
      figure('reflection-ripples', "02 · UV distortion from detail normals", 'Small ripples distort the reflected tree.'),
      figure('reflection-smear', "03 · Directional color smearing", 'Reflected colors spread into soft, irregular vertical streaks.'),
      figure('outline-artifact', "Discarded approach · Outlines in reflections", 'Broad brown outline shapes overlap the reflected branches.'),
    ], [
      p("**Sky-free planar reflections:** A mirrored camera captures planar reflections while clipping submerged geometry. Excluding the skybox keeps the reflection from washing out the deep blue lake."),
      p("**Distance-attenuated ripples:** A scrolling world-space normal map perturbs reflection UVs, scaled by `1 / clipW` so ripples read cleanly up close without breaking distant shapes into noise."),
      p("**Painterly vertical smearing:** A 12-tap directional filter smears reflected colors vertically with slight horizontal jitter and distance falloff, turning crisp reflections into soft painted streaks."),
      p("**Skipping tree outlines in reflections:** Because screen-space extruded outlines expanded into heavy brown blocks in the mirrored pass, the reflection camera skips the `TreeOutline` feature to keep reflected branches legible."),
    ], "Code & Nodes", notes.reflection),
    panel('color', "2. Depth, Refraction & Fresnel", [
      figure('depth-color', "Depth color and refracted scene", 'Deep blue water fading into visible shallow terrain.'),
      figure('fresnel-composite', "With smeared reflections", 'Smeared tree reflections combined with deep blue water.'),
    ], [
      p("**Decoupled underwater refraction:** Reusing the detail normal with a separate distortion scale lets me tune underwater refraction independently from surface reflection ripples."),
      p("**Viewing-angle Fresnel & shallow reveal:** A Fresnel blend (computed against world-up) balances deep blue water at steep angles with reflections at grazing angles, while an exponential depth mask (`saturate(exp(-depth / depthRange))`) fades in the refracted riverbed along the shallows."),
    ], "ASE Nodes", notes.color),
    panel('foam', "3. Shoreline Foam", [
      figure('foam-camera-depth', "Before · Camera depth includes grass", 'Pale foam artifacts spread through the shoreline grass.'),
      figure('foam-filtered-depth', "After · Separate foam depth", 'Cleaner bank-shaped foam with shoreline grass retained.'),
    ], [
      p("**Filtering grass out of shoreline depth:** Reading the main camera depth generated unwanted foam rings around individual grass blades. A dedicated depth pass filtering out grass (`queue <= 2449`) makes the foam trace the bank cleanly."),
      p("**Broken shoreline bands:** Comparing reconstructed bank height against the water level drives a sine-wave band dissolved by animated noise into drifting foam patches."),
    ], "Code & Nodes", notes.foam),
    panel('motion', "4. Water Motion", [], [
      p("**Synced Gerstner wave for water & props:** A single directional Gerstner wave displaces the water surface so the bank contact line and wading waterline stay alive, while swans and floating props sample the same wave to bob and tilt in sync."),
      p("**Keeping wave displacement out of surface shading:** Wave displacement drives geometry only—excluding it from reflections, refraction, and Fresnel prevents the low-resolution water mesh from showing repetitive tiling artifacts."),
      p("**Reference:** [Jasper Flick / Catlike Coding · Waves](https://catlikecoding.com/unity/tutorials/flow/waves/) — Gerstner wave implementation (steepness scaled by 0.01). [Code license: MIT-0](https://catlikecoding.com/unity/tutorials/license/)."),
    ], "ASE Nodes", notes.motion),
  ],
};

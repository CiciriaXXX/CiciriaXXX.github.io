import images from './treeBodyImages.json';

const p = (text) => ({ type: 'paragraph', text });
const note = (text) => ({ type: 'note', text });
const details = (title, blocks) => ({ type: 'details', title, blocks });
const figure = (name, caption, alt) => ({ type: 'figure', ...images[name], caption, alt });
const graph = (name, caption, alt) => ({ ...figure(name, caption, alt), naturalSize: true });
const video = (name, caption, alt) => ({
  type: 'video', src: `/a-great-big-tree/tree/${name}.mp4`,
  poster: `/a-great-big-tree/tree/${name}-poster.webp`, caption, alt,
});
const panel = (id, title, media, blocks, detailTitle, detailBlocks, mediaLayout) => ({
  type: 'technical-panel', id: `tree-body-${id}`, title, media, blocks, mediaLayout,
  ...(detailBlocks ? { detail: { type: 'details', title: detailTitle, blocks: detailBlocks } } : {}),
});

// Author's Obsidian captures and PengArt Trunk.shader / material settings checked November 3, 2026.
export const treeBodyRendering = {
  id: 'tree-branches-trunk',
  title: "Trunk, Branches & Aerial Roots",
  layout: 'compact',
  lang: 'en',
  blocks: [
    {
      type: 'technical-intro',
      media: figure('painting-reference', "Porcelain painting detail · Peng Rongxin", 'Interwoven trunks and aerial roots, with contour-following hatching and soft green tints in Peng Rongxin’s porcelain painting.'),
      blocks: [p("The painting describes form through outlines and hatching that follows the branches, with soft green tints—likely moss growing on the bark—appearing across both light and dark areas.")],
    },
    panel('modeling', "1. Modeling", [
      figure('model-silhouette', null, 'Smooth trunk and branching forms blocked out in Blender.'),
      figure('model-branches', null, 'Intertwined branches and smaller offshoots defining the tree silhouette.'),
      figure('model-sculpt', null, 'Sculpted folds and grooves following the trunk and branches.'),
      figure('model-roots', null, 'The sculpted tree with clusters of hanging aerial roots.'),
    ], [
      p("I completed the blockout, sculpting, retopology, and normal baking in Blender. This was my first relatively complex 3D model."),
    ], undefined, undefined, 'compact'),
    panel('aerial-roots', "2. Procedural Aerial Roots", [], [
      p("Rather than hand-modeling dozens of hanging roots, I built a Blender Geometry Nodes setup to scatter, bend, and tweak root clusters parametrically."),
      video('aerial-roots-demo', null, 'Blender Geometry Nodes demonstration of adjustable aerial-root clusters.'),
      p("**Parametric clusters:** Downward curves scatter across a guide mesh with randomized lengths, tapered tips, and noise-driven bending anchored at the top—giving quick control over density, length, radius, and sway shape."),
      p("**Fixing the cyclic UV seam:** Using a closed Curve Circle profile stretched the hatch texture on the final face—at resolution 5, four faces spanned 0.2 in U while the closing face wrapped from 0.8 back to 0 instead of reaching 1. Replacing it with an open six-point pentagon (whose first and last points overlap in space at U = 0 and U = 1) gave every face an even 0.2 UV span."),
    ], "Geometry Nodes", [
      figure('root-uv-seam', "UV issue · Curve Circle profile", "Uneven UV spacing at the seam of a Curve Circle profile stretches the hatch texture."),
      graph('graph-geometry-roots', null, 'Geometry Nodes graph distributing curves on faces, varying their length, deforming and tapering them, and storing UV coordinates on face corners.'),
      p("**Generating UVs along the root and profile**: Before Curve to Mesh, obtain the spline factors along the root and around its profile. Combine them into 2D coordinates and store them as `UVMap` on the face corner domain."),
    ]),
    panel('hatching', "3. Hatching & Tonal Control", [], [
      p("**Reference:** [Praun et al. · Real-Time Hatching (2001)](https://hhoppe.com/hatching.pdf) — I used its diffuse-to-hatch tonal mapping and tonal art map (TAM) setup for the base look, then added custom shadow shaping, art-directable tone controls, and moss tinting."),
      p("**Continuous lighting-to-hatch transitions:** Normal-mapped diffuse lighting selects and blends across six progressive hatch textures (plus clean white), so stroke density shifts smoothly across lit and shadowed bark without hard banding."),
      details("ASE Nodes", [
        graph('graph-diffuse', "Diffuse lighting", 'ASE nodes taking the dot product of the main light direction and the normal-mapped world normal.'),
        graph('graph-hatch-blend', "Hatch blending", 'ASE nodes weighting six hatch textures and the unmarked white tone to form the hatch mask.'),
        graph('graph-hatch-weight', null, 'HatchWeight function using one minus the absolute distance from a tone index, clamped to zero through one.'),
        p("Each level uses `saturate(1 - abs(hatchFactor - toneIndex))`, giving zero weight to levels more than one step away. Invert the weighted result to form a hatch mask, with darker strokes approaching 1 and unmarked white areas at 0."),
        graph('graph-hatch-uv', null, 'ASE nodes multiplying the first UV channel by the fineness parameter.'),
      ]),
      p("**Sculpting the shadow side without losing white space:** Diffuse hatching alone made shadowed bark look flat. Combining baked AO and a Fresnel rim term adds depth, but subtracting color directly darkened the white gaps and broke the hatched feel. Instead, multiplying the hatch mask by `1 + blockingRegion` deepens existing strokes while keeping unmarked highlights clean."),
      {
        type: 'figure-gallery', layout: 'portrait', media: [
          figure('hatch-diffuse-only', "Diffuse only · Unlit side", 'A capsule with dense, nearly uniform hatching across its unlit side.'),
          figure('hatch-subtraction-lit', "Direct color subtraction", 'A hatch test with direct color subtraction darkening the unmarked spaces near the silhouette.'),
          figure('hatch-multiply-lit', "Mask multiplication · Lit side", 'A hatch test using mask multiplication to deepen the strokes while preserving the light gaps.'),
          figure('hatch-multiply-unlit', "Mask multiplication · Unlit side", 'The unlit side of the hatch test with a view-dependent edge term reinforcing the existing marks.'),
        ],
      },
      note("These hatch tests use an early texture set."),
      details("ASE Nodes", [
        graph('graph-blocking', "View-dependent rim term", 'ASE nodes using the view-normal dot product, a power, and a scale to shape the edge contribution.'),
        p("Apply a power and intensity scale to `1 - AO` to emphasize recesses. Calculate the rim term from `1 - saturate(dot(N, V))`, with separate power and intensity controls. Add the two terms and clamp to 0–1 to obtain `blockingRegion`."),
      ]),
      p("**Overdriving stroke weight for deeper ink accents:** Allowing the `BaseColor`-to-`HatchColor` blend weight to reach `1.5` (before final `saturate`) pushes heavily shadowed strokes darker than the base hatch color, matching the painting’s richer ink accents."),
      details("ASE Nodes", [
        graph('graph-composition', null, 'ASE graph multiplying the hatch mask by the blocking contribution, clamping the mix weight, blending base and hatch colors, and applying the moss tint.'),
      ]),
      p("**Procedural moss patches:** Object-space 3D noise drives a soft green tint applied via Multiply blending, scattering moss patches across both light and dark bark without hand-painting textures."),
      details("ASE Nodes", [
        graph('graph-moss', null, 'ASE nodes sampling 3D simplex noise from object-space vertex position to produce the moss mask.'),
      ]),
      p("**Art-directable tonal controls**: Because this is an NPR shader that prioritizes visual feel over physical accuracy, I added offset, brightness, and contrast controls to the lighting value before selecting a hatch level—making it easy to tune highlight spacing, shadow density, and tonal transitions directly by eye."),
      video('tonal-controls-demo', null, 'Unity editor demonstration of the tree’s hatch density changing with the material’s tonal controls.'),
      details("ASE Nodes", [
        graph('graph-lightness', null, 'ASE nodes remapping diffuse lighting to the lightness value used for hatching.'),
      ]),
    ]),
    panel('outline', "4. Brushstroke Outlines", [
      figure('outline-object-space', "Before · Object-space expansion", 'An early outline test with large differences in apparent line width between nearby and distant branches.'),
      figure('outline-clip-space', "After · Perspective-compensated expansion", 'The same early tree test with a more consistent outline width across branches at different depths.'),
    ], [
      note("The outline tests use the third-party Big Oak Tree FREE model."),
      p("**Perspective-consistent width:** Standard object-space extrusion made nearby branches look overly thick compared to distant ones. Extruding in clip-space XY with perspective and aspect-ratio compensation keeps outline weight consistent across depth, matching the hand-drawn ink lines."),
      p("**Brush-like thickness variation:** World-space 3D noise modulates extrusion width along the silhouette, breaking uniform lines into organic brushstrokes."),
    ], "ASE Nodes", [
      graph('graph-outline', null, 'ASE graph expanding the clip-space XY position using the projected normal, clip W, aspect correction, and 3D noise while preserving Z and W.'),
      p("Multiply the XY offset by clip-space W to compensate for perspective division, and correct X for the screen aspect ratio. The `TreeOutline` pass uses front-face culling and depth testing."),
    ]),
    panel('wind', "5. Vertex-Color Wind Animation", [
      figure('vertex-wind-mask', null, 'Vertex colors marking flexible twigs and aerial roots in red while the main branches remain dark.'),
    ], [
      p("**Decoupled trunk, twig, and root motion:** Red vertex-color weights keep the main trunk rigid while letting twigs and aerial roots sway at independent speeds and amplitudes via material parameters."),
      p("**Staggered sway without uniform motion:** A sine wave drives vertex displacement with phase offsets from object position, vertex weights, and a phase-lag parameter so branches and roots move organically out of sync."),
      p("**Synced outline displacement:** Both the bark pass and the outline pass share the same object-space wind offset, preventing outlines from detaching as the tree sways."),
    ], "ASE Nodes", [
      graph('graph-wind', null, 'ASE nodes combining time, object position, phase lag, and the red vertex-color channel into the wind signal.'),
    ]),
  ],
};

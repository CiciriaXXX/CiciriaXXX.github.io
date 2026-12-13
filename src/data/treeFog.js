import code from './treeFogCode.json';

const p = (text) => ({ type: 'paragraph', text });
const details = (blocks) => ({ type: 'details', title: "Code", blocks });

export const treeFogRendering = {
  id: 'fog',
  title: "Fog",
  lang: 'en',
  layout: 'compact',
  blocks: [
    p("Because players walk directly into the fog, flat fog cards break down up close. Instead, I define the fog as a bounding box and raymarch through its volume so visibility drops smoothly with travel distance."),
    {
      type: 'video',
      src: '/a-great-big-tree/fog/fog-demo.mp4',
      poster: '/a-great-big-tree/fog/fog-demo-poster.webp',
      alt: "In-game volumetric fog showing flowing dissolution, height fading, and tinted edges.",
    },
    p("**Seamless entry & scene occlusion:** Intersecting the view ray against the box in object space clips the march interval to both the camera (when inside) and opaque scene depth (so foreground props are never covered). Rendering back faces keeps the pass running once the player steps inside."),
    details(code.interval),
    p("**Directional noise breakup:** Scrolling 3D noise with independent vertical scaling and an interpolated dissolve threshold along local Z lets one face break apart into flowing wisps while the opposite side stays dense."),
    details(code.dissolve),
    p("**Softening the upper boundary:** Fading density smoothly near the box’s top face in world units removes any hard, wall-like silhouette when looking across the fog toward the tree."),
    details(code.height),
    p("**Visibility-weighted tinted edges:** Dissolve edges receive a blue-green tint echoing the painting’s palette. Weighting edge contribution by front-to-back transmittance and local opacity prevents hidden edges behind thick fog from bleeding through."),
    details(code.edge),
    p("**Decoupled quality & early termination:** Integrating optical depth (`1 - exp(-OpticalDepth)`) keeps fog thickness independent of sample count, so the 24-step budget acts purely as a quality control—terminating early once transmittance falls below 1%."),
    details(code.accumulation),
  ],
};

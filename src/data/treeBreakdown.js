import { treeDesign } from './treeDesign';
import { treeWaterRendering } from './treeWater';
import { treeUnderwaterRendering } from './treeUnderwater';
import { treeBodyRendering } from './treeBody';
import { treeFogRendering } from './treeFog';
import { treePeonies } from './treePeonies';
import { treeFigures } from './treeFigures';
import { treeGrass } from './treeGrass';
import { treeLeaves } from './treeLeaves';

export const treeBreakdown = [
  treeDesign,
  {
    id: 'rendering-models', title: "Rendering & Modeling",
    lang: 'en',
    blocks: [
      {
        type: 'paragraph',
        text: 'Different elements in the original paintings rely on different ceramic painting techniques—contour-following hatching on the bark, soft dotted foliage, layered brushwork in the grass, and blue-and-white overglaze contrast on the peonies. Rather than unifying the whole scene under a single stylized shader in Unity, I **designed separate shaders and procedural models around each element’s painting logic** to stay closer to the brushwork and colors of the originals.',
      },
    ],
    children: [
      {
        id: 'tree', title: "Tree",
        children: [
          { ...treeBodyRendering, contentHeadingLevel: 6 },
          treeLeaves,
        ],
      },
      {
        id: 'water', title: "Water",
        children: [
          { ...treeWaterRendering, id: 'water-surface', title: "Water Surface", contentHeadingLevel: 6 },
          { ...treeUnderwaterRendering, contentHeadingLevel: 6 },
        ],
      },
      treeGrass,
      treeFogRendering,
      treePeonies,
      treeFigures,
    ],
  },
];

import images from './clippingMaskImages.json';

const p = (text) => ({ type: 'paragraph', text });
const figure = (name, caption, alt) => ({ type: 'figure', ...images[name], caption, alt });
const levelPair = (num, surfaceAlt, underlyingAlt) => ({
  type: 'figure-gallery',
  layout: 'clipping-levels',
  media: [
    figure(`level-${num}-surface`, `Level ${num} · Surface layer`, surfaceAlt),
    figure(`level-${num}-underlying`, `Level ${num} · Underlying layer`, underlyingAlt),
  ],
});

export const clippingMaskBreakdown = [
  {
    id: 'concept-visual',
    title: 'Concept & Visual Direction',
    hideSubsectionsInContents: true,
    lang: 'en',
    children: [
      {
        id: 'theme-mechanics',
        title: 'Theme Translation & Core Gameplay',
        lang: 'en',
        blocks: [
          p('Clipping Mask was created for Global Game Jam 2026 under the global theme “Mask” and the Chengdu offline site’s sub-theme, “Precise and rapid clicking.”'),
          p('Rather than treating “mask” literally as a wearable mask, I drew on digital painting tools and turned it into a **clipping mask**. Players move and toggle a rectangular mask with the mouse to **reveal parts of an underlying layer inside the surface world**, changing the terrain around the character in real time.'),
          p('Because of the sub-theme, I steered the gameplay away from slower puzzles toward an **action platformer** focused on timing and hand–eye coordination: clearing a level depends on timing movement and jumps with where and when the mask is placed and toggled.'),
          p('**Turning an edge case into a core mechanic:** Early on, I had to decide what happens when a player toggles the mask while overlapping solid ground. Instead of blocking the toggle or killing the character, I turned the overlap into an **upward boost**. This lets the mask work both as a terrain-editing tool and as an **on-demand springboard**, giving players more vertical reach without adding new controls.'),
        ],
      },
      {
        id: 'visual-direction',
        title: 'Visual Direction',
        lang: 'en',
        blocks: [
          p('Given the 48-hour jam timeframe, we kept the story light and aimed for a bright, friendly tone. Combining a drawing program with a platformer, I set the premise as **helping a small digital sprite escape from an image file**.'),
          {
            type: 'list',
            items: [
              '**Pixel art & pastel palette:** I used the [Saccharide](https://lospec.com/palette-list/saccharide) palette from Lospec, pairing a **warm daytime surface layer** with a **soft violet night-sky underlying layer** so both layers stay clear during fast switching.',
              '**Classic Windows Paint interface:** Framing the play area inside a **classic Windows desktop Paint window** (referencing Windows 95 Paint) ties the clipping mask mechanic to a familiar tool.',
            ],
          },
          {
            type: 'figure-gallery',
            layout: 'clipping-references',
            media: [
              figure('palette-saccharide', 'Color palette reference · Saccharide (Lospec)', 'Saccharide pastel pixel-art color palette showcase from Lospec.'),
              figure('ref-windows-paint', 'Interface reference · Classic Windows Paint (Windows 95)', 'Classic Windows 95 Paint desktop window with toolbar and color palette.'),
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'level-design',
    title: 'Level Design & Progression',
    hideSubsectionsInContents: true,
    lang: 'en',
    blocks: [
      p('I designed all eight levels to introduce and build up the clipping mask mechanic within a short jam session. The sequence follows a **four-stage structure**—teaching the basic interaction, expanding it with emergent rules, adding a new object and reusing earlier logic, and ending with a final test—similar to the four-step kishōtenketsu structure often used in platformer level design.'),
      { type: 'note', text: 'Each level below is shown as a side-by-side pair: the surface layer (daytime) on the left and the underlying layer (night sky) on the right.' },
    ],
    children: [
      {
        id: 'phase-1',
        title: 'Phase 1 · Core Loop & Precision (Levels 1–3)',
        lang: 'en',
        blocks: [
          p('**Level 1 — Core Interaction:** The surface floor splits across a wide gap while the underlying layer holds a solid bridge. With no timing pressure, players learn the basic rule: **place and activate the mask over the gap** to bring the underlying path into the active world.'),
          levelPair(
            1,
            'Level 1 surface layer with two separated platforms over bottom spikes and the exit door on the right.',
            'Level 1 underlying layer with a single central dirt bridge spanning the gap.',
          ),
          p('**Level 2 — Mid-Air Switching:** Three raised platforms sit in the underlying layer, too far apart for one mask window to cover at once. Players must **move and toggle the mask in mid-air** between takeoff and landing, establishing the sub-theme’s focus on quick, accurate clicking.'),
          levelPair(
            2,
            'Level 2 surface layer with only a left starting platform and a high right exit platform.',
            'Level 2 underlying layer containing three ascending three-tile platforms.',
          ),
          p('**Level 3 — Tighter Margins & Dual-Layer Replacement:** Built on the same mid-air switching loop as Level 2, this stage shrinks each underlying foothold to a single tile and places spikes at the same spots on the surface layer. Activating the mask now **removes surface spikes and reveals safe ground at the same time**.'),
          levelPair(
            3,
            'Level 3 surface layer with five floating spike clusters ascending diagonally toward the exit.',
            'Level 3 underlying layer with five single-tile dirt platforms placed at the exact coordinates of the surface spikes.',
          ),
        ],
      },
      {
        id: 'phase-2',
        title: 'Phase 2 · Emergent & Subtractive Rules (Levels 4–5)',
        lang: 'en',
        blocks: [
          p('**Level 4 — Collision-Ejection Jumping:** This stage makes the overlap boost a required move. The second surface platform is too high for a normal jump, guiding players to **trigger an upward boost from a surface block first**. Once that clicks, the large underlying block leading to the exit gives a clear place to **use the same move across layers**.'),
          levelPair(
            4,
            'Level 4 surface layer with a low starting platform, an elevated middle platform, and an upper-right exit platform.',
            'Level 4 underlying layer containing a large 5×4 dirt block positioned below the gap to the exit.',
          ),
          p('**Level 5 — Subtractive Masking & Wall Chaining:** The tall surface pillar on the left shifts how the mask is used, from revealing paths to **cutting away obstacles**: players can slice out part of a surface wall so it becomes a step. Past the first wall, players **chain Level 4’s ejection jump** between two tall underlying columns—or vertically up one column—to reach the top exit.'),
          levelPair(
            5,
            'Level 5 surface layer with a four-tile vertical dirt wall on the left, six floating spikes in the center, and an exit at top center.',
            'Level 5 underlying layer with two tall vertical dirt columns replacing the spike positions in the center.',
          ),
        ],
      },
      {
        id: 'phase-3',
        title: 'Phase 3 · New Object & Rule Transfer (Levels 6–7)',
        lang: 'en',
        blocks: [
          p('**Level 6 — Introducing Bubbles:** Once the core mask rules are clear, this level adds **bounce bubbles that launch the character on contact**. Bubbles are placed across both layers around a split vertical wall so players can get used to their bounce height and timing.'),
          levelPair(
            6,
            'Level 6 surface layer with a starting blue bubble, a vertical wall with a middle opening, and an upper-right exit.',
            'Level 6 underlying layer with four pink bounce bubbles, a short vertical wall segment, and two floating spikes.',
          ),
          p('**Level 7 — Partial Masking Applied to Bubbles:** Spikes sit right above both underlying bubbles on both layers, so the hazards cannot be masked away. Hitting a full bubble sends the player straight into the spikes above. Clearing the stage requires **reusing Level 5’s partial-cutting idea**—using the edge of the mask to **reveal only part of each bubble** instead of the whole object.'),
          levelPair(
            7,
            'Level 7 surface layer with a mid-level platform, two floating spike clusters, and an upper-right exit.',
            'Level 7 underlying layer with two pink bubbles beneath matching dual-layer spikes and a small right-side platform.',
          ),
        ],
      },
      {
        id: 'phase-4',
        title: 'Phase 4 · Final Test (Level 8)',
        lang: 'en',
        blocks: [
          p('**Level 8 — Moving Platforms & Breaking Rhythm:** The final stage adds **slippery moving platforms** that do not carry the player’s sideways movement, combining movement prediction with mask timing. While the first two platforms sit in the underlying layer, **the final platform sits on the surface layer**—breaking the clicking rhythm from the first two jumps and forcing players to adjust their timing and click count.'),
          levelPair(
            8,
            'Level 8 surface layer with a left starting ledge, the final slippery moving platform near the right, and a high exit.',
            'Level 8 underlying layer containing the first two slippery moving platforms ascending from lower left toward the center.',
          ),
        ],
      },
    ],
  },
  {
    id: 'production-challenges',
    title: 'Production Challenges & Trade-Offs',
    hideSubsectionsInContents: true,
    lang: 'en',
    children: [
      {
        id: 'ui-world-alignment',
        title: '1. Aligning the UI Frame with 2D World Space',
        lang: 'en',
        blocks: [
          p('The Paint window UI sat on a `Screen Space - Camera` Canvas with **uneven borders** (different widths on all four sides), while gameplay ran in 2D world space under a pixel-perfect orthographic camera (`PPU = 24`). Rather than spending jam time calculating scale ratios and offsets across parallel art and coding work, I drew a **registration frame** directly inside the `640×360` background assets (`day_bg` / `night_bg`) marking the exact UI opening so the scene could be **aligned visually at a glance**.'),
          p('**In a longer production:** This boundary would be calculated in code—for example, rendering the world into a `RenderTexture` or `Camera.rect` matched to the UI container to support multiple screen ratios.'),
          {
            type: 'figure-gallery',
            layout: 'clipping-challenges',
            media: [
              figure('ui-frame-prefab', 'In-game UI prefab · Asymmetric Paint window frame', 'In-game GamePanel UI prefab showing the Paint toolbar, top bar, bottom palette, and right Layers sidebar framing an off-center play area.'),
              figure('bg-calibration-frame', 'Background asset · Embedded registration frame', 'The 640×360 daytime background texture with a thin rectangular alignment guide matching the UI opening.'),
            ],
          },
        ],
      },
      {
        id: 'dialogue-overflow',
        title: '2. Preventing Ending Dialogue Overflow',
        lang: 'en',
        blocks: [
          p('The overhead speech bubble was added late in the jam, anchored directly above the player in world space. Because Level 8’s exit sits near the top-right corner, triggering the ending line there caused **the bubble to get cut off outside the screen**. Instead of reworking Level 8 or rebuilding the bubble system right before submission, I added a **short, obstacle-free epilogue room** (`Level 9`, titled “Exit”) with a centered doorway—avoiding clipping while giving players a brief breather after the final test.'),
          p('**In a longer production:** The bubble system itself would keep text inside the screen, flip direction near edges, or move ending dialogue to a screen-space UI layer.'),
          {
            type: 'figure-gallery',
            layout: 'clipping-challenges',
            media: [
              figure('level-9-exit', 'Epilogue room (“Exit”) · Centered doorway with space for ending dialogue', 'The obstacle-free Exit epilogue room showing the character at a centered doorway with the overhead dialogue bubble reading “This should be the last file.”'),
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'playtesting-iteration',
    title: 'Playtesting & Post-Jam Iteration',
    hideSubsectionsInContents: true,
    lang: 'en',
    blocks: [
      {
        type: 'technical-intro',
        media: figure('playtest-showcase', 'Global Game Jam Chengdu offline showcase playtesting', 'Players testing Clipping Mask on a laptop during the Global Game Jam Chengdu evening showcase.'),
        blocks: [
          p('During the evening showcase at the Global Game Jam Chengdu site, seven players played through the jam build. Watching where they hesitated, misread the screen, or got stuck highlighted **three issues** that I fixed before publishing the game on itch.io.'),
        ],
      },
    ],
    children: [
      {
        id: 'pacing-difficulty',
        title: '1. Calibrating Pacing & Forgiveness',
        lang: 'en',
        blocks: [
          p('**Observation:** The showcase build had tight jump timing, and most playtesters needed **over 30 minutes to finish**. For a short jam game built around exploring one mechanic, getting stuck repeatedly in early and mid levels slowed the pace and felt frustrating.'),
          p('**Iteration:** Before public release, I adjusted platform spacing and layouts across Levels 1–7 to give players **more room for error and a smoother curve**. I intentionally **kept Level 8 at its original difficulty** so that after clearing the first seven stages and getting comfortable with the controls, players still finish with a tough final test.'),
        ],
      },
      {
        id: 'mask-shader-signifiers',
        title: '2. Making Mask States Clearer in the Shader',
        lang: 'en',
        blocks: [
          p('**Observation:** In the jam build, the unapplied (moving preview) state and the applied (active) state **differed only in brightness**. Under platforming pressure, players often misread which state the mask was in—and some did not realize at first that the mask had no effect while moving.'),
          p('**Iteration:** I updated the mask shader to borrow visual cues from drawing software: a **dashed striped border** (like a selection box) for the unapplied preview state, and a **solid border** once clicked into place. Matching a familiar visual cue (dashed = preview, solid = active) made state changes **easy to read in motion**.'),
          {
            type: 'figure-gallery',
            layout: 'clipping-shader',
            media: [
              figure('shader-before-unapplied', 'Before · Unapplied (preview)', 'Original mask shader in the unapplied preview state, showing only a darker tint with no border.'),
              figure('shader-before-applied', 'Before · Applied (active)', 'Original mask shader in the applied active state, showing a brighter tint with no border.'),
              figure('shader-after-unapplied', 'After · Unapplied (dashed border)', 'Updated mask shader in the unapplied preview state with a diagonal pink-and-blue dashed border.'),
              figure('shader-after-applied', 'After · Applied (solid border)', 'Updated mask shader in the applied active state with a crisp solid pink border.'),
            ],
          },
        ],
      },
      {
        id: 'visual-onboarding',
        title: '3. Adding a Visual Guide in Unused UI Space',
        lang: 'en',
        blocks: [
          {
            type: 'technical-intro',
            layout: 'sidebar-guide',
            media: figure('ui-visual-guide', 'Persistent sidebar visual guide', 'Minimal pixel-art sidebar diagram illustrating A/D movement, Space jump, cursor dashed-to-solid mask click, and a question-mark hint for overlapping a block when clicking.'),
            blocks: [
              p('**Observation:** Under jam time pressure, the first build explained controls and mechanics through opening dialogue. Playtesting showed that **most players skimmed or skipped the opening text**—often missing the final hint about overlap jumping and getting stuck in Level 4.'),
              p('**Iteration:** Instead of adding another text box that players might skip mid-run, I used empty space in the Paint-style sidebar to add a **persistent visual guide**. Simple pixel diagrams keep movement, jumping, and mask clicking visible at a glance, while the bottom diagram hints at overlapping a block and clicking with a `?`—**helping players discover the ejection jump on their own** in Level 4.'),
            ],
          },
        ],
      },
    ],
  },
];

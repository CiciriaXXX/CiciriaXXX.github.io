import images from './timeLoopForestImages.json';

const p = (text) => ({ type: 'paragraph', text });
const figure = (name, caption, alt) => ({ type: 'figure', ...images[name], caption, alt });

export const timeLoopForestBreakdown = [
  {
    id: 'concept-scope',
    title: 'Concept & Scope',
    hideSubsectionsInContents: true,
    lang: 'en',
    blocks: [
      p('**Natural looping through a move limit:** Starting from the “LOOP” theme, I wanted a short story-driven puzzle where players uncover the way out across repeated loops. Locking solutions behind scripted repeat playthroughs felt too contrived, so I introduced a **per-loop move limit** instead—letting repetition emerge naturally as players memorize paths and carry knowledge from one run to the next.'),
      p('**Abstracting exploration into cards:** With only four days to build a project from scratch alone—handling art, narrative, and code—I abstracted spatial exploration into a **tabletop card-flipping grid**. Framing the forest as cards kept the programming scope manageable while tying each card encounter directly to short narrative beats.'),
      p('**Two layers of “LOOP”:** Beyond the mechanical time-and-state reset, I also wanted the theme to echo an **emotional cycle of grief**. Early on, card encounters reveal that Lily never fully understood why Livia (implicitly her mother) could not accept Grandma’s death. Because the people we see every day are easy to take for granted until they are gone, Lily only realizes what Livia meant to her after losing her—and ends up **repeating the same inability to let go**.'),
    ],
  },
  {
    id: 'results-feedback',
    title: 'GMTK 2025 Results & Player Feedback',
    hideSubsectionsInContents: true,
    lang: 'en',
    blocks: [
      p('Out of more than 9,000 entries in GMTK Game Jam 2025, the game placed **#52 in Narrative (4.316)**, **#128 in Artwork (4.526)**, and **#188 in Enjoyment (4.158)**. Because the jam only publishes per-category rankings, a community-compiled average table across all five categories placed the game at **#51 overall**.'),
      {
        type: 'figure-gallery',
        layout: 'tlf-rankings',
        media: [
          figure(
            'gmtk-rankings',
            'GMTK Game Jam 2025 official category results',
            'Official GMTK Game Jam 2025 score table: Narrative #52 (4.316), Artwork #128 (4.526), Enjoyment #188 (4.158), Audio #396 (3.842), Creativity #691 (4.105).',
          ),
          figure(
            'community-rank',
            'Community-compiled average ranking across all five categories (#51)',
            'Anonymized itch.io comment reporting an average rank of #51 across all categories in GMTK 2025.',
          ),
        ],
      },
      p('Player comments on the jam page gave consistent feedback on both strengths and rough edges:'),
      {
        type: 'list',
        items: [
          '**What resonated:** Players responded most strongly to the **pixel art and story atmosphere**, noting how the visuals and narrative worked together despite the small scope.',
          '**Main friction points:** The most frequent criticism was that **typewriter dialogue could not be sped up or skipped**—which became tedious when lines repeated across loops. Some players also noted that the core gameplay felt relatively light and short.',
        ],
      },
      {
        type: 'figure-gallery',
        layout: 'tlf-comments',
        media: [
          figure(
            'player-comments',
            'Selected player comments from the GMTK 2025 itch.io page',
            'Anonymized itch.io comments praising the pixel art, music, and storytelling while pointing out the slow, unskippable dialogue across repeated loops.',
          ),
        ],
      },
    ],
  },
  {
    id: 'post-jam-fix',
    title: 'Post-Jam Fix & Reflection',
    hideSubsectionsInContents: true,
    lang: 'en',
    blocks: [
      p('**Why dialogue skipping was left out:** During the jam, I tried to keep the implementation as simple as possible. I treated skipping the typewriter effect as **secondary polish**, pushed it to the end of the task list, and ran out of time before submission.'),
      p('**Post-jam update:** After voting closed, I added `SkipTyping()` to both `DialogueSystem` and `CGSystem` so **pressing `Space` mid-line stops the typewriter coroutine and reveals the full line immediately**, letting players move quickly through repeated loops.'),
      p('**Takeaway:** In a game built around repetition, **high-frequency micro-interactions like text pacing and skip controls are not optional polish**—they directly shape how the core loop feels. Shipping this rough, tightly coupled first solo build also motivated me to practice **cleaner, modular architecture** in my next jam project, Escape.exe.'),
    ],
  },
];

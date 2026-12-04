import images from './textrixVeritatisImages.json';

const p = (text) => ({ type: 'paragraph', text });
const figure = (name, caption, alt) => ({ type: 'figure', ...images[name], caption, alt });
const diagram = (name, caption, alt) => ({ type: 'textrix-diagram', name, caption, alt });

export const textrixVeritatisBreakdown = [
  {
    id: 'concept-narrative-visual',
    title: 'Concept, Narrative & Visual Direction',
    hideSubsectionsInContents: true,
    lang: 'en',
    children: [
      {
        id: 'motivation-logic-primer',
        title: 'Motivation & Defamiliarizing Natural Deduction',
        lang: 'en',
        blocks: [
          p('[Mathematical logic](https://en.wikipedia.org/wiki/Mathematical_logic) was one of my favorite courses at university. I was especially drawn to **formal deduction**—deriving valid conclusions step by step from starting premises using a small set of clear rules—and in particular [natural deduction](https://en.wikipedia.org/wiki/Natural_deduction), where every logical connective (“and,” “or,” “if…then”) has matching introduction and elimination rules.'),
          p('After playing [Turing Complete](https://store.steampowered.com/app/1444480/Turing_Complete/), I wondered whether **non-geometric, abstract formal logic** could become the same kind of hands-on puzzle game. Existing interactive websites such as [Terence Tao’s Q.E.D.](https://teorth.github.io/QED/) and [The Incredible Proof Machine](https://incredible.pm/) already turn natural deduction into browser exercises and served as key references. However, both are built mainly as **practice tools for learners who already know symbolic logic**—for newcomers, their symbol-heavy interfaces make it hard to see what the rules are doing.'),
          {
            type: 'figure-gallery',
            layout: 'textrix-webrefs',
            media: [
              figure('ref-turing-complete', 'Turing Complete · Inspiration for gamifying digital logic circuits', 'Screenshot of Turing Complete showing logic gates, registers, and colored signal wires connected on a circuit board.'),
              figure('ref-qed', 'Terence Tao’s Q.E.D. · Interactive logic textbook and exercises', 'Screenshot of Terence Tao’s Q.E.D. interactive textbook listing symbolic natural deduction exercises by topic.'),
              figure('ref-incredible-pm', 'The Incredible Proof Machine · Node-based natural deduction exercises', 'Screenshot of The Incredible Proof Machine problem index displaying symbolic natural deduction proofs across sessions.'),
            ],
          },
          p('Since the SheNicest hackathon encouraged female perspectives and unconventional game formats, I used the jam to **remove logical symbols and defamiliarize natural deduction**—turning formal proof into a node-based textile craft without telling players up front that they are doing math. This serves two goals. First, removing intimidating symbols lowers the barrier, so players can discover through play that formal deduction is not as difficult or distant as it seems. Second, when “abstract logic” is presented as threads and looms, it feels like a calm handcraft. This contrast hints that **the line between “high knowledge” and “ordinary craft” is largely drawn by symbols and authority.**'),
          diagram(
            'logic-primer',
            'Modus Ponens at a glance · Comparing symbolic deduction with the in-game node flow',
            'Side-by-side comparison showing symbolic natural deduction (premises A and A implies B yielding B via implication elimination) above the identical Textrix Veritatis visual flow using colored patterns.',
          ),
        ],
      },
      {
        id: 'narrative-framing',
        title: 'Narrative Framing: Knowledge, Craft & Power',
        lang: 'en',
        blocks: [
          {
            type: 'technical-intro',
            layout: 'textrix-jacquard',
            media: figure(
              'ref-jacquard-cards',
              'Jacquard loom punched-card chain (Museum of Art and Industry, Saint-Étienne)',
              'Photograph of linked punched cards feeding an industrial Jacquard loom to encode woven patterns.',
            ),
            blocks: [
              p('This contrast—same structure, unequal status—appears repeatedly in computing history. In the 1800s, the Jacquard loom used punched cards to turn complex patterns into reusable instructions, inspiring Ada Lovelace to compare the Analytical Engine to a loom weaving algebraic patterns. A century later, many of the earliest computer programmers were women, as coding was first treated as careful routine work much like typing or weaving. As computing gained higher status and value, the **rule-based work** itself did not really change—yet it shifted from “women’s craft” into formal “science” that women were suddenly told they were not suited for. Whether a practice counts as **knowledge** or merely **craft** is rarely decided by how hard it actually is; it is decided by **power structures**—gendered, social, and institutional.'),
              p('Textrix Veritatis places this tension in an alternate 1880s London. Apprentice weaver Nora Lafferty joins an East End workshop that makes colored geometric patterns powering the city’s locks, telegraphs, and new automata. At first she thinks the workshop only makes parts while gentlemen at the Academy write “true knowledge” in symbolic programs. After finding Academy supervisor Arthur Wycliffe’s notebook, she realizes that the weavers’ methods and the Academy’s **formal logic** have the exact same structure—the difference is not logical rigor, but who has the power to name and record them.'),
            ],
          },
          p('The climax connects this question of power back to logic itself by separating **formal validity (syntax)** from **real-world truth (semantics)**. When days of rain cause London’s automata to fail, the Academy blames workshop weaving mistakes or broken inference engines. Nora discovers that every deduction step was completely legal; the real mistake was in the premises allowed into the system. Senior weaver Leah Corbin had recorded two years earlier that one thread batch keeps leftover signals in high humidity, but her report was rejected for not coming from an “approved observer.” In the rain, two overlapping physical signals are read at once as P and not-P, triggering the **Principle of Explosion** (from a contradiction, any command follows). When institutions control whose observations count, they leave out not only a person’s name, but also the real-world facts the system depends on. Fixing the crisis takes not a harder theorem, but restoring Leah’s observation to the official archive—with her name on it.'),
          {
            type: 'figure-gallery',
            layout: 'textrix-screens',
            media: [
              figure('screen-title', 'Title screen', 'Title screen of Textrix Veritatis showing protagonist Nora Lafferty holding an open notebook in front of a line-art Victorian loom workshop, framed by colored geometric threads.'),
              figure('screen-story', 'Opening dialogue scene', 'In-game dialogue scene with Leah Corbin on the left, Nora Lafferty on the right, and a hand-drawn sepia workshop illustration in the center.'),
            ],
          },
        ],
      },
      {
        id: 'visual-direction',
        title: 'Visual Direction & References',
        lang: 'en',
        blocks: [
          p('To fit the **Victorian fantasy** and **textile workshop** setting, I aimed for a warm, handcrafted Art Nouveau style guided by two main visual references:'),
          {
            type: 'figure-gallery',
            layout: 'textrix-references',
            media: [
              figure('ref-strange-horticulture', 'Strange Horticulture · Reference for the wooden tabletop workspace and folio-style UI', 'Screenshot of Strange Horticulture showing a warm wooden desk, open illustrated guidebook pages, and tactile drawers.'),
              figure('ref-mucha-art-nouveau', 'Alphonse Mucha · Reference for decorative framing, soft vintage palette, and fine line hatching', 'Diptych of Alphonse Mucha Art Nouveau illustrations with circular ornamental frames, fine line hatching, and muted pastel tones.'),
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'system-design',
    title: 'System Design: Visual Natural Deduction',
    hideSubsectionsInContents: true,
    lang: 'en',
    children: [
      {
        id: 'graphical-encoding',
        title: 'Graphical Encoding of Propositions',
        lang: 'en',
        blocks: [
          p('To remove logical symbols from the board while keeping a **one-to-one mapping** with propositional formulas, every proposition is encoded as a recursive mix of color and geometric cuts:'),
          diagram(
            'pattern-grammar',
            'Graphical encoding grammar for propositional formulas',
            'Vector diagram illustrating atomic thread colors A, B, C and contradiction bottom, vertical conjunction, diagonal disjunction, horizontal implication, and nested formulas with thinner inner strokes.',
          ),
        ],
      },
      {
        id: 'proof-flow-and-editor',
        title: 'Node-Based Proofs & In-Game Pattern Drafting',
        lang: 'en',
        blocks: [
          p('The seven core rules of propositional natural deduction—introduction and elimination for conjunction, implication, and disjunction, plus the Principle of Explosion—map to seven node types on the board. Wiring nodes together is equivalent to building a **natural deduction proof**:'),
          diagram(
            'proof-tree-compare',
            'Node graph vs. formal proof · Conjunction associativity A ∧ (B ∧ C) ⊢ (A ∧ B) ∧ C',
            'Side-by-side comparison pairing an in-game node proof using conjunction elimination and introduction looms with the equivalent seven-line numbered natural deduction proof.',
          ),
          {
            type: 'technical-intro',
            layout: 'textrix-editor',
            media: figure(
              'pattern-editor',
              'In-game pattern drafting editor',
              'Screenshot of the Pattern Drafting modal showing the hatched drafting canvas, color brush, and geometric icon brushes for conjunction, implication, and disjunction.',
            ),
            blocks: [
              p('**Strictly forward evaluation:** The Incredible Proof Machine uses two-way unification that can automatically fill in missing assumptions backward from the goal. For players still learning the rules, seeing node contents fill themselves in reverse can feel confusing. I therefore chose **strictly forward evaluation**—each node computes its output only from its inputs and player-defined values, keeping cause and effect clear.'),
              p('**Drawing instead of typing:** On rules that let players introduce any free proposition—such as assuming a hypothesis in **implication introduction**, adding another branch in **disjunction introduction**, or deriving any target via the **Principle of Explosion**—the original tool relies on auto-fill or typed formulas. To keep the game symbol-free and fit the textile setting, players instead draw free propositions using color and geometric-cut brushes. Wires carrying an unclosed assumption turn pink, showing that they are still inside a local scope and must be closed before reaching the final goal.'),
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'level-design',
    title: 'Level Progression & Narrative Pacing',
    hideSubsectionsInContents: true,
    lang: 'en',
    blocks: [
      p('The finished game has **16 levels across four chapters**, grouped by conjunction, implication, disjunction, and contradiction. Each new rule starts on its own introductory level before combining with earlier rules, matching the pace of the story:'),
      diagram(
        'level-table',
        '',
        'Overview table of all 16 levels across four chapters, listing each puzzle’s logical form, design goal, and corresponding story beat.',
      ),
    ],
  },
  {
    id: 'exhibition-iteration',
    title: 'Exhibition, Reception & Post-Jam Iteration',
    hideSubsectionsInContents: true,
    lang: 'en',
    blocks: [
      {
        type: 'technical-intro',
        media: figure('showcase-playtest', 'SheNicest Hackathon offline booth playtesting', 'Two visitors playing Textrix Veritatis together on a laptop at the SheNicest Hackathon exhibition booth.'),
        blocks: [
          p('At the **SheNicest Hackathon** offline showcase, Textrix Veritatis placed **5th out of 40 teams** in the Game Track under jury scoring, earning **Third Place** and the **People’s Choice Award**.'),
          p('Live playtesting and judge feedback showed that the symbol-free visuals drew in players without math backgrounds, while also exposing clear usability issues around port direction, node readability, error feedback, and difficulty pacing. I addressed these in a post-jam update (`v1.1–v1.2`).'),
        ],
      },
      {
        type: 'figure-gallery',
        layout: 'textrix-awards',
        media: [
          figure('award-ranking', 'Jury standings · 5th / 40 teams', 'SheNicest Hackathon Game Track top-five ranking table listing Textrix Veritatis at #5.'),
          figure('award-third-prize', 'Third Place certificate · 4th–5th in jury scoring', 'Official SheNicest Hackathon Game Track Third Place certificate for Textrix Veritatis.'),
          figure('award-peoples-choice', 'People’s Choice Award · Top 10 in public voting', 'Official SheNicest Hackathon Game Track People’s Choice Award certificate for Textrix Veritatis.'),
        ],
      },
    ],
    children: [
      {
        id: 'iter-ports',
        title: '1. Clarifying Port Direction & Connection States',
        lang: 'en',
        blocks: [
          p('In the jam build, inputs and outputs used the same round dots, making wire direction unclear for new players. I redesigned outputs as pointed plugs and inputs as notched sockets—the plug follows the cursor while dragging and snaps into a full circle once connected.'),
          {
            type: 'figure-gallery',
            layout: 'textrix-compare',
            media: [
              figure('iter-port-before', 'Before · Identical circular ports', 'Pre-v1.1 connection screenshot showing identical round ports on both the source and goal nodes.'),
              figure('iter-port-after', 'After · Pointed plug and notched socket', 'Updated connection screenshot showing a pointed plug at the tip of the dragged wire and a matching notched input socket.'),
            ],
          },
        ],
      },
      {
        id: 'iter-borders-notebook',
        title: '2. Sub-Formula Color Borders & Auto-Opening Notebook',
        lang: 'en',
        blocks: [
          p('Following judge feedback, I added matching colored borders to input and output previews for the same sub-proposition so players can read how a rule works without letters. During live playtesting, I also noticed several players thought the sidebar “Notebook” was a blank pad for taking their own notes rather than a rule guide—and never opened it. In the update, the notebook opens automatically to the matching page whenever a new rule appears.'),
          {
            type: 'figure-gallery',
            layout: 'textrix-compare',
            media: [
              figure('iter-border-before', 'Before · Uniform black borders', 'Pre-v1.1 conjunction introduction node with identical dark outlines around all pattern previews.'),
              figure('iter-border-after', 'After · Color-matched sub-proposition borders', 'Updated conjunction introduction node using matching gold and brown borders to link each input to its half of the output.'),
            ],
          },
          {
            type: 'figure-gallery',
            layout: 'textrix-notebook',
            media: [
              figure('iter-notebook-auto', 'Notebook page opening automatically on a rule’s debut', 'Open in-game notebook displaying a NEW LOOM! header, short explanation, and hand-drawn sketch for conjunction introduction.'),
            ],
          },
        ],
      },
      {
        id: 'iter-errors',
        title: '3. Clearer Error Feedback & Auto-Disconnect',
        lang: 'en',
        blocks: [
          p('Before the update, wrong connections stayed attached with tiny red error text that players easily missed. I made the error labels larger with white outlines and set invalid wires to auto-disconnect after 0.5 seconds, giving clear feedback without leaving broken wires on the board.'),
          {
            type: 'figure-gallery',
            layout: 'textrix-compare',
            media: [
              figure('iter-error-before', 'Before · Tiny red error label', 'Pre-v1.1 invalid connection showing tiny, low-contrast red error text on the wire.'),
              figure('iter-error-after', 'After · Enlarged white-outlined badge', 'Updated invalid connection displaying a large white-outlined red CONFLICT badge before auto-disconnecting.'),
            ],
          },
        ],
      },
      {
        id: 'iter-shapes',
        title: '4. Reshaping Implication Introduction & Disjunction Elimination',
        lang: 'en',
        blocks: [
          p('Both nodes involving **temporary assumptions and scope** were originally plain rectangles, making it hard to see why an assumed output had to loop back into the same node. I reshaped **implication introduction** into a U-shaped frame whose inward-facing ports clearly enclose the sub-proof area, and moved its Pin button beside the assumption slot. For **disjunction elimination**, I added horizontal dividers and colored sub-formula borders to separate the two branches from the final output.'),
          {
            type: 'figure-gallery',
            layout: 'textrix-compare',
            media: [
              figure('iter-imp-before', 'Implication Intro · Before', 'Pre-v1.1 implication introduction node using a plain rectangular box with the Pin action in the header.'),
              figure('iter-imp-after', 'Implication Intro · After', 'Updated U-shaped implication introduction node framing the inner sub-proof area with an inline Pin button.'),
              figure('iter-or-before', 'Disjunction Elim · Before', 'Pre-v1.1 disjunction elimination node with six tightly stacked previews and no dividers.'),
              figure('iter-or-after', 'Disjunction Elim · After', 'Updated disjunction elimination node with horizontal dividers, directional ports, and color-coded sub-proposition borders.'),
            ],
          },
        ],
      },
      {
        id: 'iter-levels',
        title: '5. Rebalancing Level Pacing & Progressive Unlocking',
        lang: 'en',
        blocks: [
          p('The jam build showed untaught nodes too early and skipped standalone introductory levels for several complex rules, causing sudden difficulty spikes. Post-jam, I rebuilt the progression into a **zero-node wiring opener → standalone single-rule intro for each new operator → multi-rule combination levels** arc, unlocking the left rack one rule at a time so each chapter climbs smoothly without extra clutter.'),
        ],
      },
    ],
  },
];

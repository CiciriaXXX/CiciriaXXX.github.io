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
          p('[Mathematical logic](https://en.wikipedia.org/wiki/Mathematical_logic) was one of my favorite courses at university. I was especially drawn to **formal deduction**—deriving valid conclusions step by step from starting premises using a small set of explicit rules—and in particular [natural deduction](https://en.wikipedia.org/wiki/Natural_deduction), where every logical connective (“and,” “or,” “if…then”) is paired with symmetric introduction and elimination rules.'),
          p('After playing [Turing Complete](https://store.steampowered.com/app/1444480/Turing_Complete/), I kept wondering whether **non-geometric, abstract formal logic** could be turned into the same kind of playful, hands-on puzzle system. Existing interactive proof websites such as [Terence Tao’s Q.E.D.](https://teorth.github.io/QED/) and [The Incredible Proof Machine](https://incredible.pm/) already turn natural deduction into browser exercises and served as key mechanical references. However, both are designed primarily as **practice aids for learners who already read symbolic logic**—for newcomers, their notation-heavy interfaces make it hard to tell what the rules are actually doing.'),
          {
            type: 'figure-gallery',
            layout: 'textrix-webrefs',
            media: [
              figure('ref-turing-complete', 'Turing Complete · Inspiration for gamifying digital logic circuits', 'Screenshot of Turing Complete showing logic gates, registers, and colored signal wires connected on a circuit board.'),
              figure('ref-qed', 'Terence Tao’s Q.E.D. · Interactive logic textbook and exercise system', 'Screenshot of Terence Tao’s Q.E.D. interactive textbook listing symbolic natural deduction exercises by topic.'),
              figure('ref-incredible-pm', 'The Incredible Proof Machine · Node-based natural deduction exercises', 'Screenshot of The Incredible Proof Machine problem index displaying symbolic natural deduction proofs across sessions.'),
            ],
          },
          p('Since the SHE NiCeST hackathon encouraged female perspectives and unconventional game formats, I used the jam to **strip away logical notation and defamiliarize natural deduction**—recasting formal proof as a node-based textile craft without announcing at the outset that the player is doing mathematics. This concealment serves two purposes. Experientially, removing intimidating symbolic armor lowers the psychological barrier so players can discover through play that formal deduction is neither as esoteric nor as inaccessible as its reputation suggests. Conceptually, when “high abstract logic” wears the form of threads and looms, it feels remarkably like a calm manual craft—an intentional dissonance hinting that **the boundary between “prestigious knowledge” and “ordinary craft” is largely drawn by notation and authority.**'),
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
              p('This contrast—identical structure, unequal status—repeats throughout computing history. In the 1800s, the Jacquard loom used punched cards to encode complex weaves as reusable instructions, inspiring Ada Lovelace to compare the Analytical Engine to a loom weaving algebraic patterns. A century later, many of the earliest computer programmers were women, as coding was initially framed as meticulous clerical craft akin to typing or weaving. As computing gained economic and institutional prestige, the underlying **rule-based activity** did not fundamentally change—yet it shifted from “women’s craft” into formal “science” that women were suddenly told they were unsuited for. Whether a practice counts as **knowledge** or merely **craft** is rarely decided by its intrinsic cognitive difficulty; it is decided by **power structures**—gendered, social, and institutional.'),
              p('Textrix Veritatis sets this tension in an alternate 1880s London. Apprentice weaver Nora Lafferty joins an East End workshop producing colored geometric patterns that drive the city’s locks, telegraphs, and new automata. She initially assumes the workshop merely fabricates parts while gentlemen at the Academy author “true learning” in symbolic programs. After chancing upon Academy supervisor Arthur Wycliffe’s notebook, she discovers that the weavers’ methods and the Academy’s **formal logic** are structurally identical—separated not by rational rigor, but by who holds the authority to name and archive them.'),
            ],
          },
          p('The climax ties this critique of authority back into logic itself by separating **formal validity (syntax)** from **empirical truth (semantics)**. When days of rain cause London’s automata to malfunction, the Academy blames workshop weaving errors or broken inference engines. Nora discovers that every inference step stayed completely legal; the fault lay in the premises admitted into the system. Senior weaver Leah Corbin had logged two years earlier that a thread batch retains residual signals in high humidity, only to have her report dismissed for lacking an “accredited observer.” Under rain, two overlapping physical signals are read simultaneously as P and not-P, triggering the **Principle of Explosion** (from a contradiction, any command follows). When institutions monopolize whose observations count, they exclude not only a signature but the empirical premises keeping the system grounded; resolving the crisis requires not a harder theorem, but restoring Leah’s observation to the official archive—with her name on it.'),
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
          p('To fit the **Victorian fantasy** and **textile workshop** setting, I aimed for a warm, handcrafted Art Nouveau aesthetic guided by two primary visual references:'),
          {
            type: 'figure-gallery',
            layout: 'textrix-references',
            media: [
              figure('ref-strange-horticulture', 'Strange Horticulture · Reference for the wooden tabletop workspace and folio-style UI', 'Screenshot of Strange Horticulture showing a warm wooden desk, open illustrated guidebook pages, and tactile drawers.'),
              figure('ref-mucha-art-nouveau', 'Alphonse Mucha · Reference for decorative framing, muted vintage palette, and delicate hatching', 'Diptych of Alphonse Mucha Art Nouveau illustrations with circular ornamental frames, fine line hatching, and muted pastel tones.'),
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
          p('To eliminate logical notation from the board while preserving a **one-to-one mapping** with propositional formulas, every proposition is encoded as a recursive combination of color and geometric cuts:'),
          diagram(
            'pattern-grammar',
            'Graphical encoding grammar for propositional formulas',
            'Vector diagram illustrating atomic thread colors A, B, C and contradiction bottom, vertical conjunction, diagonal disjunction, horizontal implication, and nested formulas with progressively thinner inner strokes.',
          ),
        ],
      },
      {
        id: 'proof-flow-and-editor',
        title: 'Node-Based Proofs & In-Game Pattern Drafting',
        lang: 'en',
        blocks: [
          p('The seven core rules of propositional natural deduction—introduction and elimination for conjunction, implication, and disjunction, plus the Principle of Explosion—map to seven node types on the board. Wiring nodes together is formally equivalent to constructing a **natural deduction proof**:'),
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
              p('**Strictly forward evaluation:** The Incredible Proof Machine uses global two-way unification that can silently infer missing assumptions backward from the goal. For players still learning the rules, having node contents populate themselves in reverse can feel opaque and disorienting. I therefore chose **strictly forward evaluation**—each node computes its output solely from its inputs and player-defined values, keeping cause and effect transparent.'),
              p('**Drawing instead of typing for interaction consistency:** On rules that let players introduce an unconstrained proposition—such as assuming a hypothesis in **implication introduction**, adding an alternate branch in **disjunction introduction**, or deriving an arbitrary target via the **Principle of Explosion**—the original tool relies on auto-fill or typed formulas. To keep the entire game symbol-free and faithful to the textile premise, players instead draft free propositions visually using color and geometric-cut brushes. Wires carrying an undischarged assumption turn pink, signaling that they remain inside a local scope and must be discharged before reaching the final conclusion.'),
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
      p('The completed game spans **16 levels across four chapters**, organized around conjunction, implication, disjunction, and contradiction. Each new rule debuts on an isolated introductory stage before combining with earlier rules, keeping mechanical escalation aligned with the story:'),
      diagram(
        'level-table',
        '',
        'Overview table of all 16 levels across four chapters, listing each puzzle’s logical form, instructional goal, and corresponding narrative beat.',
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
        media: figure('showcase-playtest', 'SHE NiCeST Hackathon offline booth playtesting', 'Two visitors playing Textrix Veritatis together on a laptop at the SHE NiCeST Hackathon exhibition booth.'),
        blocks: [
          p('At the **SHE NiCeST Hackathon** offline showcase, Textrix Veritatis placed **5th out of 40 teams** in the Game Track under jury scoring, earning **Third Place** and the **People’s Choice Award**.'),
          p('Live booth playtesting and judge feedback confirmed that the symbol-free visual framing drew in players without math backgrounds, while revealing clear usability hurdles around port direction, node readability, error feedback, and difficulty pacing. I addressed these in a targeted post-jam pass (`v1.1–v1.2`).'),
        ],
      },
      {
        type: 'figure-gallery',
        layout: 'textrix-awards',
        media: [
          figure('award-ranking', 'Jury standings · 5th / 40 teams', 'SHE NiCeST Hackathon Game Track top-five ranking table listing Textrix Veritatis at #5.'),
          figure('award-third-prize', 'Third Place certificate · 4th–5th in jury scoring', 'Official SHE NiCeST Hackathon Game Track Third Place certificate for Textrix Veritatis.'),
          figure('award-peoples-choice', 'People’s Choice Award · Top 10 in public voting', 'Official SHE NiCeST Hackathon Game Track People’s Choice Award certificate for Textrix Veritatis.'),
        ],
      },
    ],
    children: [
      {
        id: 'iter-ports',
        title: '1. Clarifying Port Direction & Connection States',
        lang: 'en',
        blocks: [
          p('In the jam build, inputs and outputs shared identical round dots, making connection direction ambiguous for first-time players. I redesigned outputs as pointed plugs and inputs as notched sockets—the plug tracks the cursor while dragging and snaps into a complete circle once connected.'),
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
          p('Following judge feedback, I added matching colored borders to input and output previews representing the same sub-proposition so players can read rule mappings without letters. During live playtesting, I also noticed several players assumed the sidebar “Notebook” was a blank scratchpad for personal notes rather than an illustrated rule guide—and never opened it. In the update, the notebook automatically opens to the corresponding page whenever a new rule debuts.'),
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
              figure('iter-notebook-auto', 'Notebook page opening automatically on a rule’s debut', 'Open in-game notebook displaying a NEW LOOM! header, concise explanation, and hand-drawn sketch for conjunction introduction.'),
            ],
          },
        ],
      },
      {
        id: 'iter-errors',
        title: '3. High-Contrast Error Feedback & Auto-Disconnect',
        lang: 'en',
        blocks: [
          p('Previously, invalid connections remained attached with tiny red error text that players easily missed. I enlarged the error badges with white outlines and made invalid wires auto-disconnect after 0.5 seconds, giving clear feedback without leaving broken threads cluttering the board.'),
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
          p('Both nodes involving **temporary assumptions and scope** were originally plain rectangles, making it hard to see why an assumed output had to feed back into the same node. I reshaped **implication introduction** into a U-shaped concave frame whose inward-facing ports visually enclose the sub-proof bay, moving its Pin button beside the assumption slot; for **disjunction elimination**, I added horizontal row dividers and sub-formula color borders to clearly separate the two case branches from the final output.'),
          {
            type: 'figure-gallery',
            layout: 'textrix-compare',
            media: [
              figure('iter-imp-before', 'Implication Intro · Before', 'Pre-v1.1 implication introduction node using a plain rectangular box with the Pin action in the header.'),
              figure('iter-imp-after', 'Implication Intro · After', 'Updated U-shaped concave implication introduction node framing the inner sub-proof bay with an inline Pin button.'),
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
          p('The jam build exposed untaught nodes too early and lacked isolated introductory stages for several complex rules, creating sharp difficulty spikes. Post-jam, I restructured the campaign into a **zero-node wiring opener → standalone single-rule debut for every new operator → multi-rule synthesis** arc, strictly gating the left rack one rule at a time so each chapter climbs smoothly without visual noise.'),
        ],
      },
    ],
  },
];

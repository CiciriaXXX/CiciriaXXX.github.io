import source from './escapeExeCode.json';
import images from './escapeExeImages.json';

const paragraph = (text) => ({ type: 'paragraph', text });
const figure = (name, caption, alt) => ({ type: 'figure', ...images[name], caption, alt });
const code = (key, title) => ({
  type: 'code',
  caption: `${title} · ${source[key].source.replace('Assets/Script/', '')}:${source[key].startLine}–${source[key].endLine}`,
  language: 'C#',
  code: source[key].code,
});
const diagram = (name, label) => ({ type: 'escape-diagram', diagram: name, label });

const designAndCommunication = [
  {
    id: 'concept-alignment',
    title: 'Theme Translation & Pre-Production Alignment',
    lang: 'en',
    blocks: [
      paragraph('Created for TapTap Spotlight Game Jam 2025 under the theme **“BUG?”**, Escape.exe turns what looks like a broken game into the core puzzle mechanic. To make each anomaly easy to spot while keeping the jam scope manageable, I used the familiar structure of a **classic point-and-click escape room** (inspired by the Rusty Lake series), then layered in meta puzzles based on computing concepts—such as beating Snake through **unsigned integer underflow**, clearing a dead-end maze by **disabling collisions**, finding a hidden console behind a **fake crash screen**, and raising the run speed so flickering colors blend together.'),
      paragraph('My art teammate handled both the visuals and the story. The narrative frames these glitches around an ending twist: an AI seems to be guiding the player out of a buggy room, until the ending reveals the player is also an off-script AI being tested and brought back under control. Visually, we chose a **clean black-and-white 2D style** and **reserved small color accents for interactive objects** so the mood stays stark while keeping key props easy to notice.'),
      paragraph('Once the core flow was set, I created a **main puzzle flowchart** and a **required asset list** (noting the scene sprites, close-ups, and UI icons needed for each prop) so my teammate could plan the room count, layout, and story pacing from a shared reference.'),
      {
        type: 'figure-gallery',
        layout: 'escape-docs',
        media: [
          figure('flow-zh', 'Main puzzle flowchart (original Chinese version from the jam)', 'Chinese flowchart mapping Escape.exe room exploration, item dependencies, glitch events, and console puzzles.'),
          figure('flow-en', 'Main puzzle flowchart (English translation)', 'English translation of the Escape.exe main puzzle flowchart from entering the room to unlocking the exit door.'),
        ],
      },
      {
        type: 'figure-gallery',
        layout: 'escape-docs',
        media: [
          figure('assets-zh', 'Required asset list (original Chinese version from the jam)', 'Chinese asset specification table listing required scene sprites, close-ups, and UI icons for each puzzle item.'),
          figure('assets-en', 'Required asset list (English translation)', 'English translation of the required asset table specifying sprite types and notes for all twelve key props.'),
        ],
      },
    ],
  },
  {
    id: 'unity-collaboration',
    title: 'In-Engine Collaboration & Custom Tooling',
    lang: 'en',
    blocks: [
      paragraph('Once the core code framework was in place and most art assets were ready, my teammate built the rooms directly in Unity with sprites and 2D lights while I wired up interactions in the same scenes. To avoid merge conflicts on shared scene files, I split each room into two root prefabs—`Art` and `Logic`—so daily edits mostly stayed inside each person’s own prefab. Rather than a strict art-vs.-code wall, this split followed ownership: I handed the `Art` prefab directly to my teammate so she could also place her own ambient dialogue objects inside it, while I occasionally added VFX objects on my side.'),
      paragraph('To support those standalone ambient dialogues—which only needed to trigger on click without tying into main puzzle progress—I built a dedicated `DialogueTrigger` prefab with an adjustable `BoxCollider2D` and an `Interactive` subclass. I also wrote a **custom Inspector** that hides unneeded base-class fields and exposes only `triggerOnce` and `DialogueData_SO`, keeping setup clean and reducing configuration mistakes.'),
      {
        type: 'figure-gallery',
        layout: 'escape-unity',
        media: [
          figure('prefab-hierarchy', 'Unity scene hierarchy · Split into Logic and Art root prefabs (PCRoom)', 'Unity Hierarchy view of PCRoom showing separate Logic and Art root prefabs with interactive scripts and art-placed dialogue objects.'),
          figure('dialogue-inspector', 'Custom Inspector for DialogueTrigger · Exposes only artist-facing fields', 'Unity Inspector for a DialogueTrigger prefab instance showing Box Collider 2D and a streamlined Dialogue Trigger script with only triggerOnce and dialogue asset fields.'),
        ],
      },
    ],
  },
];

const feedbackAndRevisionsIntro = [
  paragraph('Escape.exe has received **400+ plays with a 10/10 rating on TapTap** (100+ plays during the jam showcase, followed by 300+ more afterward). Because early jam players are often fellow developers already familiar with escape rooms and meta jokes, I ran follow-up playtests with friends from different gaming backgrounds and fixed three main sticking points.'),
];

const feedbackAndRevisions = [
  {
    id: 'iter-paper-icons',
    title: '1. Making Paper-Scrap Icons Readable',
    lang: 'en',
    blocks: [
      paragraph('**Observation:** In the frame cipher puzzle, all three torn notes originally shared the same generic crumpled-paper icon in the inventory, making it hard for players to realize they should piece them together inside the empty frame.'),
      paragraph('**Iteration:** I replaced the inventory icons with each scrap’s actual pattern-fragment sprite so the jigsaw clue was clear at a glance.'),
      {
        type: 'figure-gallery',
        layout: 'escape-icons',
        media: [
          figure('paper-icon-before', 'Before · Generic crumpled-paper icon', 'Original crumpled-paper inventory icon used for all three torn notes.'),
          figure('paper-icon-after', 'After · Pattern-fragment sprite icon', 'Updated inventory icon showing a torn paper fragment with X and gold-dot markings.'),
        ],
      },
    ],
  },
  {
    id: 'iter-fake-crash',
    title: '2. Refining Fake-Crash Expectations & Edge Cues',
    lang: 'en',
    blocks: [
      paragraph('**Observation:** Running in windowed mode by default led one tester to close the game during the fake crash, expecting a meta change on relaunch; dragging right to reveal the hidden console also lacked clear visual cues.'),
      paragraph('**Iteration:** I switched the default to **fullscreen** to keep expectations inside the game window, and—taking a cue from Pony Island’s way of hinting at hidden interactions—added an **edge glow when the cursor approaches the right side**, automatically panning the screen to show the restart and console controls.'),
      {
        type: 'figure-gallery',
        layout: 'escape-gif',
        media: [
          figure('crash-edge-hint', 'After · Right-edge glow and automatic pan when hovering near the border', 'Animated capture showing the fake crash screen glowing along the right border as the cursor approaches and panning right to reveal the restart button.'),
        ],
      },
    ],
  },
  {
    id: 'iter-goal-clarity',
    title: '3. Clarifying Early-Game Goals for Newcomers',
    lang: 'en',
    blocks: [
      paragraph('**Observation:** A tester who rarely played point-and-click escape rooms understood the goal was to escape, but felt unsure what to look for first. This pointed out my own blind spot from playing games like Rusty Lake: a point-and-click puzzle can hide its mechanics, but it should not hide the player’s immediate goal.'),
      paragraph('**Iteration:** I added clearer dialogue prompts at the opening and at key blockers (the locked door, incomplete props, and the unpowered computer) to give newcomers a clear next step.'),
      {
        type: 'figure-gallery',
        layout: 'escape-dialogues',
        media: [
          figure('hint-dialogue-1', 'Opening prompt · Encourages exploring the room', 'In-game dialogue box reading: Start by looking around. Good luck!'),
          figure('hint-dialogue-2', 'Locked door · Sets finding the key as the main goal', 'In-game dialogue box reading: The door is locked. You need to find the key first.'),
          figure('hint-dialogue-3', 'Incomplete prop · Signals a missing part', 'In-game dialogue box reading: Feels like something is missing...'),
          figure('hint-dialogue-4', 'Unpowered computer · Hints at checking the power cable', 'In-game dialogue box reading: The computer won’t turn on.'),
        ],
      },
    ],
  },
];

const programmingArchitecture = [
  {
    id: 'scenes',
    title: 'Scene Transitions & Persistent Systems',
    lang: 'en',
    blocks: [
      paragraph('The project splits scenes into a **Persistent scene** and **Additive room scenes**: shared managers for inventory, room state, dialogue, progress, and saving stay loaded in the persistent layer, while room and minigame scenes load and unload as the player explores.'),
      paragraph('`TransitionManager` handles the full transition sequence—fading to black, firing the pre-unload event and unloading the old scene, loading the next scene additively, firing the post-load event, and fading back in. It blocks raycasts during fades and listens to the global `GameState` so players cannot trigger a room switch while dialogue is playing.'),
      diagram('architecture', 'Shared managers stay in the persistent scene while room and minigame scenes load and unload additively.'),
      paragraph('**Architecture takeaway (Single Responsibility Principle):** Scene lifecycle control is separated from gameplay state. `TransitionManager` does not need to know which items or puzzles live in each room; it only broadcasts `BeforeSceneUnloadEvent` and `AfterSceneLoadEvent`, letting each manager record and restore its own data. A generic `Singleton<T>` base class gives persistent services a clean, lightweight access point suited to fast jam iteration.'),
      code('singleton', 'Generic singleton base for shared managers'),
    ],
  },
  {
    id: 'inventory',
    title: 'Inventory & Event-Driven UI',
    lang: 'en',
    blocks: [
      paragraph('The inventory system **separates data from presentation**: `InventoryManager` tracks collected items and the selected index, static item data (icons, descriptions) lives in a `ScriptableObject` (`ItemDataList_SO`), and `InventoryUI` and `CursorManager` handle the slot display and held-item cursor independently.'),
      {
        type: 'list',
        items: [
          '**Cycling items:** Clicking the left or right button sends an index offset; `InventoryManager` wraps the index around the list and pushes the selected item via `UpdateUIEvent`.',
          '**Item use across systems:** When a puzzle consumes an item, the interactive object only broadcasts `ItemUsedEvent`. `InventoryManager` removes the item and updates selection, `CursorManager` clears the held-item icon, and `InventoryUI` refreshes the slot and button states.',
        ],
      },
      diagram('events', 'Successful item use broadcasts an event to InventoryManager and CursorManager; inventory then updates the UI.'),
      paragraph('**Architecture takeaway (Observer Pattern):** A static `EventHandler` decouples publishers from listeners—puzzles do not need direct references to the inventory, UI, or cursor, and each listener only updates its own state. Subscribing in `OnEnable` and unsubscribing in `OnDisable` keeps listener lifetimes safe.'),
      code('itemEvent', 'Typed event for item consumption'),
      code('uiLifecycle', 'Subscribing only while the UI is active'),
      code('inventorySave', 'Inventory owns its save data'),
    ],
  },
  {
    id: 'interaction',
    title: 'Object Interaction & Room State Sync',
    lang: 'en',
    blocks: [
      paragraph('`CursorManager` routes clicks across the room using 2D physics overlap checks and object tags. Puzzle props inherit from the `Interactive` base class, which runs one shared flow: check the required item, mark `isDone`, trigger the puzzle reaction, play feedback dialogue, and broadcast item consumption. Clicking without a held item falls back to `EmptyClicked`.'),
      paragraph('Specific puzzles—such as placing the anomalous book (`PlaceBook`), taping the computer wire (`Wire`), or attaching the clock hand (`Clock`)—only need to inherit from `Interactive` and override `OnClickAction()`.'),
      diagram('interaction', 'Interactive.CheckItem runs the shared validation, reaction, and completion flow with puzzle subclasses overriding OnClickAction().'),
      code('checkItem', 'Shared validation and event dispatch'),
      code('placeBook', 'Subclass overriding one puzzle reaction'),
      paragraph('**Restoring room state:** `ObjectManager` listens to scene transitions, saving each collectible’s active state and each interactive object’s `isDone` flag before unload, then restoring them on return. Interactive subclasses also sync their visuals and colliders from `isDone` after the scene loads.'),
      paragraph('**Architecture takeaway (Template Method & Open-Closed Principle):** `Interactive` keeps the shared interaction flow fixed in the base class while leaving puzzle-specific effects to subclasses—open for extension, closed for modification.'),
    ],
  },
  {
    id: 'dialogue',
    title: 'Dialogue & Global State Coordination',
    lang: 'en',
    blocks: [
      paragraph('Both artist-placed ambient triggers (`DialogueTrigger`) and puzzle interactions pass a `DialogueData_SO` asset to one shared `DialogueManager`. A coroutine steps through each line and routes presentation to either portrait-based `DialogueUI` or subtitle-style `CaptionUI`.'),
      diagram('dialogue', 'Dialogue data enters DialogueManager, which broadcasts game-state changes around line playback.'),
      paragraph('**Architecture takeaway (Data, Playback, and Presentation Split):** Lines live in `ScriptableObject` assets, sequencing stays in `DialogueManager`, and rendering belongs to dedicated UI views. When dialogue starts, `DialogueManager` broadcasts `GameState.Pause` to pause scene transitions as well as Snake and Maze controls; when it finishes, it restores `GameState.GamePlay` and fires `DialogueFinishEvent` so follow-up events such as ending transitions can trigger cleanly.'),
    ],
  },
  {
    id: 'progress',
    title: 'Minigame Progress & Save Persistence',
    lang: 'en',
    blocks: [
      paragraph('Minigames (Snake, Maze, Lockbox, Bookshelf) run in separate scenes and report clears or level updates to `GameManager` through `GamePassEvent` and `GameLevelChangeEvent`. When a scene loads, `GameManager` listens to `AfterSceneLoadEvent` to restore recorded progress, and `MiniGame` room entries update their state and fire their `UnityEvent` callbacks.'),
      diagram('minigames', 'Minigame controllers report completion and level updates to GameManager, which restores progress on scene load.'),
      diagram('persistence', 'ISavable collects manager data into a JSON save file, while scene events preserve room state in memory.'),
      code('savable', 'Shared save interface contract'),
      code('collectSave', 'Collecting save data through the interface'),
      paragraph('**Architecture takeaway (Interface Abstraction & Dependency Inversion):** Every persistent manager that needs disk saves (inventory, room objects, minigame progress, current scene) implements a small `ISavable` interface with `GenerateSaveData()` and `RestoreGameData()`. `SaveLoadManager` only works against `ISavable`—collecting data by type name into a JSON file on save, and distributing it back on load. Adding a new saveable system requires no changes to the core save-load logic, while memory-based scene events and disk saves work in separate layers.'),
    ],
  },
];

export const escapeExeBreakdown = [
  {
    id: 'design-communication',
    title: 'Design & Collaboration',
    lang: 'en',
    hideSubsectionsInContents: true,
    children: designAndCommunication,
  },
  {
    id: 'programming-architecture',
    title: 'Programming & Architecture',
    lang: 'en',
    blocks: [
      paragraph('Alongside shipping Escape.exe, I used the project as a hands-on exercise in client-side architecture (guided by Unity’s **Level Up Your Code with Game Programming Patterns**). My goal was to apply **single responsibility, the open-closed principle, the observer pattern, and interface abstraction** so systems stayed loosely coupled—making it easy to add new rooms, puzzles, and minigames within a jam timeline.'),
      paragraph('The breakdown follows the game’s system layers, from scene transitions and event-driven inventory to reusable interactions, dialogue control, and saved progress. All code excerpts come directly from the project.'),
    ],
    children: programmingArchitecture,
  },
  {
    id: 'feedback-revisions',
    title: 'Playtesting & Post-Jam Iteration',
    lang: 'en',
    hideSubsectionsInContents: true,
    blocks: feedbackAndRevisionsIntro,
    children: feedbackAndRevisions,
  },
];

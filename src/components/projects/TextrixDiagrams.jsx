import images from '../../data/textrixVeritatisImages.json';
import './textrixDiagrams.css';

// Muted textile palette shared with the in-game patterns.
const C_RED = '#d57b74';
const C_BLUE = '#7ba1ce';
const C_GREEN = '#74b393';
const C_SCORCH = '#59585c';
const C_LINE = '#141824';

function PatternThumb({ kind, width = 56, height = 38 }) {
  return (
    <svg viewBox="0 0 80 54" width={width} height={height} aria-hidden="true" className="shrink-0 rounded-[3px]">
      {kind === 'A' && <rect x="1" y="1" width="78" height="52" fill={C_RED} stroke={C_LINE} strokeWidth="2" />}
      {kind === 'B' && <rect x="1" y="1" width="78" height="52" fill={C_BLUE} stroke={C_LINE} strokeWidth="2" />}
      {kind === 'C' && <rect x="1" y="1" width="78" height="52" fill={C_GREEN} stroke={C_LINE} strokeWidth="2" />}
      {kind === 'bot' && (
        <>
          <rect x="1" y="1" width="78" height="52" fill={C_SCORCH} stroke={C_LINE} strokeWidth="2" />
          <circle cx="20" cy="18" r="2.6" fill="#9a9387" opacity="0.7" />
          <circle cx="48" cy="14" r="2" fill="#2a292d" />
          <circle cx="62" cy="34" r="3" fill="#8b8378" opacity="0.65" />
          <circle cx="31" cy="39" r="2.2" fill="#2d2b30" />
          <circle cx="52" cy="40" r="1.8" fill="#b4aa9a" opacity="0.55" />
        </>
      )}
      {kind === 'and' && (
        <>
          <rect x="1" y="1" width="39" height="52" fill={C_RED} />
          <rect x="40" y="1" width="39" height="52" fill={C_BLUE} />
          <line x1="40" y1="1" x2="40" y2="53" stroke={C_LINE} strokeWidth="3.5" />
          <rect x="1" y="1" width="78" height="52" fill="none" stroke={C_LINE} strokeWidth="2" />
        </>
      )}
      {kind === 'or' && (
        <>
          <polygon points="1,1 79,1 1,53" fill={C_RED} />
          <polygon points="79,1 79,53 1,53" fill={C_BLUE} />
          <line x1="79" y1="1" x2="1" y2="53" stroke={C_LINE} strokeWidth="3.5" />
          <rect x="1" y="1" width="78" height="52" fill="none" stroke={C_LINE} strokeWidth="2" />
        </>
      )}
      {kind === 'imp' && (
        <>
          <rect x="1" y="1" width="78" height="26" fill={C_RED} />
          <rect x="1" y="27" width="78" height="26" fill={C_BLUE} />
          <line x1="1" y1="27" x2="79" y2="27" stroke={C_LINE} strokeWidth="3.5" />
          <rect x="1" y="1" width="78" height="52" fill="none" stroke={C_LINE} strokeWidth="2" />
        </>
      )}
      {kind === 'nested1' && (
        <>
          <rect x="1" y="1" width="39" height="26" fill={C_RED} />
          <rect x="40" y="1" width="39" height="26" fill={C_BLUE} />
          <line x1="40" y1="1" x2="40" y2="27" stroke={C_LINE} strokeWidth="2.2" />
          <polygon points="1,27 79,27 1,53" fill={C_RED} />
          <polygon points="79,27 79,53 1,53" fill={C_BLUE} />
          <line x1="79" y1="27" x2="1" y2="53" stroke={C_LINE} strokeWidth="2.2" />
          <line x1="1" y1="27" x2="79" y2="27" stroke={C_LINE} strokeWidth="4.4" />
          <rect x="1" y="1" width="78" height="52" fill="none" stroke={C_LINE} strokeWidth="2" />
        </>
      )}
      {kind === 'nested2' && (
        <>
          <polygon points="1,1 79,1 1,53" fill={C_RED} />
          <polygon points="79,1 79,27 40,53 1,53" fill={C_BLUE} />
          <polygon points="40,53 60,40 60,53" fill={C_RED} />
          <polygon points="60,40 79,27 79,53 60,53" fill={C_BLUE} />
          <line x1="60" y1="40" x2="60" y2="53" stroke={C_LINE} strokeWidth="1.4" />
          <line x1="79" y1="27" x2="40" y2="53" stroke={C_LINE} strokeWidth="2.4" />
          <line x1="79" y1="1" x2="1" y2="53" stroke={C_LINE} strokeWidth="4.4" />
          <rect x="1" y="1" width="78" height="52" fill="none" stroke={C_LINE} strokeWidth="2" />
        </>
      )}
    </svg>
  );
}

function LogicPrimer() {
  return (
    <div className="textrix-primer-stack">
      <div className="textrix-primer-track">
        <p className="textrix-diagram-label">
          Symbolic Natural Deduction <span>Premises → Inference Rule → Conclusion</span>
        </p>
        <div className="textrix-primer-row">
          <div className="textrix-primer-card">
            <strong>Premises</strong>
            <span><code>A</code> and <code>A → B</code></span>
          </div>
          <div className="textrix-primer-arrow" aria-hidden="true">→</div>
          <div className="textrix-primer-card textrix-primer-card-accent">
            <strong>Implication Elim (→E)</strong>
            <span>If A holds, and A implies B, derive B</span>
          </div>
          <div className="textrix-primer-arrow" aria-hidden="true">→</div>
          <div className="textrix-primer-card">
            <strong>Conclusion</strong>
            <span><code>B</code></span>
          </div>
        </div>
      </div>

      <div className="textrix-primer-track textrix-primer-track-visual">
        <p className="textrix-diagram-label">
          Textrix Veritatis Visual Mapping <span>Identical formal structure, zero symbols</span>
        </p>
        <div className="textrix-primer-row">
          <div className="textrix-primer-card">
            <div className="textrix-primer-premises">
              <PatternThumb kind="A" width={42} height={28} />
              <PatternThumb kind="imp" width={42} height={28} />
            </div>
            <span>Inputs: Red &amp; Red-over-Blue</span>
          </div>
          <div className="textrix-primer-arrow" aria-hidden="true">→</div>
          <div className="textrix-primer-card textrix-primer-card-accent">
            <strong>Implication Elim Node</strong>
            <span>Matches upper band, outputs lower band</span>
          </div>
          <div className="textrix-primer-arrow" aria-hidden="true">→</div>
          <div className="textrix-primer-card">
            <PatternThumb kind="B" width={42} height={28} />
            <span>Target output: Blue</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PatternGrammar() {
  return (
    <>
      <div className="textrix-grammar-group">
        <p className="textrix-diagram-label">
          1. Atomic Propositions &amp; Contradiction <span>Solid colors for atoms, speckled charcoal for ⊥</span>
        </p>
        <div className="textrix-swatch-grid">
          <div className="textrix-pattern-card">
            <PatternThumb kind="A" width={68} height={46} />
            <code>A</code>
          </div>
          <div className="textrix-pattern-card">
            <PatternThumb kind="B" width={68} height={46} />
            <code>B</code>
          </div>
          <div className="textrix-pattern-card">
            <PatternThumb kind="C" width={68} height={46} />
            <code>C</code>
          </div>
          <div className="textrix-pattern-card">
            <PatternThumb kind="bot" width={68} height={46} />
            <code>⊥ (False)</code>
          </div>
        </div>
      </div>

      <div className="textrix-grammar-group">
        <p className="textrix-diagram-label">
          2. Connectives as Geometric Cuts <span>Three compound operators map to three cut directions</span>
        </p>
        <div className="textrix-connective-grid">
          <div className="textrix-pattern-card">
            <PatternThumb kind="and" width={80} height={54} />
            <strong>Conjunction · <code>A ∧ B</code></strong>
            <span>Vertical split</span>
          </div>
          <div className="textrix-pattern-card">
            <PatternThumb kind="or" width={80} height={54} />
            <strong>Disjunction · <code>A ∨ B</code></strong>
            <span>Diagonal split</span>
          </div>
          <div className="textrix-pattern-card">
            <PatternThumb kind="imp" width={80} height={54} />
            <strong>Implication · <code>A → B</code></strong>
            <span>Horizontal stack</span>
          </div>
        </div>
      </div>

      <div className="textrix-grammar-group">
        <p className="textrix-diagram-label">
          3. Recursive Nesting &amp; Stroke Weight <span>Thicker outer cuts show precedence without parentheses</span>
        </p>
        <div className="textrix-nesting-grid">
          <div className="textrix-pattern-card">
            <PatternThumb kind="nested1" width={104} height={70} />
            <code>(A ∧ B) → (A ∨ B)</code>
          </div>
          <div className="textrix-pattern-card">
            <PatternThumb kind="nested2" width={104} height={70} />
            <code>A ∨ (B ∨ (A ∧ B))</code>
          </div>
        </div>
      </div>
    </>
  );
}

const PROOF_LINES = [
  { num: '①', formula: 'A ∧ (B ∧ C)', rule: 'P (Premise)' },
  { num: '②', formula: 'A', rule: '1, ∧E₁' },
  { num: '③', formula: 'B ∧ C', rule: '1, ∧E₂' },
  { num: '④', formula: 'B', rule: '3, ∧E₁' },
  { num: '⑤', formula: 'C', rule: '3, ∧E₂' },
  { num: '⑥', formula: 'A ∧ B', rule: '2, 4, ∧I' },
  { num: '⑦', formula: '(A ∧ B) ∧ C', rule: '6, 5, ∧I', final: true },
];

function ProofTreeCompare() {
  const board = images['proof-board-example'];
  return (
    <div className="textrix-proof-compare">
      <div className="textrix-proof-panel">
        <p className="textrix-diagram-label">
          In-Game Node Graph <span>Conjunction elimination &amp; introduction nodes</span>
        </p>
        <a
          href={board.fullSrc}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open full-size image: In-game node graph proving A ∧ (B ∧ C) ⊢ (A ∧ B) ∧ C"
        >
          <img
            src={board.src}
            alt="In-game node graph proving conjunction associativity A ∧ (B ∧ C) ⊢ (A ∧ B) ∧ C"
            width={board.width}
            height={board.height}
            loading="lazy"
            decoding="async"
          />
        </a>
      </div>

      <div className="textrix-proof-panel">
        <p className="textrix-diagram-label">
          Formal Natural Deduction Proof <span>A ∧ (B ∧ C) ⊢ (A ∧ B) ∧ C</span>
        </p>
        <div className="textrix-line-proof" role="list" aria-label="Numbered natural deduction proof deriving (A ∧ B) ∧ C from premise A ∧ (B ∧ C)">
          {PROOF_LINES.map((line) => (
            <div
              key={line.num}
              role="listitem"
              className={`contents${line.final ? ' textrix-line-proof-final' : ''}`}
            >
              <span className="textrix-line-proof-num">{line.num}</span>
              <span className="textrix-line-proof-formula">{line.formula}</span>
              <span className="textrix-line-proof-rule">{line.rule}</span>
            </div>
          ))}
        </div>
        <p className="textrix-line-proof-key">
          Red = A · Blue = B · Green = C; P = premise, ∧E₁/∧E₂ = conjunction elimination, ∧I = conjunction introduction.
        </p>
      </div>
    </div>
  );
}

const LEVEL_CHAPTERS = [
  {
    chapter: 'Chapter I · Conjunction',
    rows: [
      { id: '1-1', formula: 'A ⊢ A', goal: 'Basic wiring interaction (premise → goal)', story: 'Nora joins the East End workshop and learns of the status divide with the Academy' },
      { id: '1-2', formula: 'A, B ⊢ A ∧ B', goal: 'Introduce conjunction introduction (∧I)', story: 'Leah teaches the basics and mentions the Academy ignores workshop fault logs' },
      { id: '1-3', formula: 'A ∧ B ⊢ A', goal: 'Introduce conjunction elimination (∧E)', story: 'No dialogue (focused single-rule practice)' },
      { id: '1-4', formula: 'A ∧ B ⊢ B ∧ A', goal: 'Combine ∧E and ∧I to swap order', story: 'Nora spots workshop weaves inside civic devices; Arthur credits Academy programs' },
      { id: '1-5', formula: 'A ∧ (B ∧ C) ⊢ (A ∧ B) ∧ C', goal: 'Read nested cuts across multiple nodes', story: 'Nora finds Arthur’s notebook and sees that both systems share the same structure' },
    ],
  },
  {
    chapter: 'Chapter II · Implication',
    rows: [
      { id: '2-1', formula: 'A, A → B ⊢ B', goal: 'Introduce implication elimination (→E)', story: 'Nora transcribes symbols and verifies they describe the same rules' },
      { id: '2-2', formula: '⊢ A → A', goal: 'Introduce implication introduction (→I) & scope', story: 'Leah explains temporary assumptions; Nora slips into Academy phrasing' },
      { id: '2-3', formula: 'A → B, B → C ⊢ A → C', goal: 'Chain →E inside an →I sub-proof', story: 'Arthur dismisses craft overlap as mere experience without formal definitions' },
      { id: '2-4', formula: '⊢ A → (B → A)', goal: 'Nested implications & multi-layer scope', story: 'A sparking loom prompts Leah to reveal her rejected humidity report' },
      { id: '2-5', formula: '(A ∧ B) → C ⊢ A → (B → C)', goal: 'Combine conjunction and nested implication', story: 'Nora questions why identical rules count as “knowledge” only in symbols' },
    ],
  },
  {
    chapter: 'Chapter III · Disjunction',
    rows: [
      { id: '3-1', formula: 'A ⊢ A ∨ B', goal: 'Introduce disjunction introduction (∨I)', story: 'New municipal automata orders arrive; Leah worries about damp weather' },
      { id: '3-2', formula: 'A ∨ B ⊢ B ∨ A', goal: 'Introduce disjunction elimination (∨E) & case splits', story: 'After heavy rain, automata read conflicting states; the Academy blames the workshop' },
      { id: '3-3', formula: '(A → C) ∧ (B → C) ⊢ (A ∨ B) → C', goal: 'Combine conjunction, implication, and disjunction', story: 'District-wide shutdowns trigger an audit; Leah produces her rejected log' },
    ],
  },
  {
    chapter: 'Chapter IV · Contradiction & Explosion',
    rows: [
      { id: '4-1', formula: '⊥ ⊢ A', goal: 'Introduce Principle of Explosion (⊥E)', story: 'Shutdown logs show every inference was legal—contradiction drove the chaos' },
      { id: '4-2', formula: 'A → B ⊢ (B → ⊥) → (A → ⊥)', goal: 'Negation as implication of ⊥ (contraposition)', story: 'Nora traces the root cause to the excluded humidity premise' },
      { id: '4-3', formula: 'A ∧ (A → ⊥) ⊢ B', goal: 'Contradiction triggering explosion (finale)', story: 'A live humidity re-test disproves the false premise and credits Leah in the archive' },
    ],
  },
];

function LevelTable() {
  return (
    <div className="textrix-table-wrap">
      <table className="textrix-level-table">
        <thead>
          <tr>
            <th>Level</th>
            <th>Puzzle (Logical Form)</th>
            <th>Design Goal</th>
            <th>Story Beat</th>
          </tr>
        </thead>
        <tbody>
          {LEVEL_CHAPTERS.map((group) => (
            <FragmentGroup key={group.chapter} group={group} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FragmentGroup({ group }) {
  return (
    <>
      <tr className="textrix-chapter-row">
        <td colSpan={4}>{group.chapter}</td>
      </tr>
      {group.rows.map((row) => (
        <tr key={row.id}>
          <td className="textrix-col-id">{row.id}</td>
          <td className="textrix-col-formula">{row.formula}</td>
          <td>{row.goal}</td>
          <td>{row.story}</td>
        </tr>
      ))}
    </>
  );
}

const diagrams = {
  'logic-primer': LogicPrimer,
  'pattern-grammar': PatternGrammar,
  'proof-tree-compare': ProofTreeCompare,
  'level-table': LevelTable,
};

export function TextrixDiagram({ block }) {
  const Diagram = diagrams[block.name];
  if (!Diagram) return null;
  if (block.name === 'level-table') {
    return (
      <figure className="study-figure textrix-diagram space-y-3" aria-label={block.alt}>
        <Diagram />
        {block.caption && <figcaption className="text-sm leading-6">{block.caption}</figcaption>}
      </figure>
    );
  }
  return (
    <figure className="study-figure textrix-diagram space-y-3" aria-label={block.alt}>
      <div className="textrix-diagram-canvas"><Diagram /></div>
      {block.caption && <figcaption className="text-sm leading-6">{block.caption}</figcaption>}
    </figure>
  );
}

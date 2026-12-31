import { scoreLevel } from "@/lib/seo/checks";

const marks = { good: ["✓", "Good"], warn: ["!", "Improve"], bad: ["✕", "Fix"] };

/** A color never stands alone: each level has its own mark and word. */
export const Level = ({ level }) => (
  <span className={`level ${level}`}>
    <i aria-hidden="true">{marks[level][0]}</i>
    {marks[level][1]}
  </span>
);

export const Score = ({ value, level = scoreLevel(value) }) => (
  <span className={`score ${level}`}>
    <i aria-hidden="true">{marks[level][0]}</i>
    {value}
    <span className="unseen"> out of 100</span>
  </span>
);

const order = { bad: 0, warn: 1, good: 2 };

export const CheckList = ({ checks }) => (
  <ul className="checks">
    {[...checks]
      .sort((a, b) => order[a.level] - order[b.level])
      .map((item) => (
        <li key={item.id}>
          <Level level={item.level} />
          <div>
            {item.label}
            {item.tip && <p className="hint">{item.tip}</p>}
          </div>
        </li>
      ))}
  </ul>
);

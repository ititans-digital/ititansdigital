/** @jsxImportSource @/lib/wording */
"use client";

import { useState } from "react";

const Slide = ({ label, shown, ...rest }) => (
  <label>
    <span>
      {label}
      <b>{shown}</b>
    </span>
    <input type="range" {...rest} />
  </label>
);

/** The average score after a number of new five-star reviews. */
export function StarMath() {
  const [score, setScore] = useState(42);
  const [count, setCount] = useState(15);
  const [more, setMore] = useState(20);
  const next = (score / 10) * count + 5 * more;
  const result = (next / (count + more)).toFixed(1);
  const change = (set) => (event) => set(Number(event.target.value));
  return (
    <div className="sv-math">
      <div>
        <Slide label="Your score now" shown={(score / 10).toFixed(1)} min="10" max="50" value={score} onChange={change(setScore)} />
        <Slide label="Reviews you have" shown={count} min="1" max="200" value={count} onChange={change(setCount)} />
        <Slide label="New five-star reviews" shown={more} min="0" max="100" value={more} onChange={change(setMore)} />
      </div>
      <p aria-live="polite">
        Your score would be
        <strong>{result}</strong>
        <span className="stars1" style={{ "--n": result / 5 }} aria-hidden="true">
          ★★★★★
        </span>
        <small>with {count + more} reviews, if every new one has five stars</small>
      </p>
    </div>
  );
}

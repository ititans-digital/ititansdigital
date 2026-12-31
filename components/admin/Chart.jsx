"use client";

import { useState } from "react";

const title = (word) => word[0].toUpperCase() + word.slice(1);

/** Page views (or another number) for each day: one color, one axis, the exact number on hover or focus, and a table. */
export function Chart({ days, names = ["views", "visits"] }) {
  const [at, setAt] = useState(null);
  const top = Math.max(4, ...days.map((day) => day.views));
  const step =
    [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000, 10000, 50000, 100000].find(
      (size) => size * 4 >= top,
    ) ?? top / 4;
  const max = step * 4;
  const shown = days[at];
  return (
    <div>
      <div className="chart" onMouseLeave={() => setAt(null)}>
        <div className="grid" aria-hidden="true">
          {[4, 3, 2, 1, 0].map((line) => (
            <span key={line}>
              <i>{(line * step).toLocaleString("en-US")}</i>
            </span>
          ))}
        </div>
        <div
          className="bars"
          role="img"
          aria-label={`${title(names[0])} from ${days[0]?.name} to ${days.at(-1)?.name}. The table below has every number.`}
        >
          {days.map((day, index) => (
            <div
              key={day.date}
              className={index === at ? "bar-slot on" : "bar-slot"}
              onMouseEnter={() => setAt(index)}
            >
              <i style={{ height: `${(day.views / max) * 100}%` }} />
            </div>
          ))}
        </div>
        {shown && (
          <p
            className="tip"
            style={{ left: `clamp(80px, ${((at + 0.5) / days.length) * 100}%, calc(100% - 80px))` }}
          >
            <strong>
              {shown.views.toLocaleString("en-US")} {names[0]}
            </strong>
            {shown.name}, {shown.visits.toLocaleString("en-US")} {names[1]}
          </p>
        )}
      </div>
      <p className="ends" aria-hidden="true">
        <span>{days[0].name}</span>
        <span>{days.at(-1).name}</span>
      </p>
      <details>
        <summary>See the numbers</summary>
        <table>
          <thead>
            <tr>
              <th scope="col">Day</th>
              <th scope="col">{title(names[0])}</th>
              <th scope="col">{title(names[1])}</th>
            </tr>
          </thead>
          <tbody>
            {[...days].reverse().map((day) => (
              <tr key={day.date}>
                <td>{day.name}</td>
                <td>{day.views}</td>
                <td>{day.visits}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}

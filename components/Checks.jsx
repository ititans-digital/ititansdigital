/** @jsxImportSource @/lib/wording */
"use client";

import { useEffect, useState } from "react";

export function Checks({ groups }) {
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);
  const [done, setDone] = useState([]);
  useEffect(() => {
    try {
      setDone(JSON.parse(localStorage.getItem("ititans-checklist") || "[]"));
    } catch {}
  }, []);
  const toggle = (title) => {
    const next = done.includes(title) ? done.filter((item) => item !== title) : [...done, title];
    setDone(next);
    try {
      localStorage.setItem("ititans-checklist", JSON.stringify(next));
    } catch {}
  };
  return (
    <>
      <div className="prog8" role="status">
        <strong>
          {done.length}
          {" of "}
          {total}
          {" done"}
        </strong>
        <div>
          {Array.from({ length: total }, (value, index) => (
            <i key={index} className={index < done.length ? "on" : ""} />
          ))}
        </div>
      </div>
      {groups.map((item, index) => (
        <section key={item.group} className={`act ${["found", "chosen", "booked"][index]} slim`}>
          <div className="wrap">
            <header>
              <h2>{item.group}</h2>
            </header>
            <div className="todo">
              {item.items.map(([title, why, how, time]) => (
                <label key={title} className={done.includes(title) ? "did" : ""}>
                  <input type="checkbox" checked={done.includes(title)} onChange={() => toggle(title)} />
                  <span>
                    <b>{title}</b>
                    <span className="why1">{why}</span>
                    <span>{how}</span>
                    <small>{time}</small>
                  </span>
                </label>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}

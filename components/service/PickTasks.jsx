/** @jsxImportSource @/lib/wording */
"use client";

import { useState } from "react";
import Link from "next/link";

const tasks = [
  "Answering the phone",
  "Replying to texts",
  "Sorting my email",
  "Writing quotes",
  "Sending invoices",
  "Asking people to pay",
  "Booking jobs",
  "Reminding customers",
  "Remembering everything",
];

/** Work to tick off, with a button that leads to a call. */
export function PickTasks() {
  const [picked, setPicked] = useState([]);
  const count = picked.length;
  const flip = (task) =>
    setPicked(picked.includes(task) ? picked.filter((item) => item !== task) : [...picked, task]);
  return (
    <div className="sv-pick">
      <div role="group" aria-label="Work you’d like to hand over">
        {tasks.map((task) => (
          <label key={task}>
            <input type="checkbox" checked={picked.includes(task)} onChange={() => flip(task)} />
            <span>{task}</span>
          </label>
        ))}
      </div>
      <p aria-live="polite">
        {count === 0 && "Nothing ticked yet."}
        {count === 1 && "One thing less to do. Tell us about it on a call, and we’ll give you a price."}
        {count > 1 && `${count} things less to do. Tell us about them on a call, and we’ll give you a price.`}
      </p>
      <Link href="/contact" className="btn solid">
        Get a quote
      </Link>
    </div>
  );
}

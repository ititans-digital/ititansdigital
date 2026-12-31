import { Fragment } from "react";
import Link from "next/link";
import { isReworded, say } from "@/lib/wording";

const attributes = ["aria-label", "aria-valuetext", "placeholder", "alt", "title"];

const sayAll = (children) =>
  typeof children === "string" ? say(children) : Array.isArray(children) ? children.map(sayAll) : children;

/** Changes the text of an element, and leaves components to do it for their own elements. */
export function reworded(type, props) {
  if (!isReworded() || !(typeof type === "string" || type === Fragment || type === Link)) return props;
  const next = { ...props };
  if ("children" in next) next.children = sayAll(next.children);
  for (const name of attributes) if (typeof next[name] === "string") next[name] = say(next[name]);
  return next;
}

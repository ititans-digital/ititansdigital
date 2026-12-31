import { Fragment, jsx as one, jsxs as many } from "react/jsx-runtime";
import { reworded } from "@/lib/wording/props";

export { Fragment };
export const jsx = (type, props, key) => one(type, reworded(type, props), key);
export const jsxs = (type, props, key) => many(type, reworded(type, props), key);

import { Fragment, jsxDEV as make } from "react/jsx-dev-runtime";
import { reworded } from "@/lib/wording/props";

export { Fragment };
export const jsxDEV = (type, props, ...rest) => make(type, reworded(type, props), ...rest);

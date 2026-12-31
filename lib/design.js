/** Look of the website: what can be chosen, and the CSS it turns into. */
export const design = {
  logo: "/logo-purple.png",
  logoLight: "/logo-white.png",
  logoWidth: 116,
  icon: "/favicon.png",
  appleIcon: "/apple-touch-icon.png",
  colors: {
    mainColor: "#480066",
    mainDark: "#2a003d",
    textColor: "#03031c",
    quietText: "#514b60",
    accent: "#6ec1e4",
    accentLight: "#a5dcf3",
    paleBlue: "#e3f3fa",
    palePurple: "#f4eff7",
    lines: "#d9cee1",
  },
  headFont: "bricolage",
  bodyFont: "figtree",
  buttonShape: "rounded",
  css: "",
};

const variables = {
  mainColor: "--purple",
  mainDark: "--purple-dark",
  textColor: "--ink",
  quietText: "--quiet",
  accent: "--sky",
  accentLight: "--sky-light",
  paleBlue: "--ice",
  palePurple: "--lilac",
  lines: "--line",
};

/** Fonts: id, name, what the browser uses, and the thinnest and thickest weight of the file in public/fonts. */
export const fonts = [
  ["bricolage", "Bricolage Grotesque (original headings)", '"Bricolage Grotesque Variable"'],
  ["figtree", "Figtree (original text)", '"Figtree Variable"'],
  ["inter", "Inter", '"Inter Site"', "100 900"],
  ["dm-sans", "DM Sans", '"DM Sans Site"', "100 1000"],
  ["manrope", "Manrope", '"Manrope Site"', "200 800"],
  ["montserrat", "Montserrat", '"Montserrat Site"', "100 900"],
  ["open-sans", "Open Sans", '"Open Sans Site"', "300 800"],
  ["outfit", "Outfit", '"Outfit Site"', "100 900"],
  ["plus-jakarta-sans", "Plus Jakarta Sans", '"Plus Jakarta Sans Site"', "200 800"],
  ["lora", "Lora (serif)", '"Lora Site"', "400 700"],
  ["playfair-display", "Playfair Display (serif)", '"Playfair Display Site"', "400 900"],
  ["roboto-slab", "Roboto Slab (serif)", '"Roboto Slab Site"', "100 900"],
  ["system", "The visitor’s own system font", "system-ui"],
];

export const buttonShapes = [
  ["rounded", "Slightly rounded (original)"],
  ["square", "Square"],
  ["pill", "Fully round"],
];
export const radius = { square: "0", pill: "99px" };

/** Pairs that must stay readable: [text, background, what it is]. White is always white. */
const pairs = [
  ["#ffffff", "mainColor", "White text on the main color"],
  ["#ffffff", "mainDark", "White text on the dark main color"],
  ["#ffffff", "textColor", "White text on the text color, used for dark sections"],
  ["textColor", "accent", "Text on accent buttons"],
  ["textColor", "paleBlue", "Text on the pale blue sections"],
  ["textColor", "palePurple", "Text on the pale purple sections"],
  ["quietText", "palePurple", "Quiet text on the pale purple sections"],
];

const light = (hex) => {
  const [r, g, b] = [1, 3, 5].map((at) => {
    const part = parseInt(hex.slice(at, at + 2), 16) / 255;
    return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const contrast = (one, other) => {
  const [low, high] = [light(one), light(other)].sort((a, b) => a - b);
  return (high + 0.05) / (low + 0.05);
};

/** Color pairs that are hard to read, in words. */
export const unreadable = (colors) =>
  pairs
    .map(([text, back, name]) => [contrast(colors[text] ?? text, colors[back]), name])
    .filter(([ratio]) => ratio < 4.5)
    .map(
      ([ratio, name]) =>
        `${name} is hard to read (${ratio.toFixed(1)}, it needs 4.5). Pick a stronger color.`,
    );

/** CSS that loads a font of this website, when it isn’t one that every page already has. */
export function fontFace(id) {
  const [, , family, weight] = fonts.find(([entry]) => entry === id) ?? fonts[0];
  return weight
    ? `@font-face{font-family:${family};src:url(/fonts/${id}.woff2) format("woff2");font-weight:${weight};font-display:swap}`
    : "";
}

export const fontFamily = (id) =>
  `${(fonts.find(([entry]) => entry === id) ?? fonts[0])[2]},system-ui,sans-serif`;

/** CSS for everything that differs from the original look. Empty when nothing was changed. */
export function designCss(chosen) {
  const vars = Object.entries(variables)
    .filter(([key]) => chosen.colors[key] !== design.colors[key])
    .map(([key, name]) => `${name}:${chosen.colors[key]}`);
  const faces = new Set();
  for (const [key, name] of [
    ["headFont", "--head"],
    ["bodyFont", "--body"],
  ]) {
    if (chosen[key] === design[key]) continue;
    vars.push(`${name}:${fontFamily(chosen[key])}`);
    faces.add(fontFace(chosen[key]));
  }
  return [
    ...faces,
    vars.length ? `:root{${vars.join(";")}}` : "",
    radius[chosen.buttonShape] ? `.btn{border-radius:${radius[chosen.buttonShape]}}` : "",
    chosen.css,
  ]
    .filter(Boolean)
    .join("\n");
}

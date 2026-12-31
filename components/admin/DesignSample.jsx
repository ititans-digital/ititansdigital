import { fontFace, fontFamily, radius } from "@/lib/design";

/** A small piece of the website in the chosen colors and fonts, before saving. */
export function DesignSample({ design }) {
  const { colors, headFont, bodyFont, buttonShape, logo } = design;
  const head = { fontFamily: fontFamily(headFont), fontWeight: 700, lineHeight: 1.1, margin: "0 0 8px" };
  const button = {
    display: "inline-block",
    padding: "10px 18px",
    fontWeight: 700,
    borderRadius: radius[buttonShape] ?? "8px",
    background: colors.accent,
    color: colors.textColor,
  };
  return (
    <div className="design-sample" aria-hidden="true" style={{ fontFamily: fontFamily(bodyFont) }}>
      <style>{fontFace(headFont) + fontFace(bodyFont)}</style>
      <div style={{ background: "#fff" }}>
        <img src={logo} alt="" style={{ width: Math.min(200, Math.max(60, design.logoWidth || 116)) }} />
      </div>
      <div style={{ background: colors.mainColor, color: "#fff" }}>
        <p style={{ ...head, fontSize: 28 }}>How your headings look</p>
        <p>This is how your text looks on the main color.</p>
        <span style={button}>A button</span>
      </div>
      <div style={{ background: colors.palePurple, color: colors.textColor }}>
        <p style={{ ...head, fontSize: 22 }}>A pale section</p>
        <p style={{ color: colors.quietText }}>Quiet text under a heading.</p>
        <span style={{ ...button, background: colors.mainColor, color: "#fff" }}>Main button</span>
      </div>
    </div>
  );
}

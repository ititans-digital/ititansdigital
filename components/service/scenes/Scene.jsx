/** @jsxImportSource @/lib/wording */
import { Icon } from "@/components/Phone";

/**
 * The picture of one service: at the top of its page and on the Services page. It grows with the space it gets,
 * so everything inside is measured in em: 56 wide and 48 high. `back` fills all of the space behind it.
 */
export const Scene = ({ name, label, back, children }) => (
  <div className={`sc sc-${name}`} role="img" aria-label={label}>
    {back && <div className="sc-back">{back}</div>}
    <div className="sc-in">{children}</div>
  </div>
);

export const I = ({ n, s = 2.6, fill }) => <Icon n={n} s={`${s}em`} fill={fill} />;

/** A picture from /public, such as “house” for mock-house.webp. It is there when the page opens. */
export const Shot = ({ n, at }) => (
  <img src={`/mock-${n}.webp`} alt="" decoding="async" style={at ? { objectPosition: at } : undefined} />
);

/** The made-up business: logo, name and a line below. */
export const Who = ({ children }) => (
  <div className="sc-who">
    <i className="sc-yc">YC</i>
    <p>
      <b>Your Company</b>
      {children}
    </p>
  </div>
);

export const Stars = () => <span className="sc-stars">★★★★★</span>;

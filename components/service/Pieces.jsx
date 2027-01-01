/** Small pieces of the drawings on service pages, for the server and the browser. */

/** An example picture from /public, such as “house” for mock-house.webp. */
export const Pic = ({ n, at }) => (
  <img
    src={`/mock-${n}.webp`}
    alt=""
    loading="lazy"
    decoding="async"
    style={at ? { objectPosition: at } : undefined}
  />
);

/** The logo of the made-up business. */
export const Logo = () => <i className="sv-logo">YC</i>;

/** @jsxImportSource @/lib/wording */
import { Icon, Phone } from "@/components/Phone";
import { Band, Logo, exampleNote } from "@/components/service/Band";

/** One question with an answer we’d never post, and one we would. */
const Thread = () => (
  <Band
    tone="tint"
    title="Two ways to answer a question"
    lead="People can smell an ad. A straight answer gets remembered."
    note={exampleNote}
  >
    <div className="sv-thread">
      <div className="post2">
        <small>Posted in a local group</small>
        <h3>Is it worth fixing a 12-year-old water heater?</h3>
        <p>It’s leaking from the bottom and the quote seems high.</p>
      </div>
      <div className="reply1 never">
        <p className="by1">
          <i className="face1">?</i>
          <span>
            <strong>happy_customer_82</strong>
          </span>
        </p>
        <p>Omg just call Your Company!!! They are THE BEST in town, trust me!!!</p>
        <b>We never do this</b>
      </div>
      <div className="reply1 ours">
        <p className="by1">
          <Logo />
          <span>
            <strong>Your Company</strong>
            <small>Local plumber</small>
          </span>
        </p>
        <p>
          We’re a plumbing company, so weigh this as you like. A leak at the bottom means the tank itself is gone.
          Past ten years, put the money toward a new one.
        </p>
        <b>This is what we post</b>
      </div>
    </div>
  </Band>
);

const Where = () => (
  <Band tone="purple" title="Two places, two ways to talk" note="Example screens with a made-up business.">
    <div className="sv-where">
      <div>
        <h3>Reddit</h3>
        <p>Longer answers to real questions. People find them for years, also through Google.</p>
      </div>
      <div className="phones1">
        <Phone id="reddit" />
        <Phone id="x" />
      </div>
      <div>
        <h3>X</h3>
        <p>Short tips at the right moment, like the night before a freeze.</p>
      </div>
    </div>
  </Band>
);

const Seasons = () => (
  <Band title="There’s always something useful to say" lead="Tips that fit the season. These are for a plumber.">
    <ul className="sv-seasons">
      {[
        ["winter", "Winter", "Freeze tonight? Let your taps drip."],
        ["spring", "Spring", "Test your sump pump before the storms."],
        ["summer", "Summer", "Going away? Shut off the water first."],
        ["fall", "Fall", "Take the garden hose off before it freezes."],
      ].map(([kind, name, tip]) => (
        <li key={kind} className={kind}>
          <h3>{name}</h3>
          <p>
            <Icon n="chat" s={22} />
            {tip}
          </p>
        </li>
      ))}
    </ul>
  </Band>
);

export const reddit = [Thread, Where, Seasons];

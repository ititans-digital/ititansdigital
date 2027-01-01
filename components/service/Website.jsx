/** @jsxImportSource @/lib/wording */
import { Icon, Phone } from "@/components/Phone";
import { Band, exampleNote } from "@/components/service/Band";
import { BeforeAfter } from "@/components/service/BeforeAfter";

const Slide = () => (
  <Band
    tone="tint"
    title="Same company. Which one would you call?"
    lead="Drag the line to see an old website turn into a new one."
    note={exampleNote}
  >
    <BeforeAfter />
  </Band>
);

/** A phone with the four things visitors look for around it. */
const Seconds = () => (
  <Band
    title="Four questions your site must answer fast"
    lead="People decide in seconds. If they can’t find the answer, they go back to Google."
    note={exampleNote}
  >
    <div className="sv-around">
      <ul>
        <li>
          <h3>Who are you?</h3>
          <p>Your name and logo are the first thing they see.</p>
        </li>
        <li>
          <h3>Can I trust you?</h3>
          <p>Your stars and real reviews sit right at the top.</p>
        </li>
      </ul>
      <Phone id="website" />
      <ul>
        <li>
          <h3>How do I reach you?</h3>
          <p>One tap to call, on every page.</p>
        </li>
        <li>
          <h3>Do you do this job?</h3>
          <p>Every service is there, with a photo of the work.</p>
        </li>
      </ul>
    </div>
  </Band>
);

const Frame = ({ kind }) => (
  <div className={`sv-frame f-${kind}`} aria-hidden="true">
    <p>
      <i />
      <i />
      <i />
    </p>
    <div>
      <span className="top2" />
      <span className="line2" />
      <span className="line2 short" />
      <span className="btn2" />
      <span className="box2" />
      <span className="box2" />
      <span className="box2" />
    </div>
  </div>
);

/** A page that gets more finished with every step. */
const Build = () => (
  <Band tone="night" title="Watch it come together" lead="You see it at every step, so there are no surprises at the end.">
    <ol className="sv-build">
      {[
        ["plan", "The plan", "We agree on the pages, and on a date."],
        ["words", "The words", "We write them with you, in plain English."],
        ["look", "The design", "Phones first. Then computers."],
        ["live", "Live", "We switch it on, and keep it fast and safe."],
      ].map(([kind, title, text]) => (
        <li key={kind}>
          <Frame kind={kind} />
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  </Band>
);

const Yours = () => (
  <Band tone="lilac" title="It’s yours, even if you leave">
    <ul className="sv-keys">
      {[
        ["web", "The website", "You own it from the day it goes live."],
        ["doc", "The words and photos", "Everything we make for your site stays with you."],
        ["lock", "The login", "It’s WordPress. Change things yourself, or ask us to."],
      ].map(([icon, title, text]) => (
        <li key={title}>
          <i>
            <Icon n={icon} s={30} />
          </i>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  </Band>
);

export const website = [Slide, Seconds, Build, Yours];

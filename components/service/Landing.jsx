/** @jsxImportSource @/lib/wording */
import { Icon } from "@/components/Phone";
import { Band } from "@/components/service/Band";

/** One ad, and two pages it could lead to. */
const Echo = () => (
  <Band
    tone="tint"
    title="They tap an ad. Then what?"
    lead="People leave when the page doesn’t talk about the thing they tapped."
    note="Example with a made-up business."
  >
    <div className="sv-echo">
      <div className="from">
        <small>Sponsored</small>
        <strong>
          <mark>New water heater</mark>, <mark>installed this week</mark>
        </strong>
        <p>Your Company. Clear price before we start.</p>
      </div>
      <div className="to bad">
        <p className="sv-tab">Your homepage</p>
        <strong>Welcome to Your Company</strong>
        <p>Plumbing, heating, drains, remodels and more since day one.</p>
        <q>“Where’s the water heater?”</q>
      </div>
      <div className="to good">
        <p className="sv-tab">A landing page</p>
        <strong>
          Your <mark>new water heater</mark>, <mark>installed this week</mark>
        </strong>
        <p>See the price, pick a day, done.</p>
        <q>“That’s the one. I’ll call.”</q>
      </div>
    </div>
  </Band>
);

const Exits = () => (
  <Band
    tone="purple"
    title="Fourteen doors, or one"
    lead="Every extra link is a way out. A landing page only asks one thing."
  >
    <div className="sv-exits" aria-hidden="true">
      <div className="many">
        <p>
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <i key={item} />
          ))}
        </p>
        <span />
        <p className="boxes">
          {[1, 2, 3, 4].map((item) => (
            <i key={item} />
          ))}
        </p>
        <p>
          {[1, 2, 3, 4].map((item) => (
            <i key={item} />
          ))}
        </p>
      </div>
      <div className="one">
        <span />
        <span className="short" />
        <i>Get a free quote</i>
        <small />
        <small />
      </div>
    </div>
    <div className="sv-exits say">
      <div>
        <h3>Homepage</h3>
        <p>Good for people who want to look around. It tells them everything about you.</p>
      </div>
      <div>
        <h3>Landing page</h3>
        <p>Good for people who tapped an ad. It gets them to call about that one job.</p>
      </div>
    </div>
  </Band>
);

const Test = () => (
  <Band
    title="We don’t guess. We count."
    lead="Half your visitors see A, half see B. The page with more calls stays."
    note="Example numbers. Yours will be different."
  >
    <div className="sv-ab">
      {[
        ["A", "Contact us today", 4],
        ["B", "See your price in two minutes", 9, "won"],
      ].map(([name, line, calls, won]) => (
        <div key={name} className={won}>
          <b>{name}</b>
          <p className="head3">{line}</p>
          <p className="dots" aria-hidden="true">
            {Array.from({ length: calls }, (_, index) => (
              <Icon key={index} n="phone" s={22} />
            ))}
          </p>
          <p>
            <strong>{calls}</strong>
            {" calls"}
          </p>
          {won && <span>This one stays</span>}
        </div>
      ))}
    </div>
  </Band>
);

export const landing = [Echo, Exits, Test];

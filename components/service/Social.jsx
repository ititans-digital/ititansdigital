/** @jsxImportSource @/lib/wording */
import { Icon, Phone } from "@/components/Phone";
import { Band, Logo, Pic, exampleNote } from "@/components/service/Band";

/** The posts of one example month, by day. */
const posts = {
  2: ["job", "new", "50% 40%"],
  5: ["tip"],
  9: ["team", "house", "90% 75%"],
  12: ["review"],
  15: ["job", "sink", "60% 50%"],
  19: ["tip"],
  22: ["job", "house", "40% 40%"],
  25: ["review"],
  27: ["team", "desk", "30% 50%"],
};
const names = { job: "A job you did", team: "Your team", review: "A review", tip: "A tip" };

const Month = () => (
  <Band
    tone="tint"
    title="A whole month, planned before it starts"
    lead="You look at it once, change what you like, and say yes."
    note="An example month. We agree with you on how often to post."
  >
    <div className="sv-month">
      <p className="days1" aria-hidden="true">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
          <span key={day}>{day}</span>
        ))}
      </p>
      <ol>
        {Array.from({ length: 28 }, (_, index) => {
          const [kind, pic, at] = posts[index + 1] ?? [];
          return (
            <li key={index} className={kind}>
              <small>{index + 1}</small>
              {pic && <Pic n={pic} at={at} />}
              {kind === "review" && <b aria-hidden="true">★★★★★</b>}
              {kind === "tip" && <Icon n="chat" s={26} />}
              {kind && <span className="sv-hide">{names[kind]}</span>}
            </li>
          );
        })}
      </ol>
      <p className="key1">
        {Object.entries(names).map(([kind, name]) => (
          <span key={kind} className={kind}>
            {name}
          </span>
        ))}
      </p>
    </div>
  </Band>
);

const Send = () => (
  <Band title="You send a photo. We make the post." note={exampleNote}>
    <div className="sv-send">
      <div className="you1">
        <h3>You, from the job</h3>
        <div className="bub">
          <span>
            <Pic n="old" at="50% 60%" />
            <Pic n="new" at="50% 60%" />
          </span>
          <p>Old one out, new one in. Customer’s happy.</p>
        </div>
        <p>That’s it. Back to work.</p>
      </div>
      <i className="arrow1" aria-hidden="true">
        <Icon n="next" s={30} />
      </i>
      <div className="we1">
        <h3>Us, a little later</h3>
        <div className="sv-crop">
          <Phone id="instagram" />
        </div>
      </div>
    </div>
  </Band>
);

/** What people find when they look a company up: nothing new, or a busy page. */
const LookedUp = () => (
  <Band tone="purple" title="People look you up before they call" note={exampleNote}>
    <div className="sv-looked">
      <div className="quiet1">
        <p className="by1">
          <Logo />
          <span>
            <strong>yourcompany</strong>
            <small>Last post: two years ago</small>
          </span>
        </p>
        <div className="grid1" aria-hidden="true">
          <Pic n="sink" />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <q>“Are they still in business?”</q>
      </div>
      <div className="busy1">
        <p className="by1">
          <Logo />
          <span>
            <strong>yourcompany</strong>
            <small>Last post: yesterday</small>
          </span>
        </p>
        <div className="grid1" aria-hidden="true">
          <Pic n="new" at="50% 40%" />
          <Pic n="house" at="60% 60%" />
          <Pic n="sink" at="60% 50%" />
          <Pic n="old" at="50% 60%" />
          <Pic n="house" at="90% 78%" />
          <Pic n="desk" at="40% 50%" />
        </div>
        <q>“They just did one like mine.”</q>
      </div>
    </div>
  </Band>
);

export const social = [Month, Send, LookedUp];

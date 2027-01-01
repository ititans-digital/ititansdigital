/** @jsxImportSource @/lib/wording */
import { I, Scene, Shot, Stars, Who } from "@/components/service/scenes/Scene";

/** The same website on a computer and on a phone. */
export const WebsiteScene = () => (
  <Scene name="site" label="Example: a website on a computer and on a phone, with a call button on both">
    <div className="sc-laptop">
      <div>
        <Shot n="house" />
        <p className="sc-big">Fixed right. Today.</p>
        <p className="sc-rate">
          4.9 <Stars /> 128 reviews
        </p>
        <p className="sc-call">
          <I n="phone" s={1.1} /> (555) 010-0142
        </p>
      </div>
      <i />
    </div>
    <div className="sc-mobile">
      <Shot n="house" at="78% 50%" />
      <p className="sc-big">Fixed right. Today.</p>
      <p className="sc-call">
        <I n="phone" s={1.1} /> Tap to call
      </p>
    </div>
  </Scene>
);

/** One page, one offer, one button. */
export const LandingScene = () => (
  <Scene name="one" label="Example: a page with one offer and one button, and a new request coming in">
    <div className="sc-card sc-sheet">
      <Shot n="new" at="50% 40%" />
      <div>
        <p className="sc-big">A new water heater, installed this week</p>
        <p className="sc-yes">
          <I n="tick" s={1.3} /> Clear price first
        </p>
        <p className="sc-yes">
          <I n="tick" s={1.3} /> Old one taken away
        </p>
        <p className="sc-go">
          Get my free quote
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 2l14 11-6 1 3.500 6.500-3 1.500L10 15.500 5.500 20z" />
          </svg>
        </p>
      </div>
    </div>
    <p className="sc-pop">
      <I n="bell" s={1.3} /> New request from Sam
    </p>
  </Scene>
);

/** Three posts from one week of work. */
export const SocialScene = () => (
  <Scene name="fan" label="Example: three posts with a finished job, a review and your van">
    <div className="sc-card sc-snap">
      <Shot n="house" at="85% 50%" />
      <p>On our way</p>
    </div>
    <div className="sc-card sc-snap">
      <p className="sc-quote">
        <Stars />
        “They even cleaned up after the job.”
      </p>
      <p>Thank you, Lee</p>
    </div>
    <div className="sc-card sc-snap">
      <div>
        <Shot n="old" />
        <Shot n="new" />
      </div>
      <p>
        Before and after
        <span>
          <I n="heart" s={1.2} fill /> 214
        </span>
      </p>
    </div>
  </Scene>
);

/** A question from a stranger, and a straight answer with your name on it. */
export const RedditScene = () => (
  <Scene name="talk" label="Example: a question in a local group and an honest answer from your business">
    <div className="sc-card sc-q">
      <p className="sc-votes">
        <I n="up" s={1.1} /> 86
      </p>
      <p>Fix my old water heater, or buy a new one?</p>
    </div>
    <div className="sc-card sc-a">
      <Who>
        <span>Local plumber</span>
      </Who>
      <p>If it leaks from the bottom, save your money for a new one.</p>
    </div>
    <p className="sc-pop">“Straight answer. Thanks!”</p>
  </Scene>
);

/** Three videos a week, one short recording. */
export const AiVideoScene = () => (
  <Scene name="reel" label="Example: three short videos, ready for Monday, Wednesday and Friday">
    {[
      ["Mon", "old", "Three signs it’s about to go"],
      ["Wed", "sink", "Slow drain? Try this first"],
      ["Fri", "new", "What a new one costs"],
    ].map(([day, pic, title]) => (
      <div key={day} className="sc-clip">
        <Shot n={pic} />
        <b>{day}</b>
        <i>
          <I n="play" s={3.4} fill />
        </i>
        <p>{title}</p>
      </div>
    ))}
    <p className="sc-pop">
      <I n="tick" s={1.3} /> You said OK to all three
    </p>
  </Scene>
);

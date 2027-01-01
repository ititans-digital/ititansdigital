/** @jsxImportSource @/lib/wording */
import { I, Scene, Shot, Stars, Who } from "@/components/service/scenes/Scene";

const Ask = ({ children }) => (
  <p className="sc-ask">
    <I n="search" /> <span>{children}</span>
  </p>
);

/** First on Google, and the phone rings. */
export const LocalAdsScene = () => (
  <Scene name="lsa" label="Example: your business at the top of Google, and a customer calling">
    <div className="sc-card sc-page">
      <Ask>plumber near me</Ask>
      <div className="sc-first">
        <Shot n="house" />
        <small>Sponsored</small>
        <Who>
          <span>
            4.9 <Stars /> (128)
          </span>
        </Who>
        <p className="sc-blue">
          <I n="phone" s={1.1} /> Call
        </p>
      </div>
      <i className="sc-line" />
      <i className="sc-line sc-short" />
    </div>
    <p className="sc-pop sc-green">
      <I n="phone" s={1.3} fill /> A customer is calling
    </p>
  </Scene>
);

/** The pin people see first. */
export const ProfileScene = () => (
  <Scene name="gbp" label="Example: your business on Google Maps" back={<Shot n="map-a" />}>
    <i className="sc-dot sc-d1" />
    <i className="sc-dot sc-d2" />
    <i className="sc-dot sc-d3" />
    <b className="sc-pin">
      <span>YC</span>
    </b>
    <div className="sc-card sc-place">
      <Who>
        <span>
          4.9 <Stars /> (128)
        </span>
      </Who>
      <p className="sc-open">
        <b>Open now</b> until 8 PM
      </p>
      <ul>
        <li>
          <I n="phone" s={1.4} /> Call
        </li>
        <li>
          <I n="go" s={1.4} /> Directions
        </li>
        <li>
          <I n="web" s={1.4} /> Website
        </li>
      </ul>
    </div>
  </Scene>
);

/** Turn up the jobs you want. */
export const SearchAdsScene = () => (
  <Scene name="mix" label="Example: more of the jobs you want, fewer of the ones you don’t">
    <div className="sc-card sc-desk">
      <p className="sc-h">What do you want more of?</p>
      <ul>
        {[
          ["New installs", 92],
          ["Repipes", 70],
          ["Small repairs", 26],
          ["Job seekers", 4],
        ].map(([job, level]) => (
          <li key={job} style={{ "--at": level / 100 }} className={level < 50 ? "sc-low" : ""}>
            <span>
              <i />
            </span>
            {job}
          </li>
        ))}
      </ul>
    </div>
  </Scene>
);

/** One good page, found by Google and by AI. Nobody pays for the click. */
export const SeoScene = () => (
  <Scene name="seo" label="Example: your page found on Google and named as the source by an AI assistant">
    <div className="sc-card sc-hit">
      <Ask>what does a new water heater cost?</Ask>
      <small>yourcompany.com</small>
      <p className="sc-link">What a new water heater costs in your town</p>
      <p className="sc-tag sc-ok">
        <I n="tick" s={1.3} /> You don’t pay for this click
      </p>
    </div>
    <div className="sc-card sc-ai">
      <small>AI assistant</small>
      <p>Most of the price is the tank and the work.</p>
      <p className="sc-tag">
        <I n="web" s={1.2} /> Source: yourcompany.com
      </p>
    </div>
  </Scene>
);

/** The same place on a phone and on a computer. */
export const MapsScene = () => (
  <Scene name="two" label="Example: your business on Bing Maps on a computer and on Apple Maps on an iPhone">
    <div className="sc-laptop">
      <div>
        <Shot n="map-a" at="50% 30%" />
        <b className="sc-pin">
      <span>YC</span>
    </b>
        <p className="sc-name">Bing Maps</p>
      </div>
      <i />
    </div>
    <div className="sc-mobile">
      <Shot n="map-b" at="40% 50%" />
      <b className="sc-pin">
      <span>YC</span>
    </b>
      <p className="sc-name">Apple Maps</p>
    </div>
  </Scene>
);

/** Somebody types a question, and your ad is there. */
export const ChatAdsScene = () => (
  <Scene name="gpt" label="Example: a question typed into ChatGPT, and your ad below the answer">
    <div className="sc-card sc-type">
      <p>
        My water heater is dripping. What now?
        <i />
      </p>
      <b>
        <I n="up" s={2.8} />
      </b>
    </div>
    <div className="sc-card sc-ad">
      <small>Sponsored</small>
      <div>
        <Shot n="new" at="50% 30%" />
        <p>
          <b>Leaking water heater?</b>
          Your Company can come today.
        </p>
      </div>
    </div>
  </Scene>
);

/** Between the birthday and the school fair. */
export const MetaAdsScene = () => (
  <Scene name="feed" label="Example: your ad between the posts of friends">
    <div className="sc-card sc-post sc-far">
      <p>
        <i>AK</i> <b>Ana</b> Look who turned six!
      </p>
    </div>
    <div className="sc-card sc-post">
      <Who>
        <span>Sponsored</span>
      </Who>
      <Shot n="sink" at="50% 60%" />
      <p className="sc-offer">
        <b>Is your sink slow?</b>
        <span>Get a quote</span>
      </p>
    </div>
    <div className="sc-card sc-post sc-far">
      <p>
        <i>LB</i> <b>Lee</b> School fair on Saturday
      </p>
    </div>
  </Scene>
);

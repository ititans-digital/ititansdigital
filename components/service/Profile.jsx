/** @jsxImportSource @/lib/wording */
import { Icon } from "@/components/Phone";
import { Band, Logo, Pic, exampleNote } from "@/components/service/Band";

const facts = [
  ["Hours", "Open now, closes 8 PM"],
  ["Services", "Water heaters, leaks, drains"],
  ["Area", "Your town and three more"],
  ["Website", "yourcompany.com"],
];

const Listing = ({ full }) => (
  <div className={`sv-listing ${full ? "full" : ""}`}>
    <p className="sv-tab">{full ? "When we’re done" : "How many profiles look"}</p>
    {full ? (
      <div className="sv-shots">
        <Pic n="house" at="70% 60%" />
        <Pic n="new" at="50% 40%" />
        <Pic n="sink" at="60% 50%" />
      </div>
    ) : (
      <p className="sv-blank">No photos yet</p>
    )}
    <div className="sv-name">
      <Logo />
      <div>
        <strong>Your Company</strong>
        <span>
          4.9 <b>★★★★★</b> (128)
        </span>
      </div>
    </div>
    <dl>
      {facts.map(([name, value]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{full ? value : "Not added"}</dd>
        </div>
      ))}
    </dl>
    <p className="sv-pills">
      <span>
        <Icon n="phone" s={16} /> Call
      </span>
      {full && (
        <>
          <span>
            <Icon n="go" s={16} /> Directions
          </span>
          <span>
            <Icon n="web" s={16} /> Website
          </span>
        </>
      )}
    </p>
  </div>
);

const Listings = () => (
  <Band
    tone="ice"
    title="Half a profile loses to a full one"
    lead="Same company, same reviews. Which one would you call?"
    note={exampleNote}
  >
    <div className="sv-listings">
      <Listing />
      <Listing full />
    </div>
  </Band>
);

/** A map with the customer in the middle of rings, and the three things Google looks at. */
const Rank = () => (
  <Band
    title="How Google picks who shows on the map"
    note="From Google’s own help pages, January 2027. You can’t pay Google for a better spot on the map."
  >
    <div className="sv-rank">
      <div className="sv-map" role="img" aria-label="A map with a customer in the middle and three companies around">
        <Pic n="map-a" />
        <i className="ring r1" />
        <i className="ring r2" />
        <i className="ring r3" />
        <span className="me1">Customer</span>
        <span className="pin1 you">Your Company</span>
        <span className="pin1 p2">2 mi</span>
        <span className="pin1 p3">9 mi</span>
      </div>
      <ol>
        <li>
          <h3>Do you fit?</h3>
          <p>Google compares your profile with what people search for. So we list every service you do.</p>
        </li>
        <li>
          <h3>Are you close?</h3>
          <p>Google looks at how far you are from the customer. We set the area where you really work.</p>
        </li>
        <li>
          <h3>Are you known?</h3>
          <p>Reviews count here, and so do websites that link to yours. This one grows with time.</p>
        </li>
      </ol>
    </div>
  </Band>
);

/** What can happen to a listing, and what we do about it. */
const Watch = () => (
  <Band
    tone="night"
    title="We keep an eye on it, so you don’t have to"
    lead="A profile is never finished. Things happen, and we deal with them."
  >
    <ul className="sv-feed">
      {[
        ["bell", "Someone tells Google you’ve closed for good", "We turn it down."],
        ["pin", "A fake company shows up at your address", "We report it to Google."],
        ["cal", "A holiday is coming up", "We set your special hours."],
        ["heart", "You finish a job you’re proud of", "We add the photos and post it."],
      ].map(([icon, event, reply]) => (
        <li key={event}>
          <i>
            <Icon n={icon} s={24} />
          </i>
          <p>{event}</p>
          <strong>{reply}</strong>
        </li>
      ))}
    </ul>
  </Band>
);

export const profile = [Listings, Rank, Watch];

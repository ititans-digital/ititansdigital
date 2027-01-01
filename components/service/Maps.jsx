/** @jsxImportSource @/lib/wording */
import { Icon, Phone } from "@/components/Phone";
import { Band } from "@/components/service/Band";
import { MapMatch } from "@/components/service/MapMatch";

const Match = () => (
  <Band
    title="The same details on every map"
    lead="One old phone number is enough to lose a customer."
    note="Example with a made-up business."
  >
    <MapMatch />
  </Band>
);

const Devices = () => (
  <Band tone="ice" title="Who looks where" note="Example screens with a made-up business.">
    <div className="sv-devices">
      <div className="apple">
        <div>
          <h3>On an iPhone</h3>
          <p>Apple Maps is already on it, so that’s where a lot of people look first.</p>
          <ul>
            <li>Directions to your door</li>
            <li>One tap to call you</li>
            <li>Your photos and hours</li>
          </ul>
        </div>
        <Phone id="apple" />
      </div>
      <div className="bing">
        <div>
          <h3>On a Windows computer</h3>
          <p>Bing comes with many Windows computers, like the one on the desk at work.</p>
          <ul>
            <li>People who search at work</li>
            <li>People who never changed their browser</li>
            <li>Anyone who opens Bing Maps</li>
          </ul>
        </div>
        <Phone id="bing" />
      </div>
    </div>
  </Band>
);

/** A short story in four pictures. */
const Lost = () => (
  <Band tone="night" title="How a wrong detail loses a customer" lead="You’d never know it happened.">
    <ol className="sv-comic">
      {[
        ["search", "Saturday, 10:02", "Ana needs a locksmith. She opens the map on her iPhone."],
        ["clock", "10:03", "It says you’re closed on Saturdays. You’re not. The hours are old."],
        ["next", "10:03", "She scrolls to the next one."],
        ["phone", "10:04", "Somebody else’s phone rings."],
      ].map(([icon, time, text]) => (
        <li key={text}>
          <i>
            <Icon n={icon} s={44} />
          </i>
          <small>{time}</small>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  </Band>
);

export const maps = [Match, Devices, Lost];

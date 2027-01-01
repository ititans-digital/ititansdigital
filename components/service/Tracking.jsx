/** @jsxImportSource @/lib/wording */
import { Icon, Phone } from "@/components/Phone";
import { Band, exampleNote } from "@/components/service/Band";

/** Four numbers that all ring one phone. */
const Lines = () => (
  <Band tone="tint" title="Every ad gets its own number. They all ring you." lead="Nothing changes for you or your customers. But now we know which ad made them call." note={exampleNote}>
    <div className="sv-lines">
      <ul>
        {[
          ["Google ad", "(555) 010-0151"],
          ["Google Maps", "(555) 010-0152"],
          ["Your website", "(555) 010-0153"],
          ["Facebook ad", "(555) 010-0154"],
        ].map(([from, number]) => (
          <li key={from}>
            <strong>{from}</strong>
            <span>{number}</span>
          </li>
        ))}
      </ul>
      <div className="sv-crop">
        <Phone id="ring" />
      </div>
    </div>
  </Band>
);

const TwoAds = () => (
  <Band title="Same money. Which ad do you keep?" lead="Without tracking, both ads just look like “advertising”." note="Example numbers. Yours will be different.">
    <div className="sv-two">
      {[
        ["Ad one", 4, "$125"],
        ["Ad two", 11, "$45", "keep"],
      ].map(([name, calls, cost, keep]) => (
        <div key={name} className={keep}>
          <h3>{name}</h3>
          <p>
            <small>You spent</small>
            <strong>$500</strong>
          </p>
          <p>
            <small>It brought</small>
            <strong>
              {calls}
              {" calls"}
            </strong>
          </p>
          <p className="big5">
            <small>Each call cost</small>
            <strong>{cost}</strong>
          </p>
          <b>{keep ? "Spend more here" : "Stop this one"}</b>
        </div>
      ))}
    </div>
  </Band>
);

const calls = [
  ["9:12", "Asks for a quote on a new fence", "New call"],
  ["9:40", "Wants to sell you a printer", "", "Spam"],
  ["11:05", "The fence customer again, with a question", "", "Same person"],
  ["1:30", "Gate won’t close. Can you come?", "New call"],
  ["2:15", "Looking for the pizza place", "", "Wrong number"],
  ["4:48", "Fills in the form on your website", "New call"],
];

const Log = () => (
  <Band tone="night" title="Six calls. Three count." lead="We promise you new calls, so we’re strict about what a new call is." note={exampleNote}>
    <ol className="sv-log">
      {calls.map(([time, text, good, bad]) => (
        <li key={time} className={good ? "good1" : ""}>
          <time>{time}</time>
          <p>{text}</p>
          <b>{good || bad}</b>
        </li>
      ))}
    </ol>
    <p className="sv-total">
      <Icon n="phone" s={28} />
      <span>New calls today</span>
      <strong>3</strong>
    </p>
  </Band>
);

export const callTracking = [Lines, TwoAds, Log];

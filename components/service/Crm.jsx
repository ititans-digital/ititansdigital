/** @jsxImportSource @/lib/wording */
import { Icon } from "@/components/Phone";
import { Band, exampleNote } from "@/components/service/Band";

const Notes = () => (
  <Band tone="accent" title="Where are your customers right now?" lead="On a note, in a text, or in your head. Until one falls behind the seat of the truck.">
    <ul className="sv-notes">
      {["Call Sam back!!", "Ana, quote for the repipe? Ask her again", "555 010 01… 4? 7?", "Lee wants Friday. Or was it Thursday", "WHO is Jo", "Tom still has to pay"].map(
        (note) => (
          <li key={note}>{note}</li>
        ),
      )}
    </ul>
  </Band>
);

const people = [
  ["Sam R.", "Called you", "New", "n"],
  ["Ana P.", "Website form", "Quoted", "q"],
  ["Lee K.", "Google ad", "Booked", "b"],
  ["Jo M.", "Facebook message", "New", "n"],
];

/** Every way people reach a company, going into one list. */
const Inflow = () => (
  <Band title="Everyone who contacts you lands here" note={exampleNote}>
    <div className="sv-inflow">
      <ul className="from1">
        {[
          ["phone", "Phone calls"],
          ["chat", "Texts"],
          ["web", "Website forms"],
          ["like", "Facebook messages"],
        ].map(([icon, name]) => (
          <li key={name}>
            <Icon n={icon} s={22} />
            {name}
          </li>
        ))}
      </ul>
      <div className="list1">
        <p className="alert1">
          <Icon n="bell" s={20} />
          <span>New: Sam R. wants a call back</span>
        </p>
        <h3>Your customers</h3>
        <ul>
          {people.map(([name, from, stage, look]) => (
            <li key={name}>
              <strong>{name}</strong>
              <span>{from}</span>
              <b className={look}>{stage}</b>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </Band>
);

/** The steps of a job from left to right, with one customer who waits too long. */
const Board = () => (
  <Band
    tone="tint"
    title="See who’s waiting for you"
    lead="Every customer moves from new to booked. Nobody gets stuck without you knowing."
    note="Example with a made-up business. You choose the steps."
  >
    <div className="sv-board">
      {[
        ["New", [["Sam R.", "Water heater"], ["Jo M.", "Leak repair", "Waiting since yesterday. Call now"]]],
        ["Called", [["Kim D.", "Drain cleaning"]]],
        ["Quoted", [["Ana P.", "Repipe"], ["Tom B.", "Water heater"]]],
        ["Booked", [["Lee K.", "Friday, 9 AM"]]],
      ].map(([stage, cards]) => (
        <div key={stage}>
          <h3>{stage}</h3>
          <ul>
            {cards.map(([name, job, late]) => (
              <li key={name} className={late ? "late" : ""}>
                <strong>{name}</strong>
                <span>{job}</span>
                {late && <b>{late}</b>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Band>
);

export const crm = [Notes, Inflow, Board];

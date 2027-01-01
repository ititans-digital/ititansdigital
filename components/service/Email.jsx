/** @jsxImportSource @/lib/wording */
import { Icon } from "@/components/Phone";
import { Band } from "@/components/service/Band";
import { Inbox } from "@/components/service/Inbox";

const Mails = () => (
  <Band tone="tint" title="Three emails that bring back work" lead="Open one to read it." note="Examples for a heating and cooling company. We write yours with you.">
    <Inbox />
  </Band>
);

const months = [
  ["Jan", "Filter check", "cold"],
  ["Feb"],
  ["Mar", "Spring tune-up", "mild"],
  ["Apr", "Spring tune-up", "mild"],
  ["May", "Ready for the heat?", "hot"],
  ["Jun"],
  ["Jul", "Slow AC? Call us", "hot"],
  ["Aug"],
  ["Sep", "Fall check", "mild"],
  ["Oct", "Fall check", "mild"],
  ["Nov", "Heating on?", "cold"],
  ["Dec", "Thank you", "cold"],
];

const Year = () => (
  <Band title="The right email at the right time" lead="People open an email when it fits the week they’re having. Some months, we send nothing at all." note="An example year for a heating and cooling company.">
    <ol className="sv-year">
      {months.map(([month, mail, kind]) => (
        <li key={month} className={kind}>
          <b>{month}</b>
          {mail && <span>{mail}</span>}
        </li>
      ))}
    </ol>
  </Band>
);

const Manners = () => (
  <Band tone="purple" title="Emails people don’t mind getting" note="US law asks for an address and a way to stop in emails like these.">
    <div className="sv-manners">
      <div className="letter1">
        <p>Thanks, and stay warm,</p>
        <p>
          <strong>Mike, Your Company</strong>
        </p>
        <p className="end2">
          Your Company, 120 Maple St, Your Town
          <br />
          You get this because we fixed your heater in 2025.
          <br />
          <u>Stop these emails</u>
        </p>
      </div>
      <ul>
        <li>
          <Icon n="user" s={26} />
          <div>
            <h3>Only people who know you</h3>
            <p>Past customers and people you gave a quote. We never buy lists.</p>
          </div>
        </li>
        <li>
          <Icon n="pin" s={26} />
          <div>
            <h3>It says who it’s from</h3>
            <p>Your name and address are in every email.</p>
          </div>
        </li>
        <li>
          <Icon n="tick" s={26} />
          <div>
            <h3>One tap to stop</h3>
            <p>And stop means stop.</p>
          </div>
        </li>
      </ul>
    </div>
  </Band>
);

export const email = [Mails, Year, Manners];

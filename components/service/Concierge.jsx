/** @jsxImportSource @/lib/wording */
import { Icon, Phone } from "@/components/Phone";
import { Band } from "@/components/service/Band";
import { PickTasks } from "@/components/service/PickTasks";

/** The same evening, twice. */
const Evening = () => (
  <Band tone="night" title="It’s 6 PM. Are you done?" lead="The same evening, without it and with it.">
    <div className="sv-evening">
      {[
        [
          "Without",
          "",
          [
            ["6 PM", "Call back three people", "work"],
            ["7 PM", "Write two quotes", "work"],
            ["8 PM", "Send invoices", "work"],
            ["9 PM", "Who hasn’t paid yet?", "work"],
            ["10 PM", "Dinner, cold"],
          ],
        ],
        [
          "With it",
          "with",
          [
            ["6 PM", "Say yes to two quotes it wrote", "work"],
            ["6:10", "Dinner, hot"],
            ["7 PM", "Practice with the kids"],
            ["8 PM", "Nothing"],
            ["9 PM", "Still nothing"],
          ],
        ],
      ].map(([name, look, hours]) => (
        <div key={name} className={look}>
          <h3>{name}</h3>
          <ol>
            {hours.map(([time, text, work]) => (
              <li key={time} className={work}>
                <b>{time}</b>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  </Band>
);

/** Six kinds of office work around one phone. */
const Hub = () => (
  <Band tone="tint" title="One place for all of it" lead="You talk to it like you’d talk to a person in the office." note="Example screen with a made-up business.">
    <div className="sv-hub">
      <ul>
        {[
          ["phone", "Calls"],
          ["chat", "Texts"],
          ["mail", "Email"],
        ].map(([icon, name]) => (
          <li key={name}>
            <Icon n={icon} s={26} /> {name}
          </li>
        ))}
      </ul>
      <Phone id="desk" />
      <ul>
        {[
          ["doc", "Quotes"],
          ["tick", "Invoices"],
          ["bell", "Reminders"],
        ].map(([icon, name]) => (
          <li key={name}>
            <Icon n={icon} s={26} /> {name}
          </li>
        ))}
      </ul>
    </div>
  </Band>
);

const Pick = () => (
  <Band title="What would you hand over first?" lead="Tick what you’re tired of. It’s built for you, so you only pay for what you need.">
    <PickTasks />
  </Band>
);

export const concierge = [Evening, Hub, Pick];

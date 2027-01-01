/** @jsxImportSource @/lib/wording */
import { Icon } from "@/components/Phone";
import { Band } from "@/components/service/Band";

/** The report as a sheet of paper, with notes beside it. */
const Paper = () => (
  <Band tone="tint" title="One page. Five minutes." note="Example numbers from a made-up business.">
    <div className="sv-paper">
      <div className="page1">
        <p className="top3">
          <strong>Your month</strong>
          <span>November</span>
        </p>
        <p className="num3">
          <b className="num1">1</b>
          <strong>42</strong> new calls
        </p>
        <p className="num3">
          <b className="num1">2</b>
          <strong>$38</strong> for each call
        </p>
        <div className="bars3">
          <b className="num1">3</b>
          {[
            ["Google ads", 19],
            ["Google Maps", 11],
            ["Website", 8],
            ["Facebook", 4],
          ].map(([name, count]) => (
            <p key={name}>
              <span>{name}</span>
              <i style={{ width: `${count * 2.6}%` }} />
              {count}
            </p>
          ))}
        </div>
        <div className="next3">
          <b className="num1">4</b>
          <strong>Next month</strong>
          <p>Facebook is slow. We move $200 from there to Google.</p>
        </div>
      </div>
      <ol>
        <li>
          <h3>How many called?</h3>
          <p>New customers only. No spam, nobody counted twice.</p>
        </li>
        <li>
          <h3>What did it cost me?</h3>
          <p>What you spent, divided by the calls you got.</p>
        </li>
        <li>
          <h3>Where did they come from?</h3>
          <p>So you can see what’s worth your money.</p>
        </li>
        <li>
          <h3>What changes now?</h3>
          <p>One or two things, and why we do them.</p>
        </li>
      </ol>
    </div>
  </Band>
);

const Plain = () => (
  <Band tone="purple" title="We say it in plain words" lead="Marketing people love big words. This is what you get from us.">
    <ul className="sv-plain">
      {[
        ["Impressions", "How many people saw your ad"],
        ["Click-through rate", "How many of them tapped it"],
        ["Conversions", "Calls, messages and forms"],
        ["Cost per acquisition", "What one new call cost you"],
        ["Campaign optimization", "We stopped what didn’t work"],
      ].map(([jargon, plain]) => (
        <li key={jargon}>
          <s>{jargon}</s>
          <strong>{plain}</strong>
        </li>
      ))}
    </ul>
  </Band>
);

/** What happens after the report, as a loop. */
const Loop = () => (
  <Band title="A report you can talk back to" lead="It lands in your inbox every month. What you say changes what we do.">
    <ol className="sv-loop">
      {[
        ["mail", "It lands", "In your email, every month."],
        ["doc", "You read it", "Five minutes, with a coffee."],
        ["chat", "You reply", "“We’re full on drains. More water heaters, please.”"],
        ["edit", "We change it", "And the next report shows what it did."],
      ].map(([icon, title, text]) => (
        <li key={title}>
          <i>
            <Icon n={icon} s={30} />
          </i>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  </Band>
);

export const report = [Paper, Plain, Loop];

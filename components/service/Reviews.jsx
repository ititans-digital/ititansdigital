/** @jsxImportSource @/lib/wording */
import { Icon } from "@/components/Phone";
import { Band, Logo, exampleNote } from "@/components/service/Band";
import { StarMath } from "@/components/service/StarMath";

/** The two messages a customer gets, and the review at the end. */
const Ask = () => (
  <Band tone="tint" title="Two short messages. That’s all." lead="Nobody likes being chased. So we ask once and remind once." note={exampleNote}>
    <ol className="sv-ask">
      <li>
        <small>The job is done</small>
        <p>Hi Lee, thanks for having us today! Would you tell others how it went? It takes a minute: [link]</p>
      </li>
      <li>
        <small>A few days later, if there’s no answer</small>
        <p>Hi Lee, a quick reminder in case you missed it. Here’s the link again: [link]. Thank you!</p>
      </li>
      <li className="got">
        <small>You get a message from us</small>
        <div>
          <b aria-label="Five stars">★★★★★</b>
          <p>“On time, tidy, and they explained the price first.”</p>
          <strong>New review from Lee K.</strong>
        </div>
      </li>
    </ol>
  </Band>
);

const Score = () => (
  <Band tone="purple" title="What new reviews do to your score" lead="Move the sliders. It’s simple math, and it works best when you don’t have many reviews yet.">
    <StarMath />
  </Band>
);

const Rules = () => (
  <Band
    title="Google has rules. We stick to them."
    lead="Breaking them can cost you your reviews, or your whole profile."
    note="From Google’s own rules for reviews, January 2027."
  >
    <ul className="sv-stamps">
      {[
        ["Ask every customer", true],
        ["Remind people politely", true],
        ["Send a direct link", true],
        ["Give a discount for a review"],
        ["Ask only the happy ones"],
        ["Write a few yourself"],
      ].map(([text, fine]) => (
        <li key={text} className={fine ? "fine" : ""}>
          <p>{text}</p>
          <b>{fine ? "Fine" : "Not allowed"}</b>
        </li>
      ))}
    </ul>
  </Band>
);

const Reply = () => (
  <Band tone="night" title="And when a bad one comes in" lead="We help you answer. The next customer will read your reply too." note={exampleNote}>
    <div className="sv-reply">
      <div className="bad2">
        <b aria-label="Two stars out of five">★★☆☆☆</b>
        <p>“They came an hour late and nobody called me.”</p>
        <strong>Dana W.</strong>
      </div>
      <div className="ans2">
        <p className="by1">
          <Logo />
          <strong>Your Company replied</strong>
        </p>
        <p>
          “You’re right, Dana, and I’m sorry. The job before yours ran over and we should have called. I’d like to
          make it right. You can reach me at (555) 010-0142. Mike, owner”
        </p>
        <ul>
          <li>
            <Icon n="tick" s={18} /> Says sorry
          </li>
          <li>
            <Icon n="tick" s={18} /> Explains, without excuses
          </li>
          <li>
            <Icon n="tick" s={18} /> Offers to fix it
          </li>
        </ul>
      </div>
    </div>
  </Band>
);

export const reviews = [Ask, Score, Rules, Reply];

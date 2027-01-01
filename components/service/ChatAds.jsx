/** @jsxImportSource @/lib/wording */
import { Icon } from "@/components/Phone";
import { Band, Logo, Pic, exampleNote } from "@/components/service/Band";

/** A wide chat with numbers that say what is what. */
const Chat = () => (
  <Band
    tone="ice"
    title="Your ad, under the answer"
    lead="Someone asks ChatGPT about a problem. You’re the company that fixes it."
    note={exampleNote}
  >
    <div className="sv-chat">
      <div className="sv-window">
        <p className="sv-bar">
          <i />
          <i />
          <i />
          ChatGPT
        </p>
        <p className="says1">
          <b className="num1">1</b>
          Why is my water heater leaking from the bottom?
        </p>
        <div className="ans1">
          <b className="num1">2</b>
          <p>Most often it’s a loose drain valve, which is a quick fix, or a worn-out tank, which isn’t.</p>
          <p>Turn off the power and the water to it. Then have a plumber take a look.</p>
        </div>
        <div className="ad1">
          <b className="num1">3</b>
          <small>Sponsored</small>
          <div>
            <Pic n="new" at="50% 40%" />
            <p>
              <span>
                <Logo /> Your Company
              </span>
              <strong>Leaking water heater? Fixed today.</strong>
              Clear price before we start.
            </p>
          </div>
        </div>
      </div>
      <ol>
        <li>
          <h3>They describe the problem</h3>
          <p>In their own words, often before they know who to call.</p>
        </li>
        <li>
          <h3>ChatGPT answers</h3>
          <p>Your ad can’t change a word of this part.</p>
        </li>
        <li>
          <h3>Your ad comes next</h3>
          <p>It’s marked as an ad, and it only shows when it fits the question.</p>
        </li>
      </ol>
    </div>
  </Band>
);

const Asks = () => (
  <Band
    tone="purple"
    title="What people ask before they call"
    lead="They haven’t picked a company yet. They’re still working out what’s wrong."
  >
    <ul className="sv-asks">
      {[
        ["Heating and cooling", "Why is my AC blowing warm air?"],
        ["Roofing", "How do I know if hail damaged my roof?"],
        ["Plumbing", "Is it worth fixing a 12-year-old water heater?"],
        ["Electrical", "Why does my breaker keep tripping?"],
        ["Dog grooming", "How often does a goldendoodle need a haircut?"],
        ["Landscaping", "When should I plant new grass in Texas?"],
      ].map(([trade, question]) => (
        <li key={trade}>
          <p>{question}</p>
          <small>{trade}</small>
        </li>
      ))}
    </ul>
  </Band>
);

/** Two questions on the way to “ready”. */
const Gates = () => (
  <Band title="Is it time for ChatGPT ads?" lead="Two questions tell you. We’d rather say “not yet” than waste your money.">
    <ol className="sv-gates">
      <li>
        <h3>Do your Google ads bring in calls?</h3>
        <p>
          <b>Not yet</b>
          Start there. Google is where people look when they need help right now.
        </p>
      </li>
      <li>
        <h3>Does your website say clearly what you do?</h3>
        <p>
          <b>Not yet</b>
          We fix that first. People who tap your ad land there.
        </p>
      </li>
      <li className="go">
        <h3>Two times yes? You’re ready.</h3>
        <p>Start small. Add more only when calls come in.</p>
      </li>
    </ol>
  </Band>
);

const Rules = () => (
  <Band tone="night" title="What your ad can and can’t do" note="From OpenAI’s own help pages, January 2027.">
    <div className="sv-can">
      <div>
        <h3>It can</h3>
        <ul>
          {[
            "Show under an answer about a problem you fix",
            "Say clearly that it’s an ad",
            "Tell you how many people saw it and clicked",
          ].map((item) => (
            <li key={item}>
              <Icon n="tick" s={22} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="not">
        <h3>It can’t</h3>
        <ul>
          {[
            "Change what ChatGPT says",
            "Let you read anyone’s chats",
            "Show next to topics like health or politics",
            "Show to people under 18",
          ].map((item) => (
            <li key={item}>
              <b aria-hidden="true">×</b>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </Band>
);

export const chatAds = [Chat, Asks, Gates, Rules];

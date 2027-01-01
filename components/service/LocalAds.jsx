/** @jsxImportSource @/lib/wording */
import Link from "next/link";
import { Icon, Phone } from "@/components/Phone";
import { Heading } from "@/components/Heading";
import { Band } from "@/components/service/Band";

/** What the customer does and what the owner sees, on three phones. */
const Show = () => (
  <Band
    tone="ice"
    title="From a search to your phone ringing"
    lead="This is what it looks like for your next customer, and for you."
    note="Example screens with a made-up business."
  >
    <ol className="sv-show">
      {[
        [
          "lsa",
          "They search.",
          "Someone near you needs help now. Google shows your name, your reviews and a call button.",
        ],
        ["ring", "They call.", "Your phone rings. It’s a person who needs the work you do."],
        [
          "tracking",
          "You see it.",
          "Every call lands in your call tracking, so you know what your ad money brought in.",
        ],
      ].map(([phone, title, text]) => (
        <li key={title}>
          <div className="peek">
            <Phone id={phone} />
          </div>
          <div className="sv-say">
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
          <i className="sv-next" aria-hidden="true">
            <Icon n="next" s={22} />
          </i>
        </li>
      ))}
    </ol>
  </Band>
);

const charges = [
  ["pay", "Someone calls about work you do", "The price depends on the job and where you are."],
  ["pay", "Someone messages you or asks to book", "Messages usually cost less than calls."],
  [
    "pay",
    "You miss a call while you’re open",
    "Google can still charge if they waited more than 20 seconds. We watch for these.",
  ],
  ["free", "Someone sees your ad, taps it and leaves", "Looking costs you nothing."],
  ["free", "The same person calls again", "No second charge if you were in touch in the last 15 days."],
  [
    "free",
    "Spam",
    "Google checks calls for 30 days. For most kinds of business, it gives the money back by itself.",
  ],
];

/** What Google charges for, as a bill. */
const Bill = () => (
  <section className="band purple">
    <div className="wrap split mid">
      <div>
        <Heading level={2} at="service.moreHeadings">
          <>You pay for calls, not clicks</>
        </Heading>
        <p className="lead">Google charges you for real contacts only. This is how it works out on your bill.</p>
        <p className="small sv-note">
          From Google’s own help pages, January 2027. Google can change its rules.
        </p>
      </div>
      <ul className="card sv-bill">
        {charges.map(([kind, title, text]) => (
          <li key={title}>
            <div>
              <strong>{title}</strong>
              <p>{text}</p>
            </div>
            <b className={kind}>{kind === "pay" ? "You pay" : "Free"}</b>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/** From signing up to Day 100. The line is dashed until the clock starts. */
const Days = () => (
  <Band
    tone="night"
    title="Your first 100 days"
    lead="You see how many new calls we promise before you pay. This is how we get there."
  >
    <ol className="sv-days">
      {[
        [
          "First",
          "We apply for you",
          "We check your license and insurance papers first, so there are fewer surprises.",
          "wait",
        ],
        ["Then", "Google checks you", "It can take a few weeks. Your 100 days haven’t started yet.", "wait"],
        ["Day 1", "Your ads go live", "New customers can call and message you. Now we start counting."],
        ["Every month", "You get your report", "It shows how many new calls you got, and what you spent."],
        [
          "Day 100",
          "We count your new calls",
          "If we missed our number, you don’t pay our fee until they come in.",
        ],
      ].map(([when, title, text, look]) => (
        <li key={title} className={look}>
          <b>{when}</b>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
    <p className="sv-act">
      <Link href="/contact" className="btn">
        Book a Free Call
      </Link>
      <Link href="/plans#promise">See the full promise</Link>
    </p>
  </Band>
);

/** What Google ranks these ads by, with our part and the owner’s part. */
const Parts = () => (
  <Band
    tone="lilac"
    title="What puts you higher on Google"
    lead="Money helps, but Google also looks at how you treat your customers."
    note="From Google’s own help pages, January 2027. Nobody can promise you a spot."
  >
    <table className="sv-parts">
      <thead>
        <tr>
          <th scope="col">What Google looks at</th>
          <th scope="col">Our part</th>
          <th scope="col">Your part</th>
        </tr>
      </thead>
      <tbody>
        {[
          [
            "How fast you answer",
            "We set your open hours and watch for missed calls.",
            "Pick up, or get back to people the same day.",
          ],
          ["Your reviews", "We link your Google reviews to your ad.", "Ask every customer for one."],
          ["Your photos", "We pick the best ones and add them.", "Send us photos from real jobs."],
          [
            "How well you fit the search",
            "We choose the right job types and area.",
            "Tell us which jobs you want more of.",
          ],
          [
            "What you’d pay for a call",
            "We set it, watch it and change it when needed.",
            "Choose a weekly budget you’re happy with.",
          ],
        ].map(([what, ours, yours]) => (
          <tr key={what}>
            <th scope="row">{what}</th>
            <td>
              <span className="sv-who">Our part</span>
              {ours}
            </td>
            <td>
              <span className="sv-who">Your part</span>
              {yours}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </Band>
);

export const localAds = [Show, Bill, Days, Parts];

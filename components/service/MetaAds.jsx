/** @jsxImportSource @/lib/wording */
import { Icon } from "@/components/Phone";
import { Heading } from "@/components/Heading";
import { Band, Logo, Pic, exampleNote } from "@/components/service/Band";

/** Two halves of the screen: someone who needs help today, and someone who will later. */
const NowLater = () => (
  <section className="sv-half">
    <div className="wrap">
      <Heading level={2} at="service.moreHeadings">
        <>Be the name they already know</>
      </Heading>
    </div>
    <div className="sky1">
      <div>
        <p className="tag2">Google catches them today</p>
        <p className="said2">“My AC just died.”</p>
        <p>They search, they call, and it’s over in ten minutes. You have to be there right then.</p>
      </div>
    </div>
    <div className="dark1">
      <div>
        <p className="tag2">Facebook gets you remembered</p>
        <p className="said2">“My AC is getting old.”</p>
        <p>They aren’t searching yet. They see your work while they scroll, and your name sticks.</p>
      </div>
    </div>
  </section>
);

const Rings = () => (
  <Band
    title="Three groups, three messages"
    lead="A stranger and an old customer shouldn’t see the same ad."
    note="Example messages for a heating and cooling company."
  >
    <div className="sv-rings">
      <div className="circles" aria-hidden="true">
        <i>
          <b>1</b>
          <i>
            <b>2</b>
            <i>
              <b>3</b>
            </i>
          </i>
        </i>
      </div>
      <ol>
        <li>
          <h3>People in your area</h3>
          <p>They don’t know you yet. We show them your work.</p>
          <q>“We’ve kept your neighbors cool this summer.”</q>
        </li>
        <li>
          <h3>People who clicked, but didn’t call</h3>
          <p>They were interested. We remind them.</p>
          <q>“Still thinking about a new AC? The quote is free.”</q>
        </li>
        <li>
          <h3>Past customers</h3>
          <p>They trust you already. We give them a reason to come back.</p>
          <q>“Time for your yearly check.”</q>
        </li>
      </ol>
    </div>
  </Band>
);

const cards = [
  {
    kind: "A photo of your work",
    why: "Quick to make, and it shows you’re real.",
    text: "New water heater, done before lunch.",
    pic: ["new", "50% 40%"],
    button: "Call now",
  },
  {
    kind: "A short video",
    why: "A clip from your phone is often enough.",
    text: "Three signs your pipes need a look.",
    pic: ["sink", "60% 50%"],
    button: "Watch",
    play: true,
  },
  {
    kind: "An offer with an end date",
    why: "It gives people a reason to call this week.",
    text: "Free quote on any roof, until Friday.",
    pic: ["house", "40% 30%"],
    button: "Get quote",
  },
];

const AdCards = () => (
  <Band tone="tint" title="Ads made from your own work" lead="No stock photos of smiling strangers." note={exampleNote}>
    <div className="sv-ads">
      {cards.map((card) => (
        <div key={card.kind}>
          <div className="post1">
            <p className="by1">
              <Logo />
              <span>
                <strong>Your Company</strong>
                <small>Sponsored</small>
              </span>
            </p>
            <p>{card.text}</p>
            <div className="pic1">
              <Pic n={card.pic[0]} at={card.pic[1]} />
              {card.play && (
                <i>
                  <Icon n="play" s={28} fill />
                </i>
              )}
            </div>
            <p className="bar1">
              <span>yourcompany.com</span>
              <b>{card.button}</b>
            </p>
          </div>
          <h3>{card.kind}</h3>
          <p>{card.why}</p>
        </div>
      ))}
    </div>
  </Band>
);

export const metaAds = [NowLater, Rings, AdCards];

/** @jsxImportSource @/lib/wording */
import { Icon, Phone } from "@/components/Phone";
import { Heading } from "@/components/Heading";
import { Band } from "@/components/service/Band";
import { getContent } from "@/lib/content";

/** A day from midnight to midnight, with the hours you answer and the hours it does. */
const Clock = () => (
  <Band tone="night" title="Your phone never closes" lead="You answer when you can. It takes the rest, and the calls that come in at the same time.">
    <div className="sv-clock">
      <div className="bars" role="img" aria-label="You answer from 8 AM to 5 PM. The AI receptionist answers all day and night.">
        <p className="you2">
          <span>You, 8 AM to 5 PM</span>
        </p>
        <p className="it2">
          <span>AI receptionist, all day and all night</span>
        </p>
      </div>
      <p className="hours1" aria-hidden="true">
        <span>Midnight</span>
        <span>6 AM</span>
        <span>Noon</span>
        <span>6 PM</span>
        <span>Midnight</span>
      </p>
      <ul>
        <li>
          <b>2:14 AM</b> A pipe bursts. They reach you, not a voicemail.
        </li>
        <li>
          <b>12:30 PM</b> Three people call during your lunch. All three get an answer.
        </li>
        <li>
          <b>7:40 PM</b> Someone gets home from work and wants to book.
        </li>
      </ul>
    </div>
  </Band>
);

const Routes = () => (
  <Band title="It knows what to do with each call" lead="You decide the rules. These are examples.">
    <ul className="sv-routes">
      {[
        ["“Can someone come tomorrow morning?”", "cal", "It books the job", "Into your calendar, in a free spot."],
        ["“What does a new water heater cost?”", "chat", "It answers", "With the prices you gave it, and nothing else."],
        ["“Water is coming through my ceiling!”", "phone", "It calls you", "Real emergencies come straight through."],
        ["“I’d like to speak to the owner.”", "edit", "It takes a message", "You get the name, the number and the reason."],
      ].map(([says, icon, does, how]) => (
        <li key={says}>
          <q>{says}</q>
          <i aria-hidden="true">
            <Icon n={icon} s={26} />
          </i>
          <div>
            <h3>{does}</h3>
            <p>{how}</p>
          </div>
        </li>
      ))}
    </ul>
  </Band>
);

/** Our own number, which is answered by one. */
const Listen = async () => {
  const { site } = await getContent();
  return (
    <section className="band accent sv-listen">
      <div className="wrap">
        <div>
          <Heading level={2} at="service.moreHeadings">
            <>Don’t take our word for it. Call it.</>
          </Heading>
          <p className="lead">
            One of these answers our own phone. Ask it something hard. Interrupt it. Then decide if you’d trust it
            with your customers.
          </p>
          <p className="sv-act">
            <a className="btn solid" href={site.phoneHref}>
              <Icon n="phone" s={22} /> {site.phone}
            </a>
          </p>
          <p className="small sv-note">It tells you that it’s software. We don’t hide that.</p>
        </div>
        <Phone id="call" />
      </div>
    </section>
  );
};

export const receptionist = [Clock, Routes, Listen];

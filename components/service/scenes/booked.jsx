/** @jsxImportSource @/lib/wording */
import { I, Scene, Stars, Who } from "@/components/service/scenes/Scene";

/** What your phone shows after a missed call. */
export const TextBackScene = () => (
  <Scene name="lock" label="Example: a missed call, the text that goes out by itself, and the customer’s answer">
    <p className="sc-clock">8:42</p>
    <div className="sc-card sc-note sc-red">
      <I n="phone" s={3} />
      <p>
        <b>Missed call</b>
        (555) 010-0142
      </p>
      <small>8:42 PM</small>
    </div>
    <div className="sc-card sc-note sc-sent">
      <I n="send" s={3} />
      <p>
        <b>Your text went out</b>
        “Sorry we missed you. How can we help?”
      </p>
      <small>8:42 PM</small>
    </div>
    <div className="sc-card sc-note">
      <I n="chat" s={3} />
      <p>
        <b>Sam wrote back</b>
        “My water heater is leaking.”
      </p>
      <small>8:43 PM</small>
    </div>
  </Scene>
);

/** The middle of the night, and somebody answers. */
export const ReceptionistScene = () => (
  <Scene name="late" label="Example: a call at 2:14 in the morning, answered and booked">
    <div className="sc-night">
      <i className="sc-moon" />
      <p className="sc-time">
        2:14 <small>AM</small>
      </p>
      <p className="sc-wave">
        {[9, 18, 30, 16, 38, 24, 44, 28, 14, 34, 46, 22, 32, 12, 26, 40, 20, 10].map((height, at) => (
          <i key={at} style={{ height: `${height / 10}em` }} />
        ))}
      </p>
      <p className="sc-them">“There’s water everywhere!”</p>
      <p className="sc-us">“I can get you in at 7 AM.”</p>
    </div>
    <p className="sc-pop sc-green">
      <I n="cal" s={1.3} /> Booked for 7 AM
    </p>
  </Scene>
);

/** A new customer on top of the stack. */
export const CrmScene = () => (
  <Scene name="stack" label="Example: an alert for a new customer, with a button to call">
    <div className="sc-card sc-behind sc-b2" />
    <div className="sc-card sc-behind" />
    <div className="sc-card sc-person">
      <p className="sc-alert">
        <I n="bell" s={1.3} /> New customer, just now
      </p>
      <div>
        <i>SR</i>
        <p>
          <b>Sam R.</b>
          Water heater is leaking
        </p>
      </div>
      <p className="sc-from">
        <I n="pin" s={1.2} /> Found you on Google Maps
      </p>
      <p className="sc-btns">
        <span>
          <I n="phone" s={1.2} /> Call
        </span>
        <span>
          <I n="chat" s={1.2} /> Text
        </span>
      </p>
    </div>
  </Scene>
);

/** Five stars, one tap. */
export const ReviewsScene = () => (
  <Scene name="five" label="Example: a request for a review, and the five-star review that follows">
    <div className="sc-card sc-how">
      <p>
        <b>Thanks for having us, Lee!</b>
        How did we do?
      </p>
      <p className="sc-row5">
        {[1, 2, 3, 4, 5].map((star) => (
          <i key={star}>★</i>
        ))}
      </p>
    </div>
    <div className="sc-card sc-new">
      <small>New on Google</small>
      <p>“On time, tidy, and the price was the price.”</p>
      <span>Lee K.</span>
    </div>
  </Scene>
);

/** A letter that looks like it came from a person. */
export const EmailScene = () => (
  <Scene name="mail" label="Example: an email to a past customer with a button to pick a time">
    <i className="sc-flap" />
    <div className="sc-card sc-letter">
      <small>To Sam</small>
      <p className="sc-big">It’s been a year.</p>
      <p>Time for your water heater’s yearly check?</p>
      <p className="sc-go">Pick a time</p>
    </div>
    <i className="sc-front" />
  </Scene>
);

/** Say it once, and it's done. */
export const ConciergeScene = () => (
  <Scene name="say" label="Example: you ask for two things, and both are done">
    <p className="sc-said">“Send Ana her invoice, and remind me to call Sam at 3.”</p>
    <i className="sc-mic">
      <I n="mic" s={4.4} />
    </i>
    <div className="sc-card sc-done">
      <p>
        <I n="tick" s={1.5} /> Invoice sent to Ana
      </p>
      <p>
        <I n="tick" s={1.5} /> Reminder set for 3 PM
      </p>
    </div>
  </Scene>
);

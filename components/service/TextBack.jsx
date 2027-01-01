/** @jsxImportSource @/lib/wording */
import Link from "next/link";
import { Icon, Phone } from "@/components/Phone";
import { Band, exampleNote } from "@/components/service/Band";
import { TextPicker } from "@/components/service/TextPicker";

const Minute = () => (
  <Band tone="tint" title="From missed call to booked job" note={exampleNote}>
    <div className="sv-minute">
      <ol>
        <li>
          <b>8:42 PM</b>
          <h3>You miss a call</h3>
          <p>You’re under a sink, or at dinner. The phone rings out.</p>
        </li>
        <li>
          <b>Right away</b>
          <h3>They get a text from you</h3>
          <p>It goes out by itself, before they call the next company.</p>
        </li>
        <li>
          <b>A minute later</b>
          <h3>They write back</h3>
          <p>Their answer comes to your phone. Reply when your hands are clean.</p>
        </li>
        <li>
          <b>Same evening</b>
          <h3>The job is yours</h3>
          <p>Tomorrow at nine. They stopped looking.</p>
        </li>
      </ol>
      <Phone id="text" />
    </div>
  </Band>
);

/** The same missed call, going two ways. */
const Fork = () => (
  <Band tone="night" title="The same missed call, two endings">
    <div className="sv-fork">
      <p className="start1">
        <Icon n="phone" s={26} /> Missed call
      </p>
      <div>
        <ol className="lose">
          <li>They hear your voicemail</li>
          <li>They hang up</li>
          <li>They call the next company</li>
          <li>
            <strong>Somebody else gets the job</strong>
          </li>
        </ol>
        <ol className="win">
          <li>They get your text</li>
          <li>They tell you what’s wrong</li>
          <li>You agree on a time</li>
          <li>
            <strong>You get the job</strong>
          </li>
        </ol>
      </div>
    </div>
    <p className="sv-act">
      <Link href="/tools/missed-calls" className="btn">
        See what missed calls cost you
      </Link>
    </p>
  </Band>
);

const Words = () => (
  <Band title="It sounds like you, not like a robot" lead="Pick one to start with. We change the words until they’re yours.">
    <TextPicker />
  </Band>
);

export const textBack = [Minute, Fork, Words];

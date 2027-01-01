/** @jsxImportSource @/lib/wording */
import { Icon } from "@/components/Phone";
import { Band, Pic } from "@/components/service/Band";

const Film = () => (
  <Band
    tone="night"
    title="Record once. Stay on video."
    lead="We need one short recording and your written OK. After that, you only read and say yes."
  >
    <ol className="sv-film">
      {[
        ["video", "You record", "One short recording of you, talking."],
        ["edit", "We write", "A short script that sounds like you."],
        ["tick", "You say OK", "Or you change it. It’s your face."],
        ["play", "It goes out", "On the pages where your customers are."],
      ].map(([icon, title, text], index) => (
        <li key={title}>
          <div>
            {index === 3 ? <Pic n="new" at="50% 40%" /> : null}
            <Icon n={icon} s={46} />
          </div>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  </Band>
);

const Switches = () => (
  <Band
    tone="tint"
    title="You hold every switch"
    lead="It’s your face and your voice, so you decide."
    note="YouTube asks people to say so when a video that looks real is made with AI. We follow each platform’s rules."
  >
    <ul className="sv-switches">
      {[
        ["Nothing goes out without your OK", "You see every video first.", true],
        ["Only words you’ve read", "No surprises in your own voice.", true],
        ["We say it’s made with AI", "Wherever the platform asks for it.", true],
        ["Stop using my AI version", "Turn this on whenever you like, and we stop.", false],
      ].map(([title, text, on]) => (
        <li key={title} className={on ? "on" : ""}>
          <div>
            <strong>{title}</strong>
            <p>{text}</p>
          </div>
          <i aria-hidden="true">
            <b />
          </i>
        </li>
      ))}
    </ul>
  </Band>
);

/** A to-do list where most of the work is crossed out. */
const Less = () => (
  <Band title="What’s left for you to do" lead="Making one video yourself is a long list. This is what stays on it.">
    <ul className="sv-less">
      {[
        ["Think of a topic"],
        ["Write what to say"],
        ["Find a quiet spot with good light"],
        ["Learn your lines"],
        ["Film it again, because a dog barked"],
        ["Cut it and add the words"],
        ["Read the script", true],
        ["Say OK", true],
      ].map(([task, yours]) => (
        <li key={task} className={yours ? "yours" : ""}>
          <i aria-hidden="true">{yours ? "" : <Icon n="tick" s={18} />}</i>
          {yours ? <strong>{task}</strong> : <s>{task}</s>}
          <small>{yours ? "You" : "Done for you"}</small>
        </li>
      ))}
    </ul>
  </Band>
);

export const aiVideo = [Film, Switches, Less];

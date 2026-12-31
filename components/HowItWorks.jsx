import { Heading } from "@/components/Heading";
import { getCopy } from "@/lib/content";
/** The 100-day timeline: one rising bar for each day. */
export const HowItWorks = async () => {
  const t = await getCopy("howItWorks");
  return (
    <section className="band" id="how">
      <div className="wrap">
        <Heading level={2} at="howItWorks.fromSignUpToYour">
          {t.fromSignUpToYour}
        </Heading>
        <p className="lead" style={{ color: "var(--ink)" }}>
          <strong>{t.your100DaysDontStart}</strong> {t.theyStartAfterGoogleApproves}
        </p>
        <div className="ticks" aria-hidden="true">
          {Array.from({ length: 100 }, (_, day) => (
            <i key={day} style={{ height: `${24 + day * 0.76}%` }} />
          ))}
        </div>
        <div className="ends" aria-hidden="true">
          <span>{t.day1}</span>
          <span>{t.day100}</span>
        </div>
        <ol className="steps">
          {t.steps.map(([title, text], index) => (
            <li key={title}>
              <Heading level={3} at="howItWorks.stepTitles">{`${index + 1}. ${title}`}</Heading>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

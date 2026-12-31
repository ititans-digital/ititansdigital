import Link from "next/link";
import { Explore } from "@/components/Explore";
import { Heading } from "@/components/Heading";
import { Phone } from "@/components/Phone";
import { getCopy } from "@/lib/content";

/** What a new client has to do: three short steps beside a ringing phone. */
export const EasySteps = async ({ look, explore = true }) => {
  const t = await getCopy("easySteps");
  return (
    <section className="band easy" id="how">
      <div className="wrap">
        <div className="easy-say">
          <Heading level={2} at="easySteps.yourPartIsEasy">
            {t.yourPartIsEasy}
          </Heading>
          <ol>
            {t.steps.map(([title, text]) => (
              <li key={title}>
                <Heading level={3} at="easySteps.stepTitles">
                  {title}
                </Heading>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <p className="easy-note">{t.dayOneNote}</p>
          <p className="easy-act">
            <Link href="/contact" className="btn solid">
              {t.bookAFreeCall}
            </Link>
            {explore && <Explore pale />}
          </p>
        </div>
        <div className="easy-fone">
          <Phone id="ring" look={look} />
        </div>
      </div>
    </section>
  );
};

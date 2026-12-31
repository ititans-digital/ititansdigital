import { Heading } from "@/components/Heading";
import { withCount } from "@/lib/content";

/** {count} in an answer becomes the number of kinds of business with a promise. */
export const Faq = async ({ title, list, at, look }) => (
  <section className="band">
    <div className="wrap split">
      <Heading level={2} at={at} look={look} style={{ flexBasis: 280 }}>
        {title}
      </Heading>
      <div className="faq" style={{ flexGrow: 1.8 }}>
        {(await withCount(list)).map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

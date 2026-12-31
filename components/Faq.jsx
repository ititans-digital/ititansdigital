import { Heading } from "@/components/Heading";

export const Faq = ({ title, list, at, look }) => (
  <section className="band">
    <div className="wrap split">
      <Heading level={2} at={at} look={look} style={{ flexBasis: 280 }}>
        {title}
      </Heading>
      <div className="faq" style={{ flexGrow: 1.8 }}>
        {list.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

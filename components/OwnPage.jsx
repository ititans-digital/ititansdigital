import Link from "next/link";
import { AllStories } from "@/components/Story";
import { Calendar } from "@/components/Calendar";
import { ContactForm } from "@/components/ContactForm";
import { Faq } from "@/components/Faq";
import { Heading } from "@/components/Heading";
import { HowItWorks } from "@/components/HowItWorks";
import { PageSchema } from "@/components/PageSchema";
import { PlansGrid } from "@/components/PlansGrid";
import { Value } from "@/components/Value";
import { isAddress } from "@/lib/address";
import { getContent } from "@/lib/content";
import { backgrounds } from "@/lib/own-pages";

/** Turns [words](/address) into a link. Anything else stays text. */
const inline = (text) =>
  text.split(/(\[[^\]]+\]\([^)\s]+\))/).map((part, index) => {
    const [, words, address] = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/) ?? [];
    return words && isAddress(address) ? (
      <Link key={index} href={address}>
        {words}
      </Link>
    ) : (
      part
    );
  });

/** Text from the dashboard: an empty line starts a new paragraph, lines with "- " make a list. */
const Text = ({ children }) =>
  children
    .split(/\n\s*\n/)
    .filter((part) => part.trim())
    .map((part, index) => {
      const lines = part.trim().split("\n");
      return lines.every((line) => /^- /.test(line)) ? (
        <ul key={index} className="rows mt-s">
          {lines.map((line, at) => (
            <li key={at}>{inline(line.slice(2))}</li>
          ))}
        </ul>
      ) : (
        <p key={index} className="mt-s">
          {inline(part.trim())}
        </p>
      );
    });

const Button = ({ to, children }) =>
  to &&
  children && (
    <p className="mt-s">
      <Link href={to} className="btn">
        {children}
      </Link>
    </p>
  );

const lookOf = (block) => ({ level: block.headingLevel, size: block.headingSize, align: block.headingAlign });

const BlockHeading = ({ block }) => (
  <Heading level={2} look={lookOf(block)}>
    {block.heading}
  </Heading>
);

function TextBlock({ block }) {
  const words = (
    <>
      {block.heading && <BlockHeading block={block} />}
      <Text>{block.text}</Text>
      <Button to={block.buttonTo}>{block.button}</Button>
    </>
  );
  return (
    <section className={`band ${backgrounds[block.background].look}`}>
      {block.picture ? (
        <div className="wrap split mid">
          <div>{words}</div>
          <div>
            <img src={block.picture} alt={block.pictureText} loading="lazy" style={{ borderRadius: 12 }} />
          </div>
        </div>
      ) : (
        <div className="wrap narrow">{words}</div>
      )}
    </section>
  );
}

const Band = ({ block, children }) => (
  <section className={`band ${backgrounds[block.background].look}`}>
    <div className="wrap split">
      <div>
        {block.heading && <BlockHeading block={block} />}
        <Text>{block.text}</Text>
      </div>
      {children}
    </div>
  </section>
);

function Block({ block, content }) {
  const { faqs, settings } = content;
  const heading = block.heading;
  switch (block.kind) {
    case "plans":
      return (
        <PlansGrid title={heading && <BlockHeading block={block} />}>
          <Button to={block.buttonTo}>{block.button}</Button>
        </PlansGrid>
      );
    case "calculator":
      return (
        <Band block={block}>
          <Value settings={settings} first="hvac" />
        </Band>
      );
    case "stories":
      return <AllStories title={heading} look={lookOf(block)} />;
    case "faq":
      return <Faq title={heading} look={lookOf(block)} list={faqs.owner} />;
    case "steps":
      return <HowItWorks />;
    case "calendar":
      return (
        <Band block={block}>
          <div className="card outline">
            <Calendar />
          </div>
        </Band>
      );
    case "form":
      return (
        <Band block={block}>
          <div className="card outline">
            <ContactForm />
          </div>
        </Band>
      );
    default:
      return <TextBlock block={block} />;
  }
}

/** A page made in the dashboard. */
export async function OwnPage({ page }) {
  const content = await getContent();
  return (
    <>
      <section className={backgrounds[page.background].look}>
        <div className="wrap" style={{ paddingBlock: "clamp(48px,7vw,96px)" }}>
          <Heading level={1} look={{ size: page.headingSize, align: page.headingAlign }}>
            {page.heading}
          </Heading>
          {page.intro && <p className="lead">{page.intro}</p>}
          <Button to={page.buttonTo}>{page.button}</Button>
        </div>
      </section>
      {page.blocks.map((block, index) => (
        <Block key={index} block={block} content={content} />
      ))}
      <PageSchema path={`/${page.id}`} />
    </>
  );
}

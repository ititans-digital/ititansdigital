/** @jsxImportSource @/lib/wording */
import { Heading } from "@/components/Heading";

export { Logo, Pic } from "@/components/service/Pieces";

export const exampleNote = "Example with a made-up business.";

/** A text from pages.js, which can be changed in the dashboard like the texts in the drawings. */
export const Words = ({ children }) => <>{children}</>;

/** One extra section of a service page. `tone` is its background. */
export const Band = ({ tone = "", title, lead, note, children }) => (
  <section className={`band ${tone}`}>
    <div className="wrap">
      <Heading level={2} at="service.moreHeadings">
        <>{title}</>
      </Heading>
      {lead && <p className="lead">{lead}</p>}
      {children}
      {note && <p className="small sv-note">{note}</p>}
    </div>
  </section>
);

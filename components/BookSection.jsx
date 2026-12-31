import { Heading } from "@/components/Heading";
import { getCopy } from "@/lib/content";
import { Calendar } from "@/components/Calendar";

/** The booking calendar at the end of an ad page. */
export const BookSection = async ({ title, at }) => {
  const t = await getCopy("bookSection");
  return (
    <section className="band ice" id="book">
      <div className="wrap narrow">
        <Heading level={2} at={at}>
          {title}
        </Heading>
        <p className="lead">{t.n30MinutesPlainAnswersNo}</p>
        <div className="card outline mt-s">
          <Calendar />
        </div>
      </div>
    </section>
  );
};

/** @jsxImportSource @/lib/wording */
import { Portfolio } from "@/components/Portfolio";
import { Icon } from "@/components/Phone";
import { Band } from "@/components/service/Band";
import { getCopy } from "@/lib/content";

const searches = [
  ["water heater installation near me", "Ready to buy, and it’s a job you want."],
  ["emergency plumber open now", "They need someone today."],
  ["plumber salary", "They want a job, not a plumber.", "no"],
  ["fix a leaking tap yourself", "They don’t want to call anyone.", "no"],
  ["cost to replace a water heater", "Comparing prices. Your page can win them."],
  ["free plumbing help", "They’re not going to pay you.", "no"],
];

const Sort = () => (
  <Band
    tone="ice"
    title="You only pay for the searches you want"
    lead="Every click costs money. So we choose which searches show your ad, and block the rest."
    note="Examples for a plumber. We make the list for your business."
  >
    <ul className="sv-sort">
      {searches.map(([search, why, no]) => (
        <li key={search} className={no}>
          <p>
            <Icon n="search" s={20} />
            <span>{search}</span>
          </p>
          <b>{no ? "Block" : "Show"}</b>
          <small>{why}</small>
        </li>
      ))}
    </ul>
  </Band>
);

/** The two kinds of Google ads next to each other, with the question in the middle. */
const Versus = () => (
  <Band
    tone="purple"
    title="Search ads or Local Services Ads?"
    lead="Both show on Google. They do different jobs, and they work well together."
  >
    <table className="sv-versus">
      <thead>
        <tr>
          <th scope="col">Search ads</th>
          <td />
          <th scope="col">Local Services Ads</th>
        </tr>
      </thead>
      <tbody>
        {[
          ["A click", "You pay for", "A call or a message"],
          ["You and us", "Who picks the searches", "Google"],
          ["On your own page", "Where people land", "On the phone with you"],
          ["More of one type of job", "Best for", "People who need you now"],
          ["Core and up", "Which plan", "Every plan"],
        ].map(([search, question, local]) => (
          <tr key={question}>
            <td>{search}</td>
            <th scope="row">{question}</th>
            <td>{local}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </Band>
);

/** One real client who ran these ads, from the results in the dashboard. */
const Proof = async () => {
  const { cases } = { ...(await getCopy("portfolio")), ...(await getCopy("results")) };
  const list = cases.filter((item) => item.id === "detail");
  if (!list.length) return null;
  return (
    <Band
      tone="night"
      title="What it did for a car detailer"
      lead="These numbers come straight from their own Google Ads account."
      note="We keep our clients’ names private. Your results will be different."
    >
      <Portfolio list={list} />
    </Band>
  );
};

export const searchAds = [Sort, Versus, Proof];

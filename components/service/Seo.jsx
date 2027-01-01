/** @jsxImportSource @/lib/wording */
import { Icon, Phone } from "@/components/Phone";
import { Band } from "@/components/service/Band";

/** Calls from ads next to calls from search, before and after the ads stop. */
const Grow = () => (
  <Band
    title="Ads are rent. This is a house you own."
    lead="Ads bring calls today, and stop when you stop paying. Good pages start slowly, and keep working."
    note="A drawing, not a forecast. How fast it grows depends on your town and what you do."
  >
    <svg
      className="sv-grow"
      viewBox="0 0 1000 380"
      role="img"
      aria-label="Calls from ads drop to nothing when the ads stop. Calls from search start slowly and keep growing."
    >
      <path d="M40 320H970" stroke="#d9cee1" strokeWidth="3" />
      <path d="M620 40V320" stroke="#8c7a99" strokeWidth="3" strokeDasharray="4 10" strokeLinecap="round" />
      <path d="M40 320C260 314 420 280 620 190S880 80 960 60V320Z" fill="#e3f3fa" />
      <path
        d="M40 318C260 314 420 280 620 190S880 80 960 60"
        fill="none"
        stroke="#1d7fae"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M40 150H620V316H960"
        fill="none"
        stroke="#480066"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g fontSize="27" fontWeight="700">
        <text x="44" y="126" fill="#480066">
          Calls from ads
        </text>
        <text x="944" y="40" textAnchor="end" fill="#14628a">
          Calls from search
        </text>
        <text x="960" y="360" textAnchor="end" fill="#514b60" fontWeight="600">
          You stop paying for ads
        </text>
        <text x="40" y="360" fill="#514b60" fontWeight="600">
          You start
        </text>
      </g>
    </svg>
  </Band>
);

const towns = ["Frisco", "Plano", "McKinney"];
const jobs = ["Water heaters", "Drain cleaning", "Leak repair"];

const Grid = () => (
  <Band
    tone="accent"
    title="A page for every job, in every town"
    lead="Someone searches “drain cleaning in Plano”. A page about exactly that beats a homepage about everything."
    note="Example towns and jobs. Every page says something useful of its own. Copies don’t work."
  >
    <table className="sv-grid">
      <thead>
        <tr>
          <td />
          {towns.map((town) => (
            <th key={town} scope="col">
              {town}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {jobs.map((job) => (
          <tr key={job}>
            <th scope="row">{job}</th>
            {towns.map((town) => (
              <td key={town}>
                <span>
                  <i />
                  <b>{job}</b>
                  {`in ${town}`}
                </span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </Band>
);

/** One page with Google on one side and an AI assistant on the other. */
const Twin = () => (
  <Band
    tone="purple"
    title="One clear answer works twice"
    lead="Google reads your page. So do assistants like ChatGPT. Plain words help with both."
    note="Example screens with a made-up business."
  >
    <div className="sv-twin">
      <div className="sv-crop">
        <Phone id="maps" />
      </div>
      <div className="sv-sheet">
        <small>yourcompany.com</small>
        <h3>How long does a new water heater take?</h3>
        <p>Most are in within a day. We tell you the price before we start.</p>
        <p>
          <Icon n="pin" s={18} /> Serving Frisco, Plano and McKinney
        </p>
        <p>
          <Icon n="phone" s={18} /> (555) 010-0142
        </p>
      </div>
      <div className="sv-crop">
        <Phone id="ai" />
      </div>
    </div>
  </Band>
);

const Stairs = () => (
  <Band tone="lilac" title="What happens when" lead="Every step makes the next one easier.">
    <ol className="sv-stairs">
      <li>
        <h3>Fix</h3>
        <p>We repair what stops Google from reading your site, and match your details everywhere.</p>
      </li>
      <li>
        <h3>Build</h3>
        <p>We add a page for each service and town, with clear answers to what people ask.</p>
      </li>
      <li>
        <h3>Grow</h3>
        <p>People start to find you. Your report shows the calls that you didn’t pay an ad for.</p>
      </li>
    </ol>
  </Band>
);

export const seo = [Grow, Grid, Twin, Stairs];

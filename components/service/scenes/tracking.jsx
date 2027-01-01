/** @jsxImportSource @/lib/wording */
import { I, Scene } from "@/components/service/scenes/Scene";

/** Every call comes with a tag that says who sent it. */
export const TrackingScene = () => (
  <Scene name="trace" label="Example: a call with a tag that says which ad it came from">
    <div className="sc-ring">
      <small>Incoming call</small>
      <p>(555) 010-0142</p>
      <div>
        <i>
          <I n="end" s={4} fill />
        </i>
        <i>
          <I n="phone" s={4} fill />
        </i>
      </div>
    </div>
    <div className="sc-label">
      <small>This call came from</small>
      <b>Your Google ad</b>
    </div>
  </Scene>
);

/** The month in three numbers. */
export const ReportScene = () => (
  <Scene name="sum" label="Example: a month with 42 new calls at 38 dollars each">
    <div className="sc-card sc-total">
      <small>New calls in November</small>
      <b>42</b>
      <ul>
        {[
          ["Jun", 14],
          ["Jul", 19],
          ["Aug", 23],
          ["Sep", 27],
          ["Oct", 35],
          ["Nov", 42],
        ].map(([month, calls]) => (
          <li key={month}>
            <i style={{ height: `${calls / 3}em` }} />
            <span>{month}</span>
          </li>
        ))}
      </ul>
    </div>
    <p className="sc-side">
      <b>$38</b> for each call
    </p>
    <p className="sc-side">
      <b>19</b> from Google ads
    </p>
  </Scene>
);

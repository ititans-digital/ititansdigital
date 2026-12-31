/** @jsxImportSource @/lib/wording */
"use client";

import Link from "next/link";
import { Icon } from "@/components/Phone";
import { TradeSelect } from "@/components/TradePicker";
import { hasPromise, midSentence, money, promisedLeads } from "@/lib/pricing";
import { chooseTrade, useWant } from "@/lib/want";

const full = 100;

/** The biggest promise, as 100 squares: choose a business and see how many of them fill up. */
export function Hundred({ settings, title }) {
  const { trade } = useWant();
  const plan = settings.plans.at(-1);
  const spend = plan.minSpend;
  const talk = !!trade && !hasPromise(trade);
  const callsFor = (amount) => promisedLeads(settings, trade, plan, amount) ?? 0;
  const calls = trade && !talk ? callsFor(spend) : full;
  const most = trade && !talk ? callsFor(1e6) : full;
  let enough = spend;
  if (calls < full && most >= full) while (callsFor(enough) < full) enough += 250;
  const who = !trade ? "" : trade.id === "other" ? "your business" : midSentence(trade.name);
  return (
    <div className="wrap split mid hund">
      <div>
        {title}
        <p className="lead">
          {"With our "}
          {plan.name}
          {" plan and "}
          {money(spend)}
          {
            " a month in ads, that’s what we promise most kinds of business, in writing. If we miss it, you don’t pay our fee until they come in."
          }
        </p>
        <div className="card hcard">
          <TradeSelect
            settings={settings}
            label="What do you do?"
            value={trade?.id}
            onPick={(value) => chooseTrade(settings, value)}
          />
          <div aria-live="polite">
            {!trade ? (
              <p className="hsay">Choose your business to see your number.</p>
            ) : talk ? (
              <p className="hsay">
                <strong>{`For ${who}, we talk first.`}</strong>
                {" We’ll tell you what we can promise before you pay anything."}
              </p>
            ) : (
              <>
                <p className="hnum">
                  <strong>{calls}</strong>
                  {" new calls and messages for "}
                  {who}
                </p>
                <p>
                  {`In 100 days, with ${plan.name} and ${money(spend)} a month in ads.`}
                  {calls < full &&
                    (most >= full
                      ? ` To reach 100, plan on about ${money(enough)} a month in ads.`
                      : ` That’s the most we promise for ${who}, so we can keep our word.`)}
                </p>
              </>
            )}
          </div>
          <p className="hgo">
            {talk ? (
              <Link className="btn solid" href="/contact">
                Book a Free Call
              </Link>
            ) : (
              <Link className="btn solid" href={`/buy/${plan.id}`}>
                {"Get "}
                {plan.name}
              </Link>
            )}
            <a href="#plans">See smaller plans</a>
          </p>
        </div>
        <p className="small" style={{ marginTop: 18 }}>
          {
            "The 100 days start when your ads go live. You pay for your ads yourself. Spam, wrong numbers and the same person twice don’t count. "
          }
          <Link href="/plans#promise">See the full promise</Link>
        </p>
      </div>
      <div
        className="h100"
        role="img"
        aria-label={`${calls} of 100 squares filled, one for each new call or message we promise`}
      >
        {Array.from({ length: full }, (_, index) => (
          <i
            key={index}
            className={!talk && index < calls ? "on" : ""}
            style={{ transitionDelay: `${5 * index}ms` }}
          >
            <Icon n={index % 3 === 1 ? "chat" : "phone"} s={18} />
          </i>
        ))}
      </div>
    </div>
  );
}

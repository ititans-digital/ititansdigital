/** @jsxImportSource @/lib/wording */
"use client";

import Link from "next/link";
import { Field, Slider } from "@/components/Fields";
import { goalPlan, hasPromise, midSentence, money, paidTo, promisedLeads } from "@/lib/pricing";
import { jobWord } from "@/lib/want";
import { groupWords } from "@/lib/words";

const WhatCounts = () => <>A new call is a new customer who calls you, messages you or fills in your form.</>;

export function JobsAsk({ trade, jobs, rate, onJobs, onRate }) {
  const words = groupWords(trade?.group ?? "home");
  const needsRate = trade && hasPromise(trade) && !trade.jobRate;
  return (
    <>
      <div className="field">
        <span>
          {"How many more "}
          {words.many}
          {" do you want each month?"}
        </span>
        <Slider
          label={`More ${words.many} each month`}
          value={jobs}
          min={1}
          max={words.max}
          step={1}
          show={String}
          onChange={onJobs}
        />
      </div>
      {needsRate && (
        <Field label="Out of 10 people who contact you, how many say yes?">
          <select
            value={rate ? rate / 10 : ""}
            onChange={(event) => onRate(event.target.value ? 10 * Number(event.target.value) : undefined)}
          >
            <option value="">Choose a number</option>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
      )}
    </>
  );
}

export function Answer({ settings, trade, jobs, rate, plan, children }) {
  if (!trade)
    return (
      <div className="pout" aria-live="polite">
        <p className="pwait">Choose your business to see what it takes.</p>
      </div>
    );
  if (!hasPromise(trade))
    return (
      <div className="pout" aria-live="polite">
        <p>
          <strong>
            {"For "}
            {trade.id === "other" ? "your business" : midSentence(trade.name)}, we talk first.
          </strong>
        </p>
        <p style={{ margin: "6px 0 16px" }}>We’ll tell you what we can promise before you pay anything.</p>
        <Link className="btn solid wide" href="/contact">
          Book a Free Call
        </Link>
      </div>
    );
  const goal = goalPlan(settings, trade, jobs, rate);
  if (!goal)
    return (
      <div className="pout" aria-live="polite">
        <p className="pwait">Answer the question above to see what it takes.</p>
      </div>
    );
  const spend = Math.max(plan.minSpend, goal.spend);
  const promised = promisedLeads(settings, trade, plan, spend) ?? 0;
  const wins = Math.max(1, Math.floor((promised * goal.rate) / 100));
  return (
    <div className="pout" aria-live="polite">
      <p>We promise you</p>
      <p className="score">
        {promised}
        {" new calls"}
      </p>
      <p>
        <strong>in 100 days.</strong>
        {" If we miss it, you don’t pay our fee until they come in."}
      </p>
      <dl className="takes" style={{ marginTop: 14 }}>
        <div>
          <dt>Plan</dt>
          <dd>{plan.name}</dd>
        </div>
        <div>
          <dt>
            {"Ads "}
            <small>
              {"paid to "}
              {paidTo(plan.id)}, not to us
            </small>
          </dt>
          <dd>
            {money(spend)}
            {" a month"}
          </dd>
        </div>
      </dl>
      <p className="small" style={{ marginTop: 10 }}>
        <WhatCounts />{" "}
        <strong>
          {jobs}
          {" more "}
          {jobWord(trade, jobs)}
          {" a month is your goal, not our promise."}
        </strong>
      </p>
      {goal.spend > 1e4 && (
        <p style={{ marginTop: 10 }}>
          <strong>That’s a big goal.</strong> <Link href="/contact">Book a free call</Link>
          {" and we’ll plan it with you first."}
        </p>
      )}
      <details className="more">
        <summary>How we worked this out</summary>
        <p className="small" style={{ marginTop: 8 }}>
          {"For "}
          {jobs}
          {" more "}
          {jobWord(trade, jobs)}
          {" a month, you’d need about "}
          {goal.leads}
          {
            " new calls a month, on average. We set your ad budget for that. We promise a lower number, so we can keep our word. On average, "
          }
          {promised}
          {" new calls bring about "}
          {wins} {jobWord(trade, wins)}
          {" in total."}
          {spend > goal.spend
            ? ` The ${plan.name} plan starts at ${money(plan.minSpend)} a month in ads.`
            : ""}
        </p>
      </details>
      {children}
    </div>
  );
}

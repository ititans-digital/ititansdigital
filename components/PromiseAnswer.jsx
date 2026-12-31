/** @jsxImportSource @/lib/wording */
"use client";

import Link from "next/link";
import { Field, Slider } from "@/components/Fields";
import { goalPlan, hasPromise, midSentence, money, promisedLeads } from "@/lib/pricing";
import { jobWord } from "@/lib/want";
import { groupWords } from "@/lib/words";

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
            {"We don’t have a lead number for "}
            {trade.id === "other" ? "your business" : midSentence(trade.name)}
            {" yet, so we won’t guess."}
          </strong>
        </p>
        <p style={{ margin: "6px 0 16px" }}>We’ll set it with you on a free call, before you pay anything.</p>
        <Link className="btn solid wide" href="/contact">
          Book a free call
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
      <p>
        <strong>
          {"To aim for "}
          {jobs}
          {" more "}
          {jobWord(trade, jobs)}
          {" a month"}
        </strong>
      </p>
      <dl className="takes">
        <div>
          <dt>Leads you’d need</dt>
          <dd>
            {"about "}
            {goal.leads}
            {" a month"}
          </dd>
        </div>
        <div>
          <dt>
            {"Ad spend "}
            <small>paid to Google or Meta, not to us</small>
          </dt>
          <dd>
            {money(spend)}
            {" a month"}
          </dd>
        </div>
        <div>
          <dt>Package</dt>
          <dd>{plan.name}</dd>
        </div>
      </dl>
      {spend > goal.spend && (
        <p className="small">
          {"The "}
          {plan.name}
          {" plan starts at "}
          {money(plan.minSpend)}
          {" a month in ads."}
        </p>
      )}
      <p style={{ marginTop: 14 }}>We promise you</p>
      <p className="score">
        {promised}
        {" leads"}
      </p>
      <p>
        <strong>in 100 days</strong>, at that ad spend. Miss it, and you pay no management fee until they
        arrive.
      </p>
      <p className="small" style={{ marginTop: 10 }}>
        <strong>
          {jobs} {jobWord(trade, jobs)}
          {" a month is your goal, not our promise."}
        </strong>
        {" On average, "}
        {promised}
        {" leads turn into about "}
        {wins} {jobWord(trade, wins)}
        {" in total. We promise a lower number than we aim for, so we can keep it."}
      </p>
      {goal.spend > 1e4 && (
        <p style={{ marginTop: 10 }}>
          <strong>That’s a big goal.</strong> <Link href="/contact">Book a free call</Link>
          {" and we’ll plan it with you first."}
        </p>
      )}
      {children}
    </div>
  );
}

/** @jsxImportSource @/lib/wording */
"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Answer, JobsAsk } from "@/components/PromiseAnswer";
import { TradeSelect } from "@/components/TradePicker";
import { goalPlan, hasPromise, midSentence, money, planForSpend, promisedLeads } from "@/lib/pricing";
import { chooseTrade, current, keepAnswers, savedWant, updateWant, useWant } from "@/lib/want";

function WantFields({ settings, fixed }) {
  const { trade, jobs, rate } = useWant();
  useEffect(() => {
    updateWant(savedWant(settings, fixed));
  }, [fixed]);
  const change = (value) => {
    updateWant(value);
    keepAnswers({ trade: current.trade?.id, jobs: current.jobs, jobRate: current.rate, budget: undefined });
  };
  return (
    <>
      {!fixed && (
        <TradeSelect
          settings={settings}
          label="Your kind of business"
          value={trade?.id}
          onPick={(value) => chooseTrade(settings, value)}
        />
      )}
      <JobsAsk
        trade={trade}
        jobs={jobs}
        rate={rate}
        onJobs={(value) => change({ jobs: value })}
        onRate={(value) => change({ rate: value })}
      />
    </>
  );
}

/** The plan to point at: the one that fits the goal, or Core while there is no goal yet. */
function useBestPlan({ base, mins }) {
  const { trade, jobs, rate } = useWant();
  const goal = trade && hasPromise(trade) ? goalPlan({ baseMinimum: base }, trade, jobs, rate) : null;
  const fits = goal && ([...mins].reverse().find(([, minimum]) => goal.spend >= minimum) ?? mins[0]);
  return { id: fits ? fits[0] : "core", known: !!fits };
}

export function PlanCard({ id, fit, children }) {
  return (
    <div id={`plan-${id}`} className={useBestPlan(fit).id === id ? "card plan pick" : "card plan"}>
      {children}
    </div>
  );
}

export function PlanPill({ id, fit, text }) {
  const best = useBestPlan(fit);
  return best.id === id ? <span className="pill">{best.known ? "Fits your goal" : text}</span> : null;
}

/** `talk` is for a kind of business without a promise: they talk to us first. */
export function GetPlan({ id, fit, talk, children }) {
  const { trade, jobs, rate } = useWant();
  const look = `btn ${useBestPlan(fit).id === id ? "solid" : "line"}`;
  if (talk || (trade && !hasPromise(trade)))
    return (
      <Link className={look} href="/contact">
        Book a Free Call
      </Link>
    );
  return (
    <Link
      className={look}
      href={`/buy/${id}`}
      onClick={() => trade && keepAnswers({ trade: trade.id, jobs, jobRate: rate, budget: undefined })}
    >
      {children}
    </Link>
  );
}

export function Goal({ plan, share, base, picker, talk }) {
  const { trade, jobs, rate } = useWant();
  if (talk || (trade && !hasPromise(trade)))
    return (
      <div className="goal">
        <strong>We talk first</strong>
        <small>We tell you what we can promise before you pay</small>
      </div>
    );
  if (!trade)
    return (
      <div className="goal">
        <strong>New calls we promise</strong>
        <small>
          {picker ? (
            "Choose your business above to see it"
          ) : (
            <>
              <a href="#calculator">Use the calculator</a>
              {" to see your number"}
            </>
          )}
        </small>
      </div>
    );
  const goal = goalPlan({ baseMinimum: base }, trade, jobs, rate);
  if (!goal)
    return (
      <div className="goal">
        <strong>New calls we promise</strong>
        <small>Answer the question above to see it</small>
      </div>
    );
  const spend = Math.max(goal.spend, plan.minSpend);
  return (
    <div className="goal">
      <strong>
        {promisedLeads({ promiseShare: share }, trade, plan, spend)}
        {" new calls"}
      </strong>
      {" in 100 days"}
      <small>
        {"For "}
        {midSentence(trade.name)}
        {", at "}
        {money(spend)}
        {" a month in ads"}
      </small>
    </div>
  );
}

export function PromiseBox({ settings, trade: fixedTrade, title = "How many more jobs do you want?" }) {
  const { trade, jobs, rate } = useWant();
  const goal = trade ? goalPlan(settings, trade, jobs, rate) : null;
  const plan = planForSpend(settings, goal?.spend ?? 0);
  const ready = !!(trade && hasPromise(trade) && goal);
  return (
    <div className="card pbox">
      {typeof title === "string" ? <h2>{title}</h2> : title}
      <WantFields settings={settings} fixed={fixedTrade} />
      <Answer settings={settings} trade={trade} jobs={jobs} rate={rate} plan={plan} />
      {ready && (
        <>
          <p style={{ marginTop: 16 }}>
            <Link
              className="btn solid wide"
              href={`/buy/${plan.id}`}
              onClick={() => keepAnswers({ trade: trade.id, jobs, jobRate: rate, budget: undefined })}
            >
              {"Get "}
              {plan.name}
            </Link>
          </p>
          <p className="small" style={{ marginTop: 12 }}>
            {"You still pay for your ads. "}
            <Link href="/plans#promise">See the full promise</Link>
          </p>
        </>
      )}
    </div>
  );
}

export const PromisePick = ({ settings, trade }) => (
  <div className="ppick1">
    <div>
      <h3>{trade ? "Set your goal" : "What do you do?"}</h3>
      <p>
        {trade ? "Move the slider." : "Choose your business and move the slider."}
        {" Each plan below shows how many new calls we promise, and what the ads cost."}
      </p>
      {trade && (
        <p style={{ marginTop: 8 }}>
          <Link href="/plans">Change my kind of business</Link>
        </p>
      )}
    </div>
    <div>
      <WantFields settings={settings} fixed={trade} />
    </div>
  </div>
);

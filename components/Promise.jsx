/** @jsxImportSource @/lib/wording */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Answer, JobsAsk } from "@/components/PromiseAnswer";
import { TradeSelect } from "@/components/TradePicker";
import { goalPlan, hasPromise, midSentence, money, planForSpend, promisedLeads } from "@/lib/pricing";
import { track } from "@/lib/visitor";
import { current, freshWant, keepAnswers, savedWant, updateWant, useWant } from "@/lib/want";
import { groupWords } from "@/lib/words";

function WantFields({ settings, fixed }) {
  const { trade, jobs, rate } = useWant();
  const [moved, setMoved] = useState(false);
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
          onPick={(value) => {
            const picked = freshWant(settings.trades.find((item) => item.id === value));
            updateWant(picked);
            keepAnswers({ trade: value, jobs: picked.jobs, jobRate: undefined, budget: undefined });
            track("promise_checked", { trade: value });
          }}
        />
      )}
      <JobsAsk
        trade={trade}
        jobs={jobs}
        rate={rate}
        onJobs={(value) => {
          setMoved(true);
          change({ jobs: value });
        }}
        onRate={(value) => change({ rate: value })}
      />
      {moved && !trade && (
        <p role="status" style={{ marginTop: 10 }}>
          <strong>Choose your kind of business first.</strong> Then the numbers change as you move the slider.
        </p>
      )}
    </>
  );
}

export function GetPlan({ id, main, children }) {
  const { trade, jobs, rate } = useWant();
  return (
    <Link
      className={`btn ${main ? "solid" : "line"}`}
      href={`/buy/${id}`}
      onClick={() => trade && keepAnswers({ trade: trade.id, jobs, jobRate: rate, budget: undefined })}
    >
      {children}
    </Link>
  );
}

export function Goal({ plan, share, base }) {
  const { trade, jobs, rate } = useWant();
  if (!trade)
    return (
      <div className="goal">
        <strong>Your lead promise</strong>
        <small>Choose your business above to see it</small>
      </div>
    );
  if (!hasPromise(trade))
    return (
      <div className="goal">
        <strong>We set your number on a call</strong>
        <small>Before you pay anything</small>
      </div>
    );
  const goal = goalPlan({ baseMinimum: base }, trade, jobs, rate);
  if (!goal)
    return (
      <div className="goal">
        <strong>Your lead promise</strong>
        <small>Answer the question above to see it</small>
      </div>
    );
  const spend = Math.max(goal.spend, plan.minSpend);
  return (
    <div className="goal">
      <strong>
        {promisedLeads({ promiseShare: share }, trade, plan, spend)}
        {" leads"}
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
      <h3>
        {"How many more "}
        {groupWords(settings.trades.find((item) => item.id === trade)?.group ?? "home").many}
        {" do you want?"}
      </h3>
      <p>
        {trade ? "Move the slider. " : "Choose your business and move the slider. "}Every plan shows the leads
        we promise and the ad spend it takes.
      </p>
    </div>
    <div>
      <WantFields settings={settings} fixed={trade} />
    </div>
  </div>
);

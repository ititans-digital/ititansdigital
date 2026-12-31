/** @jsxImportSource @/lib/wording */
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Explore } from "@/components/Explore";
import { Field, Slider, Trap } from "@/components/Fields";
import { TradeSelect } from "@/components/TradePicker";
import { sendLead } from "@/lib/api";
import {
  activeOffer,
  currentFee,
  findTrade,
  midSentence,
  money,
  promisedLeads,
  valueEstimate,
} from "@/lib/pricing";
import { readVisitor, saveVisitor, track } from "@/lib/visitor";
import { groupWords } from "@/lib/words";

export function Value({ settings, trade, first, hero }) {
  const [picked, setPicked] = useState(trade ?? first ?? "");
  const info = picked ? findTrade(settings, picked) : null;
  const words = groupWords(info?.group ?? "home");
  const [jobs, setJobs] = useState(words.start);
  const [jobValue, setJobValue] = useState("");
  const [winRate, setWinRate] = useState("");
  const [step, setStep] = useState("ask");
  const [person, setPerson] = useState({ name: "", email: "", website: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const resultRef = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const saved = readVisitor();
    const shared = saved.answers.shared ?? {};
    const fromUrl = new URLSearchParams(location.search).get("trade");
    const start = trade ?? (settings.trades.some((item) => item.id === fromUrl) ? fromUrl : shared.trade);
    if (start && settings.trades.some((item) => item.id === start)) {
      setPicked(start);
      setJobs(groupWords(findTrade(settings, start).group).start);
    }
    if (shared.jobValue && (!trade || shared.trade === trade)) {
      setJobValue(String(shared.jobValue));
    }
    setPerson((prev) => ({ ...prev, name: saved.name ?? "", email: saved.email ?? "" }));
  }, []);
  const begin = () => {
    if (!started.current) {
      started.current = true;
      track("tool_started", { tool: "value", trade: picked });
    }
  };
  const answers = {
    trade: picked,
    jobs,
    ...(Number(jobValue) > 0 ? { jobValue: Number(jobValue) } : {}),
    ...(Number(winRate) > 0 ? { jobRate: 10 * Number(winRate) } : {}),
  };
  const result = info ? valueEstimate(settings, answers) : null;
  const needsValue = info && !info.jobValue;
  const needsRate = info && !info.jobRate;
  const editFields = (
    <div className="value-edit">
      <Field label={`What’s one ${words.one} worth to you?`}>
        <input
          inputMode="numeric"
          value={jobValue}
          placeholder={info?.jobValue ? String(info.jobValue) : words.money}
          onChange={(event) => setJobValue(event.target.value.replace(/\D/g, "").slice(0, 7))}
        />
      </Field>
      <Field label="Out of 10 people who contact you, how many say yes?">
        <select value={winRate} onChange={(event) => setWinRate(event.target.value)}>
          <option value="">
            {info?.jobRate ? `Use the average (about ${Math.round(info.jobRate / 10)})` : "Choose a number"}
          </option>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </Field>
    </div>
  );
  if (step === "ask" || !result)
    return (
      <form
        className="card value"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          begin();
          if (!info) return setError("Choose your kind of business.");
          if (needsValue && !(Number(jobValue) > 0))
            return setError(`Add what one ${words.one} is worth. A rough number is fine.`);
          if (needsRate && !winRate) return setError("Tell us how many people hire you. A guess is fine.");
          setError("");
          setStep("revenue");
          track("result_viewed", { tool: "value", trade: picked });
          const saved = readVisitor();
          saveVisitor({
            answers: {
              ...saved.answers,
              value: answers,
              shared: {
                ...saved.answers.shared,
                trade: picked,
                jobs,
                ...(Number(winRate) > 0 ? { jobRate: 10 * Number(winRate) } : {}),
                ...(Number(jobValue) > 0 ? { jobValue: Number(jobValue) } : {}),
              },
            },
          });
          setTimeout(() => resultRef.current?.focus(), 0);
        }}
      >
        <p className="ask">
          {hero ? `More ${words.many} each month` : `How many more ${words.many} can you take on each month?`}
        </p>
        <Slider
          label={`More ${words.many} each month`}
          value={jobs}
          min={1}
          max={words.max}
          step={words.step}
          show={String}
          onChange={(value) => {
            begin();
            setJobs(value);
          }}
        />
        {result && (
          <div className="live">
            <p>That could bring in about</p>
            <p className="score">{money(result.revenue)}</p>
            <p>
              <strong>more revenue every month</strong>
            </p>
            <p className="small">
              {"At "}
              {money(result.value)}
              {" for each "}
              {words.one}, before your own costs. An estimate, not a promise.
            </p>
          </div>
        )}
        {!trade && (
          <TradeSelect
            settings={settings}
            label="Your kind of business"
            value={picked}
            onPick={(value) => {
              begin();
              setPicked(value);
              setJobs(groupWords(findTrade(settings, value).group).start);
              setJobValue("");
              setWinRate("");
              setError("");
            }}
          />
        )}
        {needsValue && (
          <Field label={`What’s one ${words.one} worth to you?`} note="(in dollars, roughly)">
            <input
              inputMode="numeric"
              value={jobValue}
              placeholder={words.money}
              onChange={(event) => setJobValue(event.target.value.replace(/\D/g, "").slice(0, 7))}
            />
          </Field>
        )}
        {needsRate && (
          <Field label="Out of 10 people who contact you, how many say yes?">
            <select value={winRate} onChange={(event) => setWinRate(event.target.value)}>
              <option value="">Choose a number</option>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </Field>
        )}
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <p style={{ marginTop: 20 }}>
          <button className="btn solid wide">{result ? "See what it would take" : "Show my number"}</button>
        </p>
        <p style={{ marginTop: 14, textAlign: "center" }}>
          <Explore pale />
        </p>
      </form>
    );
  const showCost = step === "full";
  return (
    <div className="card value">
      <div ref={resultRef} tabIndex={-1} style={{ outline: "none" }}>
        <p>
          {jobs}
          {" more "}
          {jobs === 1 ? words.one : words.many}
          {" a month could bring in about"}
        </p>
        <p className="score">{money(result.revenue)}</p>
        <p style={{ fontSize: 20 }}>
          <strong>more revenue every month</strong>
        </p>
        <p className="small" style={{ marginTop: 8 }}>
          {"At "}
          {money(result.value)}
          {" for each "}
          {words.one}. This is before your own costs.
        </p>
      </div>
      {showCost && result.investment !== null && (
        <>
          <h3 style={{ marginTop: 28 }}>What it would take</h3>
          <dl className="sum">
            <div>
              <dt>
                Leads you’d need
                <small>
                  {"if about "}
                  {result.rate % 10 ? `${result.rate} in 100` : `${result.rate / 10} in 10`}
                  {" say yes"}
                </small>
              </dt>
              <dd>{result.leads}</dd>
            </div>
            <div>
              <dt>
                Ad spend
                <small>
                  {"about "}
                  {money(info.cpl)}
                  {" a lead"}
                </small>
              </dt>
              <dd>{money(result.spend)}</dd>
            </div>
            <div>
              <dt>
                Our fee
                <small>
                  {result.plan.name}
                  {" plan"}
                  {activeOffer(settings) && currentFee(settings, result.plan) < result.plan.fee
                    ? `. ${money(currentFee(settings, result.plan))} for your first ${settings.offer.months} months`
                    : ""}
                </small>
              </dt>
              <dd>{money(result.fee)}</dd>
            </div>
            <div className="total">
              <dt>Extra investment a month</dt>
              <dd>{money(result.investment)}</dd>
            </div>
          </dl>
          <p className="result-line">
            {result.worth === "no"
              ? `At these numbers, ads would cost more than they bring in. You’d need bigger ${words.many}, or more people saying yes.`
              : result.worth === "tight"
                ? "The numbers are close. Check them with us before you spend anything."
                : `About ${money(result.investment)} in, about ${money(result.revenue)} back.`}
          </p>
          {promisedLeads(settings, info, result.plan, result.spend) !== null && (
            <p className="small" style={{ marginTop: 12 }}>
              {"These figures use averages. Our written promise is lower, to be safe: "}
              {promisedLeads(settings, info, result.plan, result.spend)}
              {" leads in 100 days at this ad spend, on "}
              {result.plan.name}
              {". "}
              <Link href="/plans#promise">See the terms</Link>
            </p>
          )}
        </>
      )}
      {showCost && result.investment === null && (
        <p className="result-line">
          {result.leads ? `You’d need about ${result.leads} leads a month. ` : ""}
          {"We don’t have a lead cost we trust for "}
          {midSentence(info.name)}
          {" yet, so we won’t guess. We’ll work it out with you on a call."}
        </p>
      )}
      {showCost && (
        <>
          <p style={{ marginTop: 22 }}>
            <Link className="btn wide" href={`/qualify?trade=${picked}`}>
              Check If You Qualify
            </Link>
          </p>
          <p style={{ marginTop: 14, textAlign: "center" }}>
            <Link href="/contact">Or book a call for exact numbers</Link>
          </p>
          <p style={{ marginTop: 14, textAlign: "center" }}>
            <Explore plan={result.plan?.id} pale />
          </p>
        </>
      )}
      {!showCost && (
        <form
          onSubmit={async (event) => {
            event.preventDefault();
            setBusy(true);
            setError("");
            const reply = await sendLead({ type: "tool", tool: "value", ...person, answers });
            setBusy(false);
            if (!reply.ok) return setError(reply.error ?? "");
            saveVisitor({ name: person.name, email: person.email });
            setStep("full");
            setTimeout(() => resultRef.current?.focus(), 0);
          }}
          style={{ marginTop: 26, borderTop: "1px solid var(--line)", paddingTop: 22 }}
        >
          <h3>{info.cpl ? "Now see what it would take" : "Get your numbers by email"}</h3>
          <p style={{ marginTop: 6 }}>
            {info.cpl
              ? "Leads, ad spend and our fee. We’ll show you here and email you a copy."
              : `We don’t have a lead cost we trust for ${midSentence(info.name)} yet. We’ll send what we do know, and work out the rest with you on a call.`}
          </p>
          <Field label="Your name">
            <input
              autoComplete="name"
              required
              value={person.name}
              onChange={(event) => setPerson({ ...person, name: event.target.value })}
            />
          </Field>
          <Field label="Email">
            <input
              type="email"
              autoComplete="email"
              required
              value={person.email}
              onChange={(event) => setPerson({ ...person, email: event.target.value })}
            />
          </Field>
          <Trap set={(value) => setPerson({ ...person, website: value })} />
          <p className="small" style={{ marginTop: 12 }}>
            {"We’ll also send a few short tips. Stop them any time. See our "}
            <Link href="/privacy">privacy policy</Link>.
          </p>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <p style={{ marginTop: 18 }}>
            <button className="btn solid wide" disabled={busy}>
              {busy ? "One moment…" : info.cpl ? "Show me the cost" : "Send my numbers"}
            </button>
          </p>
        </form>
      )}
      <details className="more">
        <summary>Make it more accurate</summary>
        {editFields}
      </details>
      <button type="button" className="text-btn" onClick={() => setStep("ask")}>
        Start again
      </button>
      <p className="small">
        {"This is an estimate, not a promise. "}
        {info.cpl && showCost ? "Lead costs are published averages and change by area." : ""}
      </p>
    </div>
  );
}

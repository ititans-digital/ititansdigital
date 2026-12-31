/** @jsxImportSource @/lib/wording */
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Calendar } from "@/components/Calendar";
import { Field, Trap } from "@/components/Fields";
import { Answer, JobsAsk } from "@/components/PromiseAnswer";
import { TradeSelect } from "@/components/TradePicker";
import { placeOrder } from "@/lib/api";
import { useSiteData } from "@/components/SiteData";
import {
  agreementText,
  findTrade,
  goalPlan,
  hasPromise,
  midSentence,
  money,
  paidTo,
  payment,
  planForSpend,
  promisedLeads,
} from "@/lib/pricing";
import { readVisitor, saveVisitor, track } from "@/lib/visitor";
import { freshWant, jobWord, keepAnswers, savedWant } from "@/lib/want";

export const NextSteps = () => (
  <ol className="after">
    {[
      ["We send your agreement", "The plan, the price and our promise, in writing."],
      [
        "We collect your papers",
        "Your license, insurance and account access. We tell you exactly what to send.",
      ],
      ["Google checks your business", "We handle the application. It can take a few weeks."],
      ["Your ads go live", "This is Day 1 of your 100 days."],
    ].map(([title, text], index) => (
      <li key={title}>
        <b>{index + 1}</b>
        <div>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      </li>
    ))}
  </ol>
);

/** Each step has its own address, so the Back button of the browser goes one step back. */
const stepHashes = ["", "#details", "#check"];

const stepNames = ["Your goal and plan", "Your details", "Check and order"];

export function Buy({ settings, start, live }) {
  const { planFeatures } = useSiteData();
  const [planId, setPlanId] = useState(start);
  const [step, setStep] = useState(0);
  const [want, setWant] = useState({ trade: null, jobs: 6 });
  const [ticks, setTicks] = useState({});
  const [person, setPerson] = useState({ zip: "", name: "", company: "", email: "", phone: "", website: "" });
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [order, setOrder] = useState(null);
  const headingRef = useRef(null);
  const moved = useRef(false);
  const plan = settings.plans.find((item) => item.id === planId);
  const planIndex = settings.plans.indexOf(plan);
  const pay = payment(settings, plan);
  const { trade, jobs, rate } = want;
  const goal = trade && hasPromise(trade) ? goalPlan(settings, trade, jobs, rate) : null;
  const spend = Math.max(plan.minSpend, goal?.spend ?? 0);
  const leads = goal && trade ? promisedLeads(settings, trade, plan, spend) : null;
  const terms = trade ? agreementText(settings, plan, trade, spend, jobs) : "";
  const checks = [
    ["license", "I have the license my state requires, or I don’t need one"],
    ["insurance", "I have business liability insurance"],
    ["calls", "Someone can answer calls during business hours"],
    ["spend", `I can spend ${money(spend)} a month on ads, paid to ${paidTo(plan.id)}`],
  ];
  const bestPlan = goal ? planForSpend(settings, goal.spend) : plan;
  useEffect(() => {
    const saved = readVisitor();
    const shared = saved.answers.shared ?? {};
    setWant(savedWant(settings));
    setPerson((prev) => ({
      ...prev,
      zip: shared.zip ?? "",
      name: saved.name ?? "",
      email: saved.email ?? "",
      phone: saved.phone ?? "",
    }));
    track("buy_started", { plan: start });
  }, []);
  useEffect(() => {
    if (moved.current) {
      headingRef.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0 });
    }
  }, [step, order]);
  useEffect(() => {
    if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
    const back = () => {
      moved.current = true;
      setError("");
      setStep(Math.max(0, stepHashes.indexOf(location.hash)));
    };
    addEventListener("popstate", back);
    return () => removeEventListener("popstate", back);
  }, []);
  const go = (value) => {
    if (value < step) return history.go(value - step);
    history.pushState(null, "", stepHashes[value]);
    moved.current = true;
    setError("");
    setStep(value);
    track("buy_step", { plan: planId, step: value + 1 });
  };
  const changeWant = (value) => {
    setWant(value);
    setAgreed(false);
    setError("");
    setTicks((prev) => ({ ...prev, spend: false }));
    keepAnswers({ trade: value.trade?.id, jobs: value.jobs, jobRate: value.rate, budget: undefined });
  };
  const changePlan = (value) => {
    setPlanId(value);
    setAgreed(false);
    setTicks((prev) => ({ ...prev, spend: false }));
  };
  const edit = (value) => (event) => setPerson({ ...person, [value]: event.target.value });
  const submit = (event) => {
    event.preventDefault();
    if (step === 0 && !trade) return setError("Choose your kind of business first.");
    if (step === 0 && trade && hasPromise(trade) && !goal)
      return setError("Tell us how many of 10 people say yes. A guess is fine.");
    if (step === 0 && !leads)
      return setError("For your kind of business, we talk first. Book a free call below.");
    if (step === 0)
      return checks.every(([id]) => ticks[id])
        ? go(1)
        : setError(
            "Tick all four to buy online. If one isn’t true yet, book a call and we’ll help you get ready.",
          );
    const [problem, field] = person.company.trim()
      ? person.name.trim()
        ? /^\S+@\S+\.\S+$/.test(person.email)
          ? person.phone.replace(/\D/g, "").replace(/^1/, "").length !== 10
            ? ["Enter a 10-digit phone number.", "tel"]
            : /^\d{5}$/.test(person.zip)
              ? [""]
              : ["Enter a 5-digit ZIP code.", "postal-code"]
          : ["Check your email address.", "email"]
        : ["Add your name.", "name"]
      : ["Add your business name.", "organization"];
    if (problem) {
      event.target.querySelector(`[autocomplete="${field}"]`)?.focus();
      return setError(problem);
    }
    const saved = readVisitor();
    saveVisitor({
      name: person.name,
      email: person.email,
      phone: person.phone,
      answers: {
        ...saved.answers,
        shared: {
          ...saved.answers.shared,
          trade: trade.id,
          zip: person.zip,
          jobs,
          jobRate: rate,
          budget: undefined,
        },
      },
    });
    go(2);
  };
  if (order)
    return (
      <div className="narrow" style={{ marginInline: "auto" }}>
        <div className="card">
          <h1 ref={headingRef} tabIndex={-1} style={{ outline: "none", fontSize: "clamp(34px,5vw,52px)" }}>
            Your order is in.
          </h1>
          <p className="lead">
            {"You chose "}
            {plan.name}
            {", with a promise of "}
            {leads}
            {" new calls in 100 days. "}
            <strong>You haven’t been charged.</strong>
            {" We’ll email "}
            {person.email}
            {" a secure payment link for "}
            {money(pay.dueToday)}.
          </p>
          {order.order ? (
            <p className="small">
              {"Order number "}
              {order.order}
            </p>
          ) : null}
          <h2 style={{ fontSize: 28, marginTop: 28 }}>What happens next</h2>
          <NextSteps />
        </div>
        <div className="card" style={{ marginTop: 20 }}>
          {order.alreadyBooked ? (
            <p>You already have a call booked. We’ll go over your order then.</p>
          ) : (
            <>
              <h2 style={{ fontSize: 28 }}>Book your kickoff call</h2>
              <p style={{ margin: "6px 0 18px" }}>It gets you live faster.</p>
              <Calendar token={order.token || undefined} plan={planId} />
            </>
          )}
        </div>
      </div>
    );
  const summary = (
    <aside className="card order" aria-label="Your order">
      <h2>{plan.name}</h2>
      <p className="tag">{plan.tagline}</p>
      <dl>
        <div>
          <dt>First payment</dt>
          <dd className="price">{money(pay.dueToday)}</dd>
        </div>
        {pay.dueToday < pay.regular ? (
          <>
            <div>
              <dt>
                {"Months 2 to "}
                {pay.months}
              </dt>
              <dd>{money(pay.dueToday)}/mo</dd>
            </div>
            <div>
              <dt>
                {"From month "}
                {pay.months + 1}
              </dt>
              <dd>{money(pay.regular)}/mo</dd>
            </div>
          </>
        ) : (
          <div>
            <dt>Every month after</dt>
            <dd>{money(pay.regular)}/mo</dd>
          </div>
        )}
        {goal && (
          <div>
            <dt>Your goal</dt>
            <dd>
              {jobs}
              {" more "}
              {jobWord(trade, jobs)}
              {" a month"}
            </dd>
          </div>
        )}
        <div>
          <dt>Setup fee</dt>
          <dd>$0</dd>
        </div>
        <div>
          <dt>
            {"Ads, paid to "}
            {paidTo(plan.id)}
          </dt>
          <dd>{money(spend)}/mo</dd>
        </div>
      </dl>
      <p className="goal">
        {leads ? (
          <>
            <strong>
              {leads}
              {" new calls"}
            </strong>
            {" promised in 100 days, for "}
            {midSentence(trade.name)}
            {" at "}
            {money(spend)}
            {" a month in ads."}
          </>
        ) : trade ? (
          <>We talk first and tell you what we can promise, before you pay.</>
        ) : (
          <>Tell us your goal to see how many new calls we promise.</>
        )}
      </p>
      <details className="more">
        <summary>Everything included</summary>
        <ul>
          {planFeatures
            .flatMap((item) => item.items)
            .filter(([, fromPlan]) => fromPlan <= planIndex)
            .map(([feature]) => (
              <li key={feature}>{feature}</li>
            ))}
        </ul>
      </details>
    </aside>
  );
  const brief = (
    <p className="brief">
      {plan.name}
      {" plan: "}
      <strong>{money(pay.dueToday)}</strong>
      {" to start"}
    </p>
  );
  return (
    <div className="buy">
      <ol className="crumbs" aria-label="Steps">
        {stepNames.map((item, index) => (
          <li
            key={item}
            aria-current={index === step ? "step" : undefined}
            className={index < step ? "past" : ""}
          >
            {index < step ? (
              <button type="button" onClick={() => go(index)}>
                {item}
              </button>
            ) : (
              <span>{item}</span>
            )}
          </li>
        ))}
      </ol>
      <div className={step < 2 ? "cols2 early" : "cols2"}>
        <div className="card">
          {step === 0 && (
            <form onSubmit={submit}>
              {brief}
              <h1 ref={headingRef} tabIndex={-1} style={{ outline: "none" }}>
                What do you want to grow?
              </h1>
              <p style={{ marginTop: 8 }}>
                Tell us your goal. We’ll work out the new calls, the ad budget and the package.
              </p>
              <TradeSelect
                settings={settings}
                label="Your kind of business"
                value={trade?.id ?? ""}
                onPick={(value) => changeWant(freshWant(findTrade(settings, value)))}
              />
              <JobsAsk
                trade={trade}
                jobs={jobs}
                rate={rate}
                onJobs={(value) => changeWant({ ...want, jobs: value })}
                onRate={(value) => changeWant({ ...want, rate: value })}
              />
              <Answer settings={settings} trade={trade} jobs={jobs} rate={rate} plan={plan}>
                {bestPlan.id !== plan.id && (
                  <p className="fit1">
                    <strong>
                      {bestPlan.name}
                      {" fits this goal "}
                      {settings.plans.indexOf(bestPlan) > planIndex ? "better" : "for less"}.
                    </strong>{" "}
                    <button
                      type="button"
                      className="text-btn"
                      style={{ padding: 0 }}
                      onClick={() => changePlan(bestPlan.id)}
                    >
                      {"Switch to "}
                      {bestPlan.name}
                    </button>
                  </p>
                )}
              </Answer>
              {(!trade || hasPromise(trade)) && (
                <fieldset className="swap">
                  <legend>Your package</legend>
                  {settings.plans.map((item) => (
                    <label key={item.id}>
                      <input
                        type="radio"
                        name="plan"
                        checked={item.id === planId}
                        onChange={() => changePlan(item.id)}
                      />
                      <span>
                        <b>
                          {item.name}
                          {goal && item.id === bestPlan.id && <em className="pill">Fits your goal</em>}
                        </b>
                        <small>{item.fit}</small>
                      </span>
                      <strong>{money(payment(settings, item).dueToday)}</strong>
                    </label>
                  ))}
                </fieldset>
              )}
              {(!trade || hasPromise(trade)) && (
                <>
                  <fieldset className="ticks4">
                    <legend>Is this true for you?</legend>
                    {checks.map(([id, text]) => (
                      <label key={id}>
                        <input
                          type="checkbox"
                          checked={!!ticks[id]}
                          onChange={(event) => {
                            setTicks({ ...ticks, [id]: event.target.checked });
                            setError("");
                          }}
                        />
                        <span>{text}</span>
                      </label>
                    ))}
                  </fieldset>
                  {error && (
                    <p className="error" role="alert">
                      {error}
                    </p>
                  )}
                  <p style={{ marginTop: 24 }}>
                    <button className="btn solid wide">Continue</button>
                  </p>
                </>
              )}
              <p style={{ marginTop: 14, textAlign: "center" }}>
                <Link href="/find-your-plan">Not sure which plan? Answer a few questions</Link>
              </p>
            </form>
          )}
          {step === 1 && (
            <form onSubmit={submit} noValidate>
              {brief}
              <h1 ref={headingRef} tabIndex={-1} style={{ outline: "none" }}>
                Tell us about your business
              </h1>
              <p className="small" style={{ marginTop: 6 }}>
                No account to create. We need all of these.
              </p>
              <Field label="Business name">
                <input autoComplete="organization" value={person.company} onChange={edit("company")} />
              </Field>
              <Field label="Your name">
                <input autoComplete="name" value={person.name} onChange={edit("name")} />
              </Field>
              <Field label="Email">
                <input type="email" autoComplete="email" value={person.email} onChange={edit("email")} />
              </Field>
              <Field label="Phone">
                <input type="tel" autoComplete="tel" value={person.phone} onChange={edit("phone")} />
              </Field>
              <Field label="Business ZIP code">
                <input
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={5}
                  value={person.zip}
                  onChange={(event) => setPerson({ ...person, zip: event.target.value.replace(/\D/g, "") })}
                />
              </Field>
              <Trap set={(value) => setPerson({ ...person, website: value })} />
              {error && (
                <p className="error" role="alert">
                  {error}
                </p>
              )}
              <div className="nav-row">
                <button type="button" className="text-btn" onClick={() => go(0)}>
                  Back
                </button>
                <button className="btn solid">Continue</button>
              </div>
            </form>
          )}
          {step === 2 && (
            <form
              onSubmit={async (event) => {
                event.preventDefault();
                if (!agreed) return setError("Tick the box to agree to the payments and terms.");
                setBusy(true);
                setError("");
                const reply = await placeOrder({
                  ...person,
                  trade: trade.id,
                  plan: planId,
                  jobs,
                  ...(rate ? { jobRate: rate } : {}),
                  agreed: terms,
                  ready: true,
                });
                if (reply.ok && reply.payUrl) {
                  // The Back button then opens the payment page of this order, not a second order.
                  addEventListener("pageshow", (event) => event.persisted && location.replace(reply.payPage));
                  location.href = reply.payUrl;
                  return;
                }
                setBusy(false);
                if (!reply.ok) return setError(reply.error ?? "Please try again.");
                moved.current = true;
                setOrder(reply);
              }}
            >
              <h1 ref={headingRef} tabIndex={-1} style={{ outline: "none" }}>
                Check your order
              </h1>
              <p style={{ marginTop: 10 }}>
                <strong>{person.company}</strong>
                <br />
                {person.name}
                {", "}
                {person.email}
                {", "}
                {person.phone}{" "}
                <button type="button" className="text-btn" style={{ padding: 0 }} onClick={() => go(1)}>
                  Change
                </button>
              </p>
              <div className="pout">
                <p>We promise you</p>
                <p className="score">
                  {leads}
                  {" new calls"}
                </p>
                <p>
                  <strong>in 100 days</strong>
                  {", for "}
                  {midSentence(trade.name)}
                  {" at "}
                  {money(spend)}
                  {" a month in ads."}
                </p>
                <p className="small" style={{ marginTop: 8 }}>
                  {"Your goal is "}
                  {jobs}
                  {" more "}
                  {jobWord(trade, jobs)}
                  {" a month. That’s a goal, not a promise. "}
                  <button type="button" className="text-btn" style={{ padding: 0 }} onClick={() => go(0)}>
                    Change
                  </button>
                </p>
              </div>
              <h2 style={{ fontSize: 24, marginTop: 24 }}>What you’re agreeing to</h2>
              <ul className="terms">
                {terms.split("\n").map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <label className="agree" style={{ fontSize: 17, color: "var(--ink)" }}>
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(event) => {
                    setAgreed(event.target.checked);
                    setError("");
                  }}
                />
                <span>
                  {"I agree to these monthly charges and terms, and to the "}
                  <Link href="/terms" target="_blank" rel="noopener">
                    website terms
                  </Link>
                  .
                </span>
              </label>
              {error && (
                <p className="error" role="alert">
                  {error}
                </p>
              )}
              <p style={{ marginTop: 22 }}>
                <button className="btn solid wide" disabled={busy}>
                  {busy
                    ? "One moment…"
                    : live
                      ? `Continue to payment, ${money(pay.dueToday)}`
                      : "Place my order"}
                </button>
              </p>
              <p className="small" style={{ marginTop: 12, textAlign: "center" }}>
                {live
                  ? "You pay on our secure payment page. This website never sees your card number."
                  : "You won’t be charged now. We’ll email you a secure payment link."}
              </p>
              <button type="button" className="text-btn" onClick={() => go(1)}>
                Back
              </button>
            </form>
          )}
        </div>
        {summary}
      </div>
      <p style={{ textAlign: "center", marginTop: 26 }}>
        {"Questions first? "}
        <Link href="/contact">
          <strong>Book a free call</strong>
        </Link>
      </p>
    </div>
  );
}

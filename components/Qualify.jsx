/** @jsxImportSource @/lib/wording */
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Calendar } from "@/components/Calendar";
import { Choices, Field, Progress, Slider, TextConsent, Trap } from "@/components/Fields";
import { TradePicker } from "@/components/TradePicker";
import { sendLead } from "@/lib/api";
import { activeOffer, currentFee, findTrade, longDate, midSentence, money } from "@/lib/pricing";
import { readVisitor, saveVisitor, track } from "@/lib/visitor";

const teamSizes = [
  ["1-2", "1 or 2 people"],
  ["3-6", "3 to 6 people"],
  ["7+", "7 or more people"],
];

const crewSizes = [
  ["one", "One crew or location"],
  ["many", "Several crews or locations, with office staff"],
];

const NavRow = ({ at, set, text = "Next", busy }) => (
  <div className="nav-row">
    {at > 0 ? (
      <button type="button" className="text-btn" onClick={() => set(at - 1)}>
        Back
      </button>
    ) : (
      <span />
    )}
    <button className="btn" disabled={busy}>
      {text}
    </button>
  </div>
);

export function Qualify({ settings }) {
  const [answers, setAnswers] = useState({ budget: 1500 });
  const [prefilled, setPrefilled] = useState([]);
  const [at, setAt] = useState(0);
  const [person, setPerson] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    textConsent: false,
    website: "",
  });
  const [outcome, setOutcome] = useState(null);
  const [token, setToken] = useState();
  const [alreadyBooked, setAlreadyBooked] = useState(false);
  const [listed, setListed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const headingRef = useRef(null);
  const moved = useRef(false);
  const budgetSet = useRef(false);
  useEffect(() => {
    const saved = readVisitor();
    const params = new URLSearchParams(location.search);
    const shared = saved.answers.shared ?? {};
    const known = { ...(saved.answers.qualify ?? {}), ...shared };
    if (settings.trades.some((item) => item.id === params.get("trade"))) {
      known.trade = params.get("trade");
    }
    if (/^\d{5}$/.test(params.get("zip") ?? "")) {
      known.zip = params.get("zip");
    }
    if (["1-2", "3-6", "7+"].includes(params.get("team") ?? "")) {
      known.team = params.get("team");
      known.crews ??= "one";
    }
    if (params.get("team") === "multi") {
      known.team = "7+";
      known.crews = "many";
    }
    if (Number(params.get("budget")) > 0) {
      known.budget = Number(params.get("budget"));
    }
    if (params.has("missed") && Number(params.get("missed")) >= 0 && Number(params.get("missed")) <= 10) {
      known.missed = Number(params.get("missed"));
    }
    const filled = [
      known.trade && known.zip && "where",
      known.team && known.crews && "team",
      known.budget && "budget",
      known.missed !== undefined && "missed",
    ].filter(Boolean);
    budgetSet.current = !!known.budget;
    setAnswers({ budget: 1500, ...known });
    setPrefilled(filled);
    setPerson((prev) => ({
      ...prev,
      name: saved.name ?? "",
      email: saved.email ?? "",
      phone: saved.phone ?? "",
    }));
    track("qualify_started", { trade: known.trade ?? "" });
  }, []);
  useEffect(() => {
    if (moved.current) {
      headingRef.current?.focus();
    }
  }, [at, outcome]);
  const steps = ["where", "team", "budget", "missed", "you"].filter((item) => !prefilled.includes(item));
  const step = steps[Math.min(at, steps.length - 1)];
  const next = (changes = {}) => {
    const updated = { ...answers, ...changes };
    if (step === "where" && !(updated.trade && /^\d{5}$/.test(updated.zip ?? ""))) {
      return setError(updated.trade ? "Enter a 5-digit ZIP code." : "Please choose your kind of business.");
    }
    if (step === "team" && !(updated.team && updated.crews)) return setError("Please answer both parts.");
    setError("");
    setAnswers(updated);
    moved.current = true;
    if (step === "budget") budgetSet.current = true;
    saveVisitor({
      answers: {
        ...readVisitor().answers,
        qualify: { ...updated, budget: budgetSet.current ? updated.budget : undefined },
      },
    });
    setAt(at + 1);
  };
  const restart = () => {
    setPrefilled([]);
    setAt(0);
    setOutcome(null);
    setError("");
  };
  const trade = answers.trade ? findTrade(settings, answers.trade) : null;
  return outcome ? (
    <div className="quiz" style={{ maxWidth: 760 }}>
      <div className="card">
        {outcome.route === "C" ? (
          <>
            <h2 ref={headingRef} tabIndex={-1} style={{ outline: "none" }}>
              {outcome.reason === "budget" ? "Not ready yet, and that’s OK." : "The numbers don’t work yet."}
            </h2>
            <p className="mt-s" style={{ fontSize: 20 }}>
              {outcome.reason === "budget" ? (
                <>
                  {"Businesses like yours need at least "}
                  <strong>
                    {money(outcome.minimum)}
                    {" a month"}
                  </strong>
                  {" in ad spend for this to work. Less than that rarely brings enough calls."}
                </>
              ) : (
                <>
                  From your answers, we can’t show that you’d get at least double your money back. We’d rather
                  tell you now.
                </>
              )}
            </p>
            <p className="mt-s">
              Start with these free steps. They cost nothing and make ads work better later.
            </p>
            <p className="mt-s">
              <Link className="btn solid" href="/checklist">
                See the free checklist
              </Link>
            </p>
            <p className="mt-s">
              {listed ? (
                <strong role="status">
                  Done. We’ll get in touch when you tell us you’re ready, and send one email a month until
                  then.
                </strong>
              ) : (
                <button
                  type="button"
                  className="text-btn"
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true);
                    const reply = await sendLead({ type: "notify", name: person.name, email: person.email });
                    setBusy(false);
                    reply.ok ? setListed(true) : setError(reply.error ?? "");
                  }}
                >
                  Keep me on the list for when I’m ready
                </button>
              )}
            </p>
          </>
        ) : (
          <>
            <p>Your plan</p>
            <h2 ref={headingRef} tabIndex={-1} style={{ outline: "none", fontSize: "clamp(38px,6vw,56px)" }}>
              {outcome.plan.name}
            </h2>
            <p style={{ marginTop: 10 }}>
              <span className="price">{money(currentFee(settings, outcome.plan))}</span>
              {" a month, plus "}
              {money(answers.budget)}
              {" a month in ad spend"}
            </p>
            {activeOffer(settings) && currentFee(settings, outcome.plan) < outcome.plan.fee && (
              <p className="small">
                {"For your first "}
                {settings.offer.months}
                {" months, then "}
                {money(outcome.plan.fee)}
                {". Sign up by "}
                {longDate(settings.offer.end)}.
              </p>
            )}
            {outcome.promised ? (
              <p className="result-line">
                <strong>
                  {outcome.leads}
                  {" leads in 100 days"}
                </strong>
                {", for "}
                {midSentence(trade.name)}
                {" at "}
                {money(answers.budget)}
                {" a month in ads. "}If we miss the number, you pay no management fee until the leads arrive.
                You still pay Google and Meta for your ads. <Link href="/plans#promise">Full terms</Link>
              </p>
            ) : (
              <p className="result-line">
                {"We don’t have a lead number for "}
                {trade?.id === "other" ? "your kind of business" : midSentence(trade.name)}
                {" yet, so we won’t guess. We’ll set it with you on the call, before you pay anything."}
              </p>
            )}
            <p className="mt-s">
              {outcome.plan.fit} <Link href="/plans#compare">See everything in it</Link>
            </p>
            {outcome.concierge && (
              <p className="mt-s">
                <strong>
                  {"You miss about "}
                  {answers.missed}
                  {" of every 10 calls."}
                </strong>
                {
                  " The Growth plan includes an AI receptionist that answers every call. Ask about it on yours."
                }
              </p>
            )}
            <p
              className="mt-s"
              style={{ display: "flex", flexWrap: "wrap", gap: "12px 22px", alignItems: "center" }}
            >
              {outcome.promised ? (
                <>
                  <Link className="btn solid" href={`/buy/${outcome.plan.id}`}>
                    {"Get "}
                    {outcome.plan.name}
                    {" now"}
                  </Link>
                  <span>or pick a time to talk first, below.</span>
                </>
              ) : (
                <strong>Pick a time below. The call is free.</strong>
              )}
            </p>
          </>
        )}
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <button type="button" className="text-btn" onClick={restart}>
          Change my answers
        </button>
      </div>
      {outcome.route !== "C" && (
        <div className="card" style={{ marginTop: 20 }}>
          {alreadyBooked ? (
            <>
              <h3>You already have a call booked.</h3>
              <p className="mt-s">
                Use the link in your confirmation email to change it, or call us at (318) 508-8416.
              </p>
            </>
          ) : (
            <Calendar token={token} inPerson={outcome.route === "A"} plan={outcome.plan.id} />
          )}
        </div>
      )}
    </div>
  ) : (
    <div className="quiz">
      <div className="card">
        <Progress at={Math.min(at, steps.length - 1) + 1} of={steps.length} />
        {step === "where" && (
          <form
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              next();
            }}
          >
            <h2 ref={headingRef} tabIndex={-1} style={{ outline: "none" }}>
              What’s your business, and where are you?
            </h2>
            <TradePicker
              settings={settings}
              value={answers.trade}
              onPick={(value) => {
                setAnswers({ ...answers, trade: value });
                setError("");
              }}
            />
            <Field label="Business ZIP code">
              <input
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={5}
                placeholder="75034"
                value={answers.zip ?? ""}
                onChange={(event) => setAnswers({ ...answers, zip: event.target.value.replace(/\D/g, "") })}
              />
            </Field>
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
            <div className="nav-row">
              <span />
              <button className="btn">Next</button>
            </div>
          </form>
        )}
        {step === "team" && (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              next();
            }}
          >
            <h2 ref={headingRef} tabIndex={-1} style={{ outline: "none" }}>
              How big is your team?
            </h2>
            <Choices
              label="Team size"
              options={teamSizes}
              value={answers.team}
              onPick={(value) => setAnswers({ ...answers, team: value })}
            />
            <h3 style={{ marginTop: 26 }}>How many crews or locations?</h3>
            <Choices
              label="Crews or locations"
              options={crewSizes}
              value={answers.crews}
              onPick={(value) => setAnswers({ ...answers, crews: value })}
            />
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
            <NavRow at={at} set={setAt} />
          </form>
        )}
        {step === "budget" && (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              next();
            }}
          >
            <h2 ref={headingRef} tabIndex={-1} style={{ outline: "none" }}>
              How much can you spend on ads each month?
            </h2>
            <p className="help">This goes to Google and Meta, not to us.</p>
            <Slider
              label="Ad budget each month"
              value={answers.budget}
              min={500}
              max={1e4}
              step={50}
              show={(value) => money(value) + (value >= 1e4 ? "+" : "")}
              onChange={(value) => setAnswers({ ...answers, budget: value })}
            />
            <NavRow at={at} set={setAt} />
          </form>
        )}
        {step === "missed" && (
          <div>
            <h2 ref={headingRef} tabIndex={-1} style={{ outline: "none" }}>
              Out of 10 calls, how many do you miss?
            </h2>
            <p className="help">Your best guess is fine.</p>
            <Choices
              label="Calls missed out of 10"
              look="ten"
              options={Array.from({ length: 11 }, (value, index) => [index, String(index)])}
              value={answers.missed}
              onPick={(value) => next({ missed: value })}
            />
            <div className="nav-row">
              {at > 0 ? (
                <button type="button" className="text-btn" onClick={() => setAt(at - 1)}>
                  Back
                </button>
              ) : (
                <span />
              )}
            </div>
          </div>
        )}
        {step === "you" && (
          <form
            onSubmit={async (event) => {
              event.preventDefault();
              setBusy(true);
              setError("");
              const reply = await sendLead({
                type: "qualify",
                ...person,
                answers: {
                  trade: answers.trade,
                  zip: answers.zip,
                  team: answers.crews === "many" ? "multi" : answers.team,
                  budget: answers.budget,
                  missed: answers.missed,
                  ...(answers.jobValue ? { jobValue: Number(answers.jobValue) } : {}),
                },
              });
              setBusy(false);
              if (!reply.ok || !reply.outcome) return setError(reply.error ?? "Please try again.");
              const saved = readVisitor();
              saveVisitor({
                name: person.name,
                email: person.email,
                phone: person.phone,
                answers: {
                  ...saved.answers,
                  shared: {
                    ...saved.answers.shared,
                    trade: answers.trade,
                    zip: answers.zip,
                    budget: answers.budget,
                  },
                },
              });
              moved.current = true;
              setOutcome(reply.outcome);
              setToken(reply.token);
              setAlreadyBooked(!!reply.alreadyBooked);
            }}
          >
            <h2 ref={headingRef} tabIndex={-1} style={{ outline: "none" }}>
              Where should we send your plan?
            </h2>
            <Field label="Your name">
              <input
                required
                autoComplete="name"
                value={person.name}
                onChange={(event) => setPerson({ ...person, name: event.target.value })}
              />
            </Field>
            <Field label="Company" note="(optional)">
              <input
                autoComplete="organization"
                value={person.company}
                onChange={(event) => setPerson({ ...person, company: event.target.value })}
              />
            </Field>
            <Field label="Email">
              <input
                required
                type="email"
                autoComplete="email"
                value={person.email}
                onChange={(event) => setPerson({ ...person, email: event.target.value })}
              />
            </Field>
            <Field label="Phone">
              <input
                required
                type="tel"
                autoComplete="tel"
                value={person.phone}
                onChange={(event) => setPerson({ ...person, phone: event.target.value })}
              />
            </Field>
            <TextConsent
              on={person.textConsent}
              set={(value) => setPerson({ ...person, textConsent: value })}
            />
            <Trap set={(value) => setPerson({ ...person, website: value })} />
            <p className="small" style={{ marginTop: 14 }}>
              {"A person may call you about your plan. See our "}
              <Link href="/privacy">privacy policy</Link>.
            </p>
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
            <NavRow at={at} set={setAt} text={busy ? "One moment…" : "Show my plan"} busy={busy} />
          </form>
        )}
        {prefilled.length > 0 && (
          <p className="small" style={{ marginTop: 16 }}>
            {"We filled in answers you already gave us. "}
            <button type="button" className="text-btn" style={{ padding: 0 }} onClick={restart}>
              Review them
            </button>
          </p>
        )}
      </div>
    </div>
  );
}

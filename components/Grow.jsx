/** @jsxImportSource @/lib/wording */
"use client";

import { useEffect, useRef, useState } from "react";
import { Calendar } from "@/components/Calendar";
import { Choices, Field, Progress, Slider, TextConsent, Trap } from "@/components/Fields";
import { TradePicker } from "@/components/TradePicker";
import { sendLead } from "@/lib/api";
import { useSiteData } from "@/components/SiteData";
import { findTrade, hasPromise, money, valueEstimate } from "@/lib/pricing";
import { readVisitor, saveVisitor, track } from "@/lib/visitor";
import { groupWords } from "@/lib/words";

const teamSizes = [
  ["basic", "Just me, or 2 of us"],
  ["core", "3 to 6 people"],
  ["growth", "7 or more people"],
  ["full", "Several crews or locations"],
];

export function Grow({ settings }) {
  const { planFeatures } = useSiteData();
  const [step, setStep] = useState(0);
  const [trade, setTrade] = useState("");
  const [team, setTeam] = useState("");
  const [jobs, setJobs] = useState(6);
  const [jobValue, setJobValue] = useState("");
  const [person, setPerson] = useState({ name: "", email: "", phone: "", textConsent: false, website: "" });
  const [token, setToken] = useState();
  const [alreadyBooked, setAlreadyBooked] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const headingRef = useRef(null);
  const moved = useRef(false);
  const info = trade ? findTrade(settings, trade) : null;
  const words = groupWords(info?.group ?? "home");
  const result = trade
    ? valueEstimate(settings, {
        trade,
        jobs,
        ...(Number(jobValue) > 0 ? { jobValue: Number(jobValue) } : {}),
      })
    : null;
  const plan = settings.plans.find((item) => item.id === team) ?? settings.plans[0];
  const planIndex = settings.plans.indexOf(plan);
  useEffect(() => {
    const saved = readVisitor();
    const fromUrl = new URLSearchParams(location.search).get("trade");
    if (fromUrl && settings.trades.some((item) => item.id === fromUrl)) {
      setTrade(fromUrl);
      setJobs(groupWords(findTrade(settings, fromUrl).group).start);
      setStep(1);
    }
    setPerson((prev) => ({
      ...prev,
      name: saved.name ?? "",
      email: saved.email ?? "",
      phone: saved.phone ?? "",
    }));
    track("tool_started", { tool: "grow" });
  }, []);
  useEffect(() => {
    if (moved.current) {
      headingRef.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0 });
    }
  }, [step]);
  const go = (value) => {
    moved.current = true;
    setError("");
    setStep(value);
    track("tool_step", { tool: "grow", step: value });
  };
  const Heading = ({ children }) => (
    <h1 ref={headingRef} tabIndex={-1} className="ask1">
      {children}
    </h1>
  );
  const backButton = (
    <button type="button" className="text-btn" onClick={() => go(step - 1)}>
      Back
    </button>
  );
  return step === 6 && result ? (
    <div className="quiz">
      <div className="card">
        <Heading>{person.name.split(" ")[0]}, here’s your plan.</Heading>
        <p className="goalbar">
          <span>Your goal</span>
          <strong>
            {jobs}
            {" more "}
            {jobs === 1 ? words.one : words.many}
            {" a month"}
          </strong>
          <span>
            {"worth about "}
            {money(result.revenue)}
          </span>
        </p>
        <h2 style={{ fontSize: 26, marginTop: 26 }}>
          {"The "}
          {plan.name}
          {" package fits you"}
        </h2>
        <p>{plan.fit}</p>
        {planFeatures.slice(0, 3).map((item) => {
          const features = item.items.filter(([, fromPlan]) => fromPlan <= planIndex);
          return (
            features.length > 0 && (
              <div key={item.id} className={`pack ${item.id}`}>
                <h3>{item.name}</h3>
                <ul>
                  {features.map(([feature]) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            )
          );
        })}
        <p className="result-line">
          {hasPromise(info) ? (
            <>
              <strong>We promise you new calls, in writing.</strong>
              {
                " The number depends on what you do and your ad budget. If we miss it, you don’t pay our fee until the calls come in. You still pay for your ads. We’ll work out your number when we talk."
              }
            </>
          ) : (
            "When we talk, we’ll tell you what we can promise, before you pay anything."
          )}
        </p>
        <p className="mt-s">
          We’ll go over the price and your numbers on the call. It’s free, and you don’t have to buy anything.
        </p>
        <p className="mt-s">
          <a className="btn wide" href="#call">
            Pick a time to talk
          </a>
        </p>
      </div>
      <div className="card" id="call" style={{ marginTop: 18 }}>
        {alreadyBooked ? (
          <p>You already have a call booked. We’ll go over this then.</p>
        ) : (
          <>
            <h2 style={{ fontSize: 26, marginBottom: 14 }}>Book your free call</h2>
            <Calendar token={token} plan={plan.id} />
          </>
        )}
      </div>
    </div>
  ) : (
    <div className="quiz">
      <div className="card">
        {step < 4 && <Progress at={step + 1} of={4} />}
        {step === 0 && (
          <>
            <Heading>What kind of business do you run?</Heading>
            <TradePicker
              settings={settings}
              value={trade}
              onPick={(value) => {
                setTrade(value);
                setJobs(groupWords(findTrade(settings, value).group).start);
                setJobValue("");
                go(1);
              }}
            />
          </>
        )}
        {step === 1 && (
          <>
            <Heading>How big is your team?</Heading>
            <Choices
              label="Team size"
              options={teamSizes}
              value={team}
              onPick={(value) => {
                setTeam(value);
                go(2);
              }}
            />
            {backButton}
          </>
        )}
        {step === 2 && (
          <>
            <Heading>
              {"How many more "}
              {words.many}
              {" can you take on each month?"}
            </Heading>
            <p className="bignum">{jobs}</p>
            <Slider
              label={`More ${words.many} each month`}
              value={jobs}
              min={1}
              max={words.max}
              step={words.step}
              show={String}
              onChange={setJobs}
            />
            <p className="mt-s">
              <button type="button" className="btn solid wide" onClick={() => go(3)}>
                Next
              </button>
            </p>
            {backButton}
          </>
        )}
        {step === 3 && (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (!result) return setError("A rough number is fine.");
              go(4);
              track("result_viewed", { tool: "grow", trade });
            }}
          >
            <Heading>
              {"What’s one "}
              {words.one}
              {" worth to you?"}
            </Heading>
            <p className="help">
              {info?.jobValue
                ? `Leave it empty to use the average, about ${money(info.jobValue)}.`
                : "Your average. A rough number is fine."}
            </p>
            <Field label="Dollars">
              <input
                inputMode="numeric"
                value={jobValue}
                placeholder={info?.jobValue ? String(info.jobValue) : words.money}
                onChange={(event) => {
                  setJobValue(event.target.value.replace(/\D/g, "").slice(0, 7));
                  setError("");
                }}
              />
            </Field>
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
            <p className="mt-s">
              <button className="btn solid wide">See how much I could make</button>
            </p>
            {backButton}
          </form>
        )}
        {step === 4 && result && (
          <>
            <p>
              {jobs}
              {" more "}
              {jobs === 1 ? words.one : words.many}
              {" a month could bring in about"}
            </p>
            <p className="score">{money(result.revenue)}</p>
            <Heading>more every month</Heading>
            <p className="mt-s">
              {"That’s about "}
              <strong>
                {money(12 * result.revenue)}
                {" a year"}
              </strong>
              , before your own costs.
            </p>
            <p className="mt-s">
              <button type="button" className="btn wide" onClick={() => go(5)}>
                Show me how to get there
              </button>
            </p>
            <p className="small" style={{ marginTop: 12 }}>
              An estimate from your answers, not a promise.
            </p>
            {backButton}
          </>
        )}
        {step === 5 && (
          <form
            onSubmit={async (event) => {
              event.preventDefault();
              if (!person.name.trim()) return setError("Add your name.");
              if (person.phone.replace(/\D/g, "").replace(/^1/, "").length !== 10)
                return setError("Enter a 10-digit phone number.");
              if (!/^\S+@\S+\.\S+$/.test(person.email)) return setError("Check your email address.");
              setBusy(true);
              setError("");
              const reply = await sendLead({
                type: "tool",
                tool: "value",
                ...person,
                answers: {
                  trade,
                  jobs,
                  team: plan.id,
                  from: "dm",
                  ...(Number(jobValue) > 0 ? { jobValue: Number(jobValue) } : {}),
                },
              });
              setBusy(false);
              if (!reply.ok) return setError(reply.error ?? "Please try again.");
              const saved = readVisitor();
              saveVisitor({
                name: person.name,
                email: person.email,
                phone: person.phone,
                answers: { ...saved.answers, shared: { ...saved.answers.shared, trade } },
              });
              setToken(reply.token || undefined);
              setAlreadyBooked(!!reply.alreadyBooked);
              go(6);
            }}
            noValidate
          >
            <Heading>Where should we send your plan?</Heading>
            <p className="help">You’ll see the package that fits you on the next screen.</p>
            <Field label="Your name">
              <input
                autoComplete="name"
                value={person.name}
                onChange={(event) => setPerson({ ...person, name: event.target.value })}
              />
            </Field>
            <Field label="Phone">
              <input
                type="tel"
                autoComplete="tel"
                value={person.phone}
                onChange={(event) => setPerson({ ...person, phone: event.target.value })}
              />
            </Field>
            <Field label="Email">
              <input
                type="email"
                autoComplete="email"
                value={person.email}
                onChange={(event) => setPerson({ ...person, email: event.target.value })}
              />
            </Field>
            <TextConsent
              on={person.textConsent}
              set={(value) => setPerson({ ...person, textConsent: value })}
            />
            <Trap set={(value) => setPerson({ ...person, website: value })} />
            <p className="small" style={{ marginTop: 12 }}>
              {"A person may call you about your plan. See our "}
              <a href="/privacy">privacy policy</a>.
            </p>
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
            <p className="mt-s">
              <button className="btn wide" disabled={busy}>
                {busy ? "One moment…" : "Show my plan"}
              </button>
            </p>
            {backButton}
          </form>
        )}
      </div>
    </div>
  );
}

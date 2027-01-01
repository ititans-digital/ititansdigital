/** @jsxImportSource @/lib/wording */
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Explore } from "@/components/Explore";
import { Choices, Field, Progress, Slider, TextConsent, Trap } from "@/components/Fields";
import { FormFields, nobody, useForm } from "@/components/FormFields";
import { TradePicker } from "@/components/TradePicker";
import { checkWebsite, sendLead } from "@/lib/api";
import { eligibility, findTrade, midSentence, missedCallCost, money } from "@/lib/pricing";
import { readVisitor, saveVisitor, track } from "@/lib/visitor";

const states =
  "Alabama,Alaska,Arizona,Arkansas,California,Colorado,Connecticut,Delaware,District of Columbia,Florida,Georgia,Hawaii,Idaho,Illinois,Indiana,Iowa,Kansas,Kentucky,Louisiana,Maine,Maryland,Massachusetts,Michigan,Minnesota,Mississippi,Missouri,Montana,Nebraska,Nevada,New Hampshire,New Jersey,New Mexico,New York,North Carolina,North Dakota,Ohio,Oklahoma,Oregon,Pennsylvania,Rhode Island,South Carolina,South Dakota,Tennessee,Texas,Utah,Vermont,Virginia,Washington,West Virginia,Wisconsin,Wyoming".split(
    ",",
  );

function Result({ tool, answers, settings, card }) {
  if (tool === "lsa-check") {
    const trade = findTrade(settings, answers.trade);
    const check = eligibility(answers, trade);
    if (check.level === "state")
      return (
        <>
          <h2>Not in your state yet.</h2>
          <p className="mt-s">
            {"Google only offers these ads for "}
            {midSentence(trade.name)}
            {" in "}
            {trade.states.join(" and ")}
            {" right now. Search ads, Google Maps and your website can still bring you calls."}
          </p>
        </>
      );
    const heading = {
      likely: "You’re likely eligible.",
      nearly: "You’re nearly there.",
      notyet: "Not yet, but you can fix this.",
    }[check.level];
    return (
      <>
        <h2>{heading}</h2>
        <p className="mt-s">
          {check.missing.length
            ? `Fix ${check.missing.length === 1 ? "this" : "these"} before you apply for Google Local Services Ads:`
            : "You have the main things Google asks for before you can run Local Services Ads."}
        </p>
        {check.missing.length > 0 && (
          <ul className="rows">
            {check.missing.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
              </li>
            ))}
          </ul>
        )}
        <p className="small mt-s">
          Only Google can approve a business and give it the Google Verified badge. It may also run background
          checks.
        </p>
      </>
    );
  }
  if (tool === "missed-calls") {
    const cost = missedCallCost(answers);
    return (
      <>
        <p>Missed calls could be costing you</p>
        <p className="score">{money(cost.revenue)}</p>
        <p style={{ fontSize: 20 }}>
          <strong>every month</strong>
        </p>
        <p className="mt-s">
          {"That’s about "}
          {Math.round(cost.missedPerMonth)}
          {" missed calls a month. At your own win rate, "}
          {cost.jobs < 1
            ? "less than 1 job"
            : `about ${Math.round(cost.jobs)} job${Math.round(cost.jobs) === 1 ? "" : "s"}`}
          .
        </p>
      </>
    );
  }
  if (tool === "scorecard" && card) {
    const worst = card.checks.find((item) => !item.ok);
    return (
      <>
        <p>
          {card.url}
          {" scored"}
        </p>
        <p className="score">
          {card.score}
          <span style={{ fontSize: 28, letterSpacing: 0 }}>{" out of 100"}</span>
        </p>
        {worst ? (
          <>
            <h3 style={{ marginTop: 20 }}>
              {"Biggest problem: "}
              {worst.title.toLowerCase()}
              {" is missing"}
            </h3>
            <p style={{ marginTop: 6 }}>{worst.why}</p>
            <p className="small mt-s">
              {"We found "}
              {card.checks.filter((item) => !item.ok).length}
              {" things to fix out of "}
              {card.checks.length}
              {" we checked."}
            </p>
          </>
        ) : (
          <p className="mt-s">You passed every check. Nice work.</p>
        )}
        {!card.google && <p className="small mt-s">This score covers your website only.</p>}
      </>
    );
  }
  return null;
}

export function Tool({ tool, settings, trade, adPage }) {
  const [at, setAt] = useState(0);
  const [answers, setAnswers] = useState(trade && tool === "lsa-check" ? { trade } : {});
  const isFood = findTrade(settings, answers.trade).group === "food";
  const questions =
    tool === "lsa-check"
      ? [
          { key: "trade", ask: "What kind of business do you run?", kind: "trade" },
          { key: "state", ask: "Which state do you work in?", kind: "state" },
          ...(isFood
            ? []
            : [
                {
                  key: "license",
                  ask: "Do you have the license your state requires?",
                  kind: "choice",
                  options: [
                    ["yes", "Yes"],
                    ["no", "No"],
                    ["none", "My state doesn’t require one"],
                    ["unsure", "I’m not sure"],
                  ],
                },
                {
                  key: "insurance",
                  ask: "Do you have the liability insurance your work needs?",
                  kind: "choice",
                  options: [
                    ["yes", "Yes"],
                    ["no", "No"],
                  ],
                },
              ]),
          {
            key: "profile",
            ask: "Is your business on Google Maps?",
            help: "This is your free Google Business Profile.",
            kind: "choice",
            options: [
              ["verified", "Yes, and it’s verified"],
              ["unverified", "Yes, but it’s not verified"],
              ["no", "No"],
            ],
          },
        ]
      : tool === "missed-calls"
        ? [
            {
              key: "calls",
              ask: "How many calls do you get in a week?",
              kind: "slider",
              min: 5,
              max: 200,
              by: 5,
              start: 30,
              show: String,
            },
            {
              key: "missed",
              ask: "Out of 10 calls, how many do you miss?",
              help: "Count nights, weekends and busy times.",
              kind: "ten",
            },
            {
              key: "jobValue",
              ask: "What’s a typical job worth?",
              help: "Your average is fine.",
              kind: "money",
            },
            { key: "winRate", ask: "Out of 10 callers you do talk to, how many hire you?", kind: "ten" },
          ]
        : [
            {
              key: "business",
              ask: "What’s your business name?",
              kind: "text",
              hint: "As it shows on Google",
            },
            { key: "zip", ask: "What’s your business ZIP code?", kind: "zip" },
            { key: "site", ask: "What’s your website address?", kind: "text", hint: "mycompany.com" },
          ];
  const [stage, setStage] = useState("ask");
  const [card, setCard] = useState(null);
  const [checkId, setCheckId] = useState("");
  const [token, setToken] = useState();
  const form = useForm(tool);
  const [person, setPerson] = useState(nobody);
  /** A phone number we need is asked with the name. Otherwise it gets its own step after it. */
  const phone = form.fields.find(({ id }) => id === "phone");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const started = useRef(false);
  const headingRef = useRef(null);
  const moved = useRef(false);
  useEffect(() => {
    const saved = readVisitor();
    const lastAnswers = saved.answers[tool];
    const fromUrl = new URLSearchParams(location.search).get("trade");
    const startTrade = fromUrl && settings.trades.some((item) => item.id === fromUrl) ? fromUrl : trade;
    const shared = { ...(saved.answers.shared ?? {}), ...lastAnswers };
    if (startTrade) {
      shared.trade = startTrade;
    }
    setAnswers(
      Object.fromEntries(
        questions
          .filter((item) => shared[item.key] !== undefined)
          .map((item) => [item.key, shared[item.key]]),
      ),
    );
    setPerson((prev) => ({
      ...prev,
      name: saved.name ?? "",
      email: saved.email ?? "",
      phone: saved.phone ?? "",
    }));
    const lastStep = saved.steps[tool];
    if (lastAnswers && lastStep) {
      started.current = true;
      setAt(Math.min(lastStep, questions.length - 1));
    }
  }, [tool]);
  useEffect(() => {
    if (moved.current) {
      headingRef.current?.focus();
    }
  }, [at, stage]);
  const question = questions[at];
  const value = answers[question.key] ?? (question.kind === "slider" ? question.start : undefined);
  const next = async (picked) => {
    const answer = picked ?? value;
    if (
      question.kind === "zip"
        ? !/^\d{5}$/.test(answer ?? "")
        : question.kind === "money"
          ? !(Number(answer) > 0)
          : question.kind !== "slider" && (answer === undefined || String(answer).trim() === "")
    )
      return setError(question.kind === "zip" ? "Enter a 5-digit ZIP code." : "Please answer to continue.");
    setError("");
    moved.current = true;
    const updated = { ...answers, [question.key]: question.kind === "money" ? Number(answer) : answer };
    setAnswers(updated);
    if (!started.current) {
      started.current = true;
      track("tool_started", { tool, trade: updated.trade ?? "" });
    }
    track("tool_step", { tool, step: at + 1 });
    const last = at === questions.length - 1;
    const saved = readVisitor();
    const shared = { ...saved.answers.shared };
    for (const key of ["trade", "zip", "jobValue", "missed"]) {
      if (updated[key] !== undefined) {
        shared[key] = updated[key];
      }
    }
    saveVisitor({
      answers: { ...saved.answers, [tool]: updated, shared },
      steps: { ...saved.steps, [tool]: last ? 0 : at + 1 },
    });
    if (!last) return setAt(at + 1);
    if (tool === "scorecard") {
      setBusy(true);
      const reply = await checkWebsite({
        business: updated.business,
        zip: updated.zip,
        website: updated.site,
      });
      setBusy(false);
      if (!reply.ok) return setError(reply.error ?? "");
      setCard(reply.card);
      setCheckId(reply.id);
    }
    setStage("result");
    track("result_viewed", { tool, trade: updated.trade ?? "" });
  };
  const planLink = (
    <Link className="btn wide" href="/find-your-plan">
      See which plan fits
    </Link>
  );
  return stage === "ask" ? (
    <div className="quiz">
      <form
        className="card"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          next();
        }}
      >
        <Progress at={at + 1} of={questions.length} />
        <h2 ref={headingRef} tabIndex={-1} style={{ outline: "none" }}>
          {question.ask}
        </h2>
        {question.help && <p className="help">{question.help}</p>}
        {question.kind === "trade" && <TradePicker settings={settings} value={value} onPick={next} />}
        {question.kind === "choice" && (
          <Choices label={question.ask} options={question.options} value={value} onPick={next} />
        )}
        {question.kind === "ten" && (
          <Choices
            label={question.ask}
            look="ten"
            options={Array.from({ length: 11 }, (_, index) => [index, String(index)])}
            value={value}
            onPick={next}
          />
        )}
        {question.kind === "slider" && (
          <Slider
            label={question.ask}
            value={value}
            min={question.min}
            max={question.max}
            step={question.by}
            show={question.show}
            onChange={(input) => setAnswers({ ...answers, [question.key]: input })}
          />
        )}
        {question.kind === "state" && (
          <Field label="State">
            <select value={value ?? ""} onChange={(event) => event.target.value && next(event.target.value)}>
              <option value="">Choose your state</option>
              {states.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </Field>
        )}
        {question.kind === "money" && (
          <Field label="Dollars">
            <input
              inputMode="numeric"
              value={value ?? ""}
              placeholder="450"
              onChange={(event) =>
                setAnswers({ ...answers, [question.key]: event.target.value.replace(/\D/g, "").slice(0, 7) })
              }
            />
          </Field>
        )}
        {question.kind === "zip" && (
          <Field label="ZIP code">
            <input
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={5}
              value={value ?? ""}
              placeholder="75034"
              onChange={(event) =>
                setAnswers({ ...answers, [question.key]: event.target.value.replace(/\D/g, "") })
              }
            />
          </Field>
        )}
        {question.kind === "text" && (
          <Field label={question.key === "site" ? "Website" : "Business name"}>
            <input
              inputMode={question.key === "site" ? "url" : "text"}
              autoCapitalize={question.key === "site" ? "none" : "words"}
              autoComplete={question.key === "site" ? "url" : "organization"}
              value={value ?? ""}
              placeholder={question.hint}
              onChange={(event) => setAnswers({ ...answers, [question.key]: event.target.value })}
            />
          </Field>
        )}
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <div className="nav-row">
          {at > 0 ? (
            <button
              type="button"
              className="text-btn"
              onClick={() => {
                setError("");
                setAt(at - 1);
              }}
            >
              Back
            </button>
          ) : (
            <span />
          )}
          {(!["trade", "choice", "ten", "state"].includes(question.kind) || value !== undefined) && (
            <button className="btn" disabled={busy}>
              {busy ? "Checking your site…" : at === questions.length - 1 ? "Show my result" : "Next"}
            </button>
          )}
        </div>
      </form>
    </div>
  ) : (
    <div className="quiz">
      <div className="card">
        <div ref={headingRef} tabIndex={-1} style={{ outline: "none" }}>
          <Result tool={tool} answers={answers} settings={settings} card={card} />
        </div>
        {stage === "result" && (
          <form
            onSubmit={async (event) => {
              event.preventDefault();
              setBusy(true);
              setError("");
              const reply = await sendLead({
                type: "tool",
                tool,
                ...person,
                ...(phone?.required ? {} : { phone: "", textConsent: false }),
                answers: { ...answers, ...(checkId ? { check: checkId } : {}) },
              });
              setBusy(false);
              if (!reply.ok) return setError(reply.error ?? "");
              setToken(reply.token);
              saveVisitor({
                name: person.name,
                email: person.email,
                ...(phone?.required ? { phone: person.phone } : {}),
              });
              moved.current = true;
              setStage(reply.token && phone && !phone.required ? "phone" : "done");
            }}
            style={{ marginTop: 28, borderTop: "1px solid var(--line)", paddingTop: 24 }}
          >
            {form.heading && <h3>{form.heading}</h3>}
            {form.intro && <p style={{ marginTop: 6 }}>{form.intro}</p>}
            <FormFields
              form={form}
              person={person}
              set={(changes) => setPerson({ ...person, ...changes })}
              skip={phone?.required ? undefined : "phone"}
            />
            {phone?.required && (
              <TextConsent
                on={person.textConsent}
                set={(input) => setPerson({ ...person, textConsent: input })}
              />
            )}
            <Trap set={(input) => setPerson({ ...person, website: input })} />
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
                {busy ? "Sending…" : form.button}
              </button>
            </p>
            <p style={{ textAlign: "center", marginTop: 14 }}>
              <Link href="/find-your-plan">Skip this and see which plan fits</Link>
            </p>
          </form>
        )}
        {stage === "phone" && (
          <form
            onSubmit={async (event) => {
              event.preventDefault();
              if (!person.phone.trim()) return setStage("done");
              setBusy(true);
              setError("");
              const reply = await sendLead({
                type: "phone",
                form: tool,
                token,
                phone: person.phone,
                textConsent: person.textConsent,
              });
              setBusy(false);
              if (!reply.ok) return setError(reply.error ?? "");
              saveVisitor({ phone: person.phone });
              setStage("done");
            }}
            style={{ marginTop: 28, borderTop: "1px solid var(--line)", paddingTop: 24 }}
          >
            <h3>
              {"We’ll send it to "}
              {person.email}.
            </h3>
            <Field label={phone.label} note={phone.help ? <>(optional) {phone.help}</> : "(optional)"}>
              <input
                type="tel"
                autoComplete="tel"
                value={person.phone}
                onChange={(event) => setPerson({ ...person, phone: event.target.value })}
              />
            </Field>
            <TextConsent
              on={person.textConsent}
              set={(input) => setPerson({ ...person, textConsent: input })}
            />
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
            <p style={{ marginTop: 18 }}>
              <button className="btn solid wide" disabled={busy}>
                {person.phone.trim() ? "Save my number" : "Continue without a phone number"}
              </button>
            </p>
          </form>
        )}
        {stage === "done" && (
          <div style={{ marginTop: 28 }}>
            <p className="result-line" role="status" style={{ marginBottom: 18 }}>
              {"Done. We’re sending it to "}
              {person.email}.
            </p>
            {planLink}
            <p className="small" style={{ marginTop: 12, textAlign: "center" }}>
              Your answers carry over.
            </p>
          </div>
        )}
        <p style={{ marginTop: 20, textAlign: "center" }}>
          <Explore pale />
        </p>
        <button
          type="button"
          className="text-btn"
          onClick={() => {
            setStage("ask");
            setAt(0);
            setError("");
          }}
        >
          Change my answers
        </button>
      </div>
      {adPage ? null : (
        <p className="small" style={{ marginTop: 14, textAlign: "center" }}>
          This is an estimate from your own answers, not a promise of results.
        </p>
      )}
    </div>
  );
}

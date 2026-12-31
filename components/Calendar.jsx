/** @jsxImportSource @/lib/wording */
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Choices, Field, TextConsent, Trap } from "@/components/Fields";
import { loadTimes, saveBooking } from "@/lib/api";
import { useSiteData } from "@/components/SiteData";
import { readVisitor, saveVisitor } from "@/lib/visitor";

const dayLabel = (date) =>
  new Date(date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

const timeLabel = (date) =>
  new Date(date).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

/** What is missing, and the field it is in. */
const personProblem = ({ name, email, phone }) => {
  if (!name.trim()) return ["Add your name.", "name"];
  if (!/^\S+@\S+\.\S+$/.test(email)) return ["Check your email address.", "email"];
  return phone.replace(/\D/g, "").replace(/^1/, "").length === 10
    ? [""]
    : ["Enter a 10-digit phone number.", "tel"];
};

/** The Calendly calendar, on our own page. `onBooked` is called once for each booking. */
function Calendly({ url, plan, onBooked }) {
  const frameRef = useRef(null);
  const bookedRef = useRef(onBooked);
  const last = useRef("");
  const [address, setAddress] = useState("");
  const [height, setHeight] = useState(640);
  bookedRef.current = onBooked;
  useEffect(() => {
    const saved = readVisitor();
    const link = new URL(url);
    const details = {
      embed_domain: location.host,
      embed_type: "Inline",
      hide_event_type_details: "1",
      name: saved.name,
      email: saved.email,
      utm_source: "website",
      utm_content: plan,
    };
    for (const [key, value] of Object.entries(details)) if (value) link.searchParams.set(key, value);
    setAddress(link.href);
    const listen = ({ origin, source, data }) => {
      if (origin !== link.origin || source !== frameRef.current?.contentWindow) return;
      if (data?.event === "calendly.page_height") {
        const wanted = parseInt(data.payload?.height);
        if (wanted > 200) setHeight(Math.min(1600, wanted));
      }
      const booking = data?.event === "calendly.event_scheduled" && data.payload?.invitee?.uri;
      if (!booking || last.current === booking) return;
      last.current = booking;
      bookedRef.current();
    };
    addEventListener("message", listen);
    return () => removeEventListener("message", listen);
  }, [url]);
  return (
    <>
      <p className="mt-s">30 minutes, free, on a video call.</p>
      {address && (
        <iframe
          ref={frameRef}
          className="cal"
          title="Pick a time for your call"
          src={address}
          style={{ height }}
        />
      )}
      <p className="small" style={{ marginTop: 10 }}>
        {"Can’t see the calendar? "}
        <a href={url} target="_blank" rel="noopener">
          Open it in a new tab
        </a>
        .
      </p>
    </>
  );
}

export function Calendar({ token, inPerson, plan, covers = true }) {
  const { site } = useSiteData();
  const [activeToken, setActiveToken] = useState(token);
  const [slots, setSlots] = useState(null);
  const [known, setKnown] = useState(!!token);
  const [booking, setBooking] = useState(null);
  const [calendly, setCalendly] = useState("");
  const [elsewhere, setElsewhere] = useState(false);
  const boxRef = useRef(null);
  const [moving, setMoving] = useState(false);
  const [canMeet, setCanMeet] = useState(!!inPerson);
  const [rep, setRep] = useState("");
  const [minutes, setMinutes] = useState(30);
  const [day, setDay] = useState("");
  const [slot, setSlot] = useState("");
  const [mode, setMode] = useState(inPerson ? "in-person" : "online");
  const [person, setPerson] = useState({ name: "", email: "", phone: "", textConsent: false, website: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [cancelled, setCancelled] = useState(false);
  const refresh = async (value) => {
    const reply = await loadTimes(value);
    if (!reply.ok) return setError(reply.error ?? "");
    setSlots(reply.slots);
    setCalendly(reply.calendly ?? "");
    setKnown(reply.known);
    setRep(reply.rep);
    setMinutes(reply.minutes);
    setBooking((prev) => reply.booking ?? prev);
    if (reply.inPerson) {
      setCanMeet(true);
      setMode("in-person");
    }
  };
  useEffect(() => {
    const saved = readVisitor();
    const current = token ?? saved.token;
    setActiveToken(current);
    setPerson((prev) => ({
      ...prev,
      name: saved.name ?? "",
      email: saved.email ?? "",
      phone: saved.phone ?? "",
    }));
    refresh(current);
  }, [token]);
  const days = useMemo(() => {
    const byDay = new Map();
    for (const time of slots ?? []) {
      byDay.set(dayLabel(time), [...(byDay.get(dayLabel(time)) ?? []), time]);
    }
    return [...byDay];
  }, [slots]);
  const openDay = days.some(([name]) => name === day) ? day : days[0]?.[0];
  const zoneName = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", { timeZoneName: "long" })
        .formatToParts(new Date())
        .find((item) => item.type === "timeZoneName")?.value,
    [],
  );
  if (elsewhere)
    return (
      <div role="status">
        <h2 style={{ fontSize: 32 }}>You’re booked.</h2>
        <p className="mt-s">
          Check your email. The time and the video link are in there, and so are the links to change or
          cancel.
        </p>
      </div>
    );
  if (booking && !moving) {
    const end = new Date(+new Date(booking.start) + 60000 * minutes).toISOString();
    const invite = `BEGIN:VCALENDAR\r
VERSION:2.0\r
PRODID:-//iTitans Digital//EN\r
BEGIN:VEVENT\r
UID:${booking.start.replace(/[-:]|\.\d{3}/g, "")}@ititansdigital.com\r
DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, "")}\r
DTSTART:${booking.start.replace(/[-:]|\.\d{3}/g, "")}\r
DTEND:${end.replace(/[-:]|\.\d{3}/g, "")}\r
SUMMARY:Call with iTitans Digital\r
DESCRIPTION:Questions? Call ${site.phone}\r
END:VEVENT\r
END:VCALENDAR`;
    return (
      <div role="status">
        <h2 style={{ fontSize: 32 }}>You’re booked.</h2>
        <p style={{ fontSize: 21, marginTop: 12 }}>
          <strong>
            {new Date(booking.start).toLocaleString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
              hour: "numeric",
              minute: "2-digit",
              timeZoneName: "short",
            })}
          </strong>
        </p>
        <p className="mt-s">
          {rep || "Our team"}
          {" will "}
          {booking.mode === "in-person"
            ? "call you to agree where to meet in Dallas-Fort Worth"
            : "call you at the number you gave us"}
          .{covers && " We’ll go over your numbers, what missed calls cost you, and the plan that fits."}
        </p>
        <p className="mt-s">
          <a
            className="btn solid"
            download="ititans-call.ics"
            href={`data:text/calendar;charset=utf-8,${encodeURIComponent(invite)}`}
          >
            Add to calendar
          </a>
        </p>
        <div className="nav-row">
          <button
            type="button"
            className="text-btn"
            onClick={() => {
              setMoving(true);
              setSlot("");
              refresh(activeToken);
            }}
          >
            Pick another time
          </button>
          <button
            type="button"
            className="text-btn"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              const reply = await saveBooking({ cancel: true, token: activeToken });
              setBusy(false);
              if (!reply.ok) return setError(reply.error ?? "");
              setBooking(null);
              setCancelled(true);
              setSlot("");
              refresh(activeToken);
            }}
          >
            Cancel the call
          </button>
        </div>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
  const useOwn = !calendly || moving;
  return (
    <div ref={boxRef}>
      <h3 style={{ fontSize: 25 }}>{moving ? "Pick a new time" : "Pick a time for your call"}</h3>
      {cancelled && (
        <p className="mt-s" role="status">
          Your call is cancelled. You can pick a new time below.
        </p>
      )}
      {canMeet && useOwn && (
        <Choices
          label="How to meet"
          look="two"
          value={mode}
          onPick={setMode}
          options={[
            ["in-person", "Meet in person"],
            ["online", "Talk by phone"],
          ]}
        />
      )}
      {!useOwn && (
        <Calendly
          url={calendly}
          plan={plan}
          onBooked={() => {
            setElsewhere(true);
            saveBooking({ calendly: true, token: activeToken });
          }}
        />
      )}
      {!slots && !error && <p className="mt-s">Loading times…</p>}
      {slots && useOwn && !days.length && (
        <p className="mt-s">
          {"No open times in the next three business days. Please call us at "}
          <a href={site.phoneHref}>{site.phone}</a>.
        </p>
      )}
      {useOwn && days.length > 0 && (
        <>
          <div className="days" role="group" aria-label="Day">
            {days.map(([name]) => (
              <button
                key={name}
                type="button"
                className="pick-btn"
                aria-pressed={name === openDay}
                onClick={() => {
                  setDay(name);
                  setSlot("");
                }}
              >
                {name.split(", ")[0]}
                <br />
                {name.split(", ")[1]}
              </button>
            ))}
          </div>
          <div className="times" role="group" aria-label="Time">
            {days
              .find(([name]) => name === openDay)?.[1]
              .map((value) => (
                <button
                  key={value}
                  type="button"
                  className="pick-btn"
                  aria-pressed={value === slot}
                  onClick={() => setSlot(value)}
                >
                  {timeLabel(value)}
                </button>
              ))}
          </div>
          <p className="small" style={{ marginTop: 12 }}>
            {"Times shown in "}
            {zoneName}.
          </p>
        </>
      )}
      {slot && !known && (
        <>
          <Field label="Your name">
            <input
              autoComplete="name"
              value={person.name}
              onChange={(event) => setPerson({ ...person, name: event.target.value })}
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
          <Field label="Phone">
            <input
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
        </>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {useOwn && days.length > 0 && (
        <p style={{ marginTop: 20 }}>
          <button
            type="button"
            className="btn solid wide"
            disabled={!slot || busy}
            onClick={async () => {
              const [problem, field] = known ? [""] : personProblem(person);
              if (problem) {
                setError(problem);
                boxRef.current?.querySelector(`[autocomplete="${field}"]`)?.focus();
                return;
              }
              setBusy(true);
              setError("");
              const reply = await saveBooking({
                start: slot,
                mode,
                token: activeToken,
                plan,
                ...(known ? {} : person),
              });
              setBusy(false);
              if (!reply.ok) {
                setError(reply.error ?? "");
                setSlot("");
                refresh(activeToken);
                return;
              }
              if (reply.token) {
                setActiveToken(reply.token);
                setKnown(true);
                saveVisitor({
                  token: reply.token,
                  ...(known ? {} : { name: person.name, email: person.email, phone: person.phone }),
                });
              }
              setRep(reply.rep ?? rep);
              setBooking({ start: reply.start, mode: reply.mode });
              setMoving(false);
              setCancelled(false);
            }}
          >
            {busy ? "Saving…" : slot ? `Book ${dayLabel(slot)}, ${timeLabel(slot)}` : "Pick a time above"}
          </button>
        </p>
      )}
      {moving && (
        <button type="button" className="text-btn" onClick={() => setMoving(false)}>
          Keep my current time
        </button>
      )}
    </div>
  );
}

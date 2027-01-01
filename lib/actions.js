"use server";

import { headers } from "next/headers";
import { tellTeam } from "@/lib/alerts";
import { getContent } from "@/lib/content";
import { activeBooking, addEvent, changeLeads, findByToken, readLeads } from "@/lib/leads";
import { formProblem } from "@/lib/form-check";
import { freeTools } from "@/lib/forms";
import { tooMany } from "@/lib/limit";
import { paysOnline } from "@/lib/crm";
import { addPayment, originOf, pagePath, startPayment } from "@/lib/payments";
import {
  agreementText,
  findTrade,
  goalPlan,
  hasPromise,
  payment,
  promisedLeads,
  routeLead,
} from "@/lib/pricing";
import { openSlots } from "@/lib/slots";

const text = (value, length = 200) => (typeof value === "string" ? value.trim().slice(0, length) : "");

const isObject = (value) => !!value && typeof value === "object" && !Array.isArray(value);

/** Keeps only short words and numbers, whatever a form sends. */
const flat = (value) =>
  isObject(value)
    ? Object.fromEntries(
        Object.entries(value)
          .slice(0, 20)
          .filter(([, item]) => ["string", "boolean"].includes(typeof item) || Number.isFinite(item))
          .map(([key, item]) => [key.slice(0, 40), typeof item === "string" ? item.slice(0, 200) : item]),
      )
    : {};

const fail = (error) => ({ ok: false, error });

const busy = async (limit = 30, action = "form") => tooMany(await headers(), action, limit);

const slowDown = "Too many tries. Please wait a few minutes, or call us.";

const tenDigits = (phone) => phone.replace(/\D/g, "").replace(/^1/, "").length === 10;

/** What a visitor filled in, without anything their form doesn’t ask for. */
function readPerson(form, { fields }) {
  const shown = fields.filter((field) => field.show);
  const read = (id, length) => (shown.some((field) => field.id === id) ? text(form[id], length) : "");
  const given = isObject(form.extra) ? form.extra : {};
  return {
    name: read("name", 100),
    email: read("email", 200),
    phone: read("phone", 40),
    company: read("company", 200),
    zip: read("zip", 10),
    message: read("message", 5000),
    textConsent: form.textConsent === true,
    extra: Object.fromEntries(
      shown
        .filter((field) => field.kind)
        .map(({ id, kind }) => [
          id,
          kind === "tick" ? (given[id] === true ? "Yes" : "") : text(given[id], kind === "long" ? 5000 : 500),
        ]),
    ),
  };
}

/** Answers to the fields added in the dashboard, with their names as they were at that moment. */
function extraOf({ extra }, { fields }) {
  const rows = fields.filter(({ id }) => extra[id]).map(({ id, label }) => [label, extra[id]]);
  return rows.length ? { extra: rows } : {};
}

/** The form a visitor used, by its name under Forms in the dashboard. */
function formOf({ type, tool, form }) {
  if (type !== "tool") return type === "contact" ? "contact" : "qualify";
  if (tool === "value") return form === "grow" ? "grow" : "value";
  return freeTools.find((id) => id === tool);
}

const readToken = (value) => (typeof value === "string" && value.length === 32 ? value : "");

const nothingToSave = { ok: true };

/** Saves a filled-in form as a lead. `outcome` is the plan that fits, for the qualify form. */
export async function sendLead(form) {
  if (!isObject(form)) return fail("Please try again.");
  if (await busy()) return fail(slowDown);
  const { type } = form;
  if (type === "phone") return addPhone(form);
  if (!["qualify", "tool", "notify", "contact"].includes(type)) return fail("Please try again.");

  const { settings, forms } = await getContent();
  const id = formOf(form);
  if (!id) return fail("Please try again.");
  const answers = flat(form.answers);
  let outcome;
  if (type === "qualify") {
    if (
      !settings.trades.some((item) => item.id === answers.trade) ||
      !["1-2", "3-6", "7+", "multi"].includes(answers.team) ||
      !/^\d{5}$/.test(answers.zip) ||
      typeof answers.budget !== "number" ||
      typeof answers.missed !== "number"
    )
      return fail("Please answer every question first.");
    outcome = routeLead(settings, answers);
  }
  if (form.website) return { ...nothingToSave, outcome };
  // The list for later only takes the name and email from the form before it.
  const asked =
    type === "notify"
      ? { fields: forms[id].fields.filter((field) => ["name", "email"].includes(field.id)) }
      : forms[id];
  const person = readPerson(form, asked);
  const problem = formProblem(asked.fields, person);
  if (problem) return fail(problem[0]);
  const { company, message } = person;
  if (company) answers.company = company;

  let reply;
  let saved;
  await changeLeads((data) => {
    const { lead, token } = addEvent(data, person, {
      type,
      form: id,
      ...(type === "tool" ? { tool: form.tool } : {}),
      ...(Object.keys(answers).length ? { answers } : {}),
      ...(message ? { message } : {}),
      ...extraOf(person, asked),
      ...(outcome ? { route: outcome.route, plan: outcome.plan?.id ?? "" } : {}),
      source: flat(form.source),
    });
    const visitorToken = readToken(form.visitorToken);
    const alreadyBooked = findByToken(data, visitorToken) === lead && !!activeBooking(data, visitorToken);
    reply = { ok: true, token, outcome, alreadyBooked };
    saved = lead;
    return data;
  });
  await tellTeam(saved, saved.events.at(-1));
  return reply;
}

/** The optional phone step after a free tool. */
async function addPhone(form) {
  const phone = text(form.phone, 40);
  if (!tenDigits(phone)) return fail("Enter a 10-digit phone number.");
  let reply = fail("Please fill in your name and email again.");
  let saved;
  await changeLeads((data) => {
    const token = readToken(form.token);
    const lead = findByToken(data, token);
    if (!lead) return;
    const now = new Date().toISOString();
    lead.updated = now;
    lead.phone ||= phone;
    if (form.textConsent === true && lead.phone === phone && !lead.textConsent) lead.textConsent = now;
    lead.tokens.find((item) => item.value === token).known = true;
    lead.events.push({
      at: now,
      type: "phone",
      form: freeTools.find((id) => id === form.form),
      name: "",
      phone,
      textConsent: form.textConsent === true,
    });
    reply = { ok: true, token };
    saved = lead;
    return data;
  });
  if (saved) await tellTeam(saved, saved.events.at(-1));
  return reply;
}

/** Open call times, and the visitor's own booking when they have one. */
export async function loadTimes(value) {
  if (await busy(120, "times")) return fail(slowDown);
  const { settings } = await getContent();
  const data = await readLeads();
  const token = readToken(value);
  const booking = activeBooking(data, token);
  const taken = data.bookings.filter((item) => !item.cancelled).map((item) => item.start);
  return {
    ok: true,
    slots: openSlots(settings, taken),
    minutes: settings.booking.minutes,
    rep: settings.booking.repName,
    calendly: settings.booking.calendly,
    booking: booking ? { start: booking.start, mode: booking.mode } : null,
    known: !!findByToken(data, token)?.tokens.find((item) => item.value === token).known,
  };
}

/** A call booked on Calendly. Calendly has the time and the name, so a lead is only changed when we already know it. */
async function noteCalendly(token) {
  let saved;
  await changeLeads((data) => {
    const lead = findByToken(data, token);
    if (!lead) return;
    lead.updated = new Date().toISOString();
    lead.events.push({ at: lead.updated, type: "calendly" });
    saved = lead;
    return data;
  });
  await tellTeam(saved, { type: "calendly", form: "booking" });
  return { ok: true };
}

/** Books, moves or cancels a call. */
export async function saveBooking(form) {
  if (!isObject(form)) return fail("Please try again.");
  if (await busy()) return fail(slowDown);
  const { settings, forms } = await getContent();
  const oldToken = readToken(form.token);
  const mode = form.mode === "in-person" ? "in-person" : "online";
  if (form.website) return { ok: true, start: text(form.start, 40), mode };
  if (form.calendly === true) return noteCalendly(oldToken);
  let reply = fail("Please try again.");
  let saved;
  let did;
  await changeLeads((data) => {
    const now = new Date().toISOString();
    const current = activeBooking(data, oldToken);
    if (form.cancel === true) {
      if (!current) {
        reply = fail("We couldn’t find that booking. Please call us.");
        return;
      }
      current.cancelled = now;
      saved = data.leads.find((item) => item.id === current.lead);
      did = { type: "cancelled", form: "booking", start: current.start, mode: current.mode };
      reply = { ok: true };
      return data;
    }
    const taken = data.bookings
      .filter((item) => !item.cancelled && item !== current)
      .map((item) => item.start);
    if (!openSlots(settings, taken).includes(form.start)) {
      reply = fail("That time was just taken. Please pick another.");
      return;
    }
    let lead = findByToken(data, oldToken);
    let token = oldToken;
    let details = {};
    if (!lead?.tokens.find((item) => item.value === oldToken).known) {
      const person = readPerson(form, forms.booking);
      const problem = formProblem(forms.booking.fields, person);
      if (problem) {
        reply = fail(problem[0]);
        return;
      }
      details = {
        ...(person.company ? { answers: { company: person.company } } : {}),
        ...extraOf(person, forms.booking),
      };
      ({ lead, token } = addEvent(data, person, { type: "booking", ...details, source: flat(form.source) }));
    }
    lead.updated = now;
    if (current) Object.assign(current, { start: form.start, mode, token, moved: now });
    else {
      data.bookings.push({
        id: crypto.randomUUID(),
        lead: lead.id,
        token,
        start: form.start,
        mode,
        plan: settings.plans.some((item) => item.id === form.plan) ? form.plan : "",
        created: now,
      });
    }
    saved = lead;
    did = { type: current ? "moved" : "booking", form: "booking", start: form.start, mode, ...details };
    reply = { ok: true, token, start: form.start, mode, rep: settings.booking.repName };
    return data;
  });
  if (saved) await tellTeam(saved, did);
  return reply;
}

/**
 * Saves an order. Price, ad spend, promise and agreement are worked out again here,
 * so nothing a browser sends can change them. `payUrl` is where the customer pays, when payments are on:
 * the CRM's payment page, or the order's own page with a pay button when the CRM didn't answer.
 */
export async function placeOrder(form) {
  if (!isObject(form)) return fail("Please try again.");
  if (await busy()) return fail(slowDown);
  if (form.website) return nothingToSave;
  const { settings, forms } = await getContent();
  const person = readPerson(form, forms.order);
  const problem = formProblem(forms.order.fields, person);
  if (problem) return fail(problem[0]);
  const { company, zip } = person;
  const plan = settings.plans.find((item) => item.id === form.plan);
  const trade = findTrade(settings, form.trade);
  const jobs = Math.round(Number(form.jobs));
  const ownRate = Number(form.jobRate) || undefined;
  if (
    !plan ||
    !hasPromise(trade) ||
    !(jobs >= 1 && jobs <= 1000) ||
    (ownRate && !(ownRate >= 1 && ownRate <= 100))
  )
    return fail("Please go back and choose your business and plan again.");
  const goal = goalPlan(settings, trade, jobs, ownRate);
  const spend = Math.max(plan.minSpend, goal?.spend ?? 0);
  const leads = goal && promisedLeads(settings, trade, plan, spend);
  if (!leads) return fail("For your kind of business, we talk first. Please book a free call.");
  const agreement = agreementText(settings, plan, trade, spend, jobs);
  if (form.agreed !== agreement || form.ready !== true)
    return fail(
      "Our prices or terms changed while this page was open. Reload the page and check your order again.",
    );
  const pay = payment(settings, plan);
  let reply;
  let saved;
  await changeLeads((data) => {
    data.lastOrder++;
    const order = `IT-${data.lastOrder}`;
    const { lead, token } = addEvent(data, person, {
      type: "order",
      form: "order",
      order,
      plan: plan.id,
      agreement,
      answers: {
        company,
        zip,
        trade: trade.id,
        jobs,
        adSpend: spend,
        leadsPromised: leads,
        dueToday: pay.dueToday,
        regularFee: pay.regular,
      },
      ...extraOf(person, forms.order),
      source: flat(form.source),
    });
    const visitorToken = readToken(form.visitorToken);
    const alreadyBooked = findByToken(data, visitorToken) === lead && !!activeBooking(data, visitorToken);
    saved = lead;
    reply = { ok: true, token, order, alreadyBooked };
    return data;
  });
  const record = await addPayment({
    order: reply.order,
    lead: saved.id,
    token: reply.token,
    company,
    plan: plan.id,
    planName: plan.name,
    // Whole dollars, exactly as the order page shows them.
    amount: Math.round(pay.dueToday) * 100,
  });
  await tellTeam(saved, saved.events.at(-1));
  if (!(await paysOnline())) return reply;
  const payPage = pagePath(record);
  const { url } = await startPayment(record.order, record.key, originOf(await headers()));
  return { ...reply, payUrl: url ?? payPage, payPage };
}

/** Opens the payment page for an order that isn't paid yet. */
export async function payOrder(order, key) {
  if (typeof order !== "string" || typeof key !== "string") return fail("Please try again.");
  if (await busy(30, "pay")) return fail(slowDown);
  if (!(await paysOnline())) return fail("Online payment is off right now. Please call us.");
  const { url, paid, unsure } = await startPayment(order, key, originOf(await headers()));
  if (paid) return { ok: true };
  if (unsure)
    return fail(
      "We can’t check your payment right now. Wait a minute, then reload this page before you pay.",
    );
  return url
    ? { ok: true, payUrl: url }
    : fail("We couldn’t open the payment page. You haven’t been charged. Try again in a minute, or call us.");
}

/** SAMPLE ONLY: always the same score. Connect a real website checker here. */
export async function checkWebsite(request) {
  if (await busy()) return fail(slowDown);
  return {
    ok: true,
    id: "sample",
    card: {
      score: 65,
      reached: true,
      google: false,
      url: text(request?.website, 300),
      checks: [
        {
          id: "call",
          title: "A tap-to-call phone number",
          ok: false,
          points: 20,
          why: "Most homeowners look you up on a phone. If they can't tap to call, many leave.",
          fix: "",
        },
        { id: "speed", title: "Answers in under 1.5 seconds", ok: false, points: 15, why: "", fix: "" },
        { id: "phone", title: "Works on a phone screen", ok: true, points: 15, why: "", fix: "" },
      ],
    },
  };
}

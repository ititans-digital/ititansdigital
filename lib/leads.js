import "server-only";
import { randomBytes, randomUUID } from "node:crypto";
import { readJson, updateJson } from "@/lib/store";

const nothing = { leads: [], bookings: [], lastOrder: 1000 };

export const readLeads = () => readJson("leads", nothing);

export const changeLeads = (change) => updateJson("leads", nothing, change);

export const findByToken = (data, token) =>
  token ? data.leads.find((lead) => lead.tokens.some((item) => item.value === token)) : undefined;

export const activeBooking = (data, token, now = Date.now()) =>
  token
    ? data.bookings.find(
        (item) => item.token === token && !item.cancelled && new Date(item.start).getTime() > now,
      )
    : undefined;

/**
 * Adds a form to the lead with the same email, or starts a new lead.
 * Every form gets its own random token. An older token is never handed out,
 * so typing someone else's email never shows their booking.
 */
export function addEvent(data, person, event) {
  const now = new Date().toISOString();
  const email = person.email.toLowerCase();
  let lead = data.leads.find((item) => item.email === email);
  if (!lead) {
    lead = {
      id: randomUUID(),
      created: now,
      status: "new",
      name: person.name,
      email,
      phone: "",
      textConsent: false,
      notes: [],
      tokens: [],
      events: [],
    };
    data.leads.unshift(lead);
  }
  lead.updated = now;
  lead.phone ||= person.phone ?? "";
  if (person.textConsent && person.phone && person.phone === lead.phone && !lead.textConsent) {
    lead.textConsent = now;
  }
  const token = randomBytes(24).toString("base64url");
  lead.tokens = [...lead.tokens, { value: token, known: !!person.phone }].slice(-20);
  lead.events = [
    ...lead.events,
    { at: now, name: person.name, phone: person.phone ?? "", textConsent: !!person.textConsent, ...event },
  ].slice(-100);
  return { lead, token };
}

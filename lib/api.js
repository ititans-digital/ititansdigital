import * as actions from "@/lib/actions";
import { readVisitor } from "@/lib/visitor";

/** Turns a lost connection into a message the forms can show. */
const send =
  (action) =>
  async (...details) => {
    try {
      return await action(...details);
    } catch {
      return { ok: false, error: "We couldn’t reach the server. Check your connection and try again." };
    }
  };

const withVisitor = (details) => {
  const { source, token } = readVisitor();
  return { source, visitorToken: token, ...details };
};

export const loadTimes = send(actions.loadTimes);
export const checkWebsite = send(actions.checkWebsite);
export const sendLead = send((lead) => actions.sendLead(withVisitor(lead)));
export const saveBooking = send((booking) => actions.saveBooking(withVisitor(booking)));
export const placeOrder = send((order) => actions.placeOrder(withVisitor(order)));
export const payOrder = send(actions.payOrder);

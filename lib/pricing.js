import { groupWords } from "@/lib/words";

const monthsIn100Days = 100 / (365 / 12);

const planOrder = ["basic", "core", "growth", "full"];

export const midSentence = (name) =>
  !name || /^[A-Z]{2}/.test(name) ? name : name[0].toLowerCase() + name.slice(1);

export const money = (amount) => "$" + Math.round(amount).toLocaleString("en-US");

export const findTrade = (config, id) =>
  config.trades.find((item) => item.id === id) ?? config.trades[config.trades.length - 1];

export const hasPromise = (trade) => !!(trade.promise && trade.cpl);

/** Leads we promise in 100 days for this trade, plan and monthly ad spend (null = no promise). */
export function promisedLeads(config, trade, plan, spend) {
  return (
    (hasPromise(trade) &&
      spend >= plan.minSpend &&
      Math.min(
        Math.floor((((spend * monthsIn100Days) / trade.cpl) * config.promiseShare) / 100),
        trade.low ? plan.lowMax : plan.leads,
      )) ||
    null
  );
}

/** Leads and ad spend needed to win the wanted number of jobs each month. */
export function goalPlan(config, trade, jobs, ownRate) {
  const rate = ownRate || trade.jobRate;
  if (!trade.cpl || !rate || !(jobs >= 1)) return null;
  const leads = Math.ceil(jobs / (rate / 100) - 1e-9);
  return { leads, rate, spend: Math.max(config.baseMinimum, 100 * Math.ceil((leads * trade.cpl) / 100)) };
}

export const planForSpend = (config, spend) =>
  [...config.plans].reverse().find((item) => spend >= item.minSpend) ?? config.plans[0];

/** What the ad spend should bring back, given how many of 10 calls get answered. */
function expectedReturn(trade, plan, spend, jobValue, answered) {
  if (!trade.cpl || !trade.jobRate) return null;
  const leads = spend / trade.cpl;
  const jobs = (answered / 10) * leads * (trade.jobRate / 100);
  const revenue = jobs * jobValue;
  return { leads, jobs, revenue, times: revenue / (spend + plan.fee) };
}

/** A = meet in person, B = talk by phone, C = not ready yet. */
export function routeLead(config, lead) {
  const trade = findTrade(config, lead.trade);
  const minimum = config.baseMinimum;
  if (lead.budget < minimum)
    return {
      route: "C",
      reason: "budget",
      plan: null,
      promised: false,
      leads: null,
      minimum,
      concierge: false,
    };
  const teamLevel = { "1-2": 0, "3-6": 1, "7+": 2, multi: 3 }[lead.team];
  let spendLevel = 0;
  config.plans.forEach((plan, index) => {
    if (lead.budget >= plan.minSpend) spendLevel = index;
  });
  let level = Math.min(teamLevel, spendLevel);
  if (config.roiApproved && lead.jobValue && trade.jobRate && trade.cpl) {
    const paysBack = (index) =>
      (expectedReturn(trade, config.plans[index], lead.budget, lead.jobValue, 10 - lead.missed)?.times ??
        0) >= 2;
    while (level >= 0 && !paysBack(level)) level--;
    if (level < 0)
      return {
        route: "C",
        reason: "return",
        plan: null,
        promised: false,
        leads: null,
        minimum,
        concierge: false,
      };
  }
  const plan = config.plans.find((item) => item.id === planOrder[level]);
  const leads = promisedLeads(config, trade, plan, lead.budget);
  const canMeet =
    lead.budget >= config.inPersonMinimum && config.dfwZipPrefixes.includes(lead.zip.slice(0, 3));
  return {
    route: canMeet ? "A" : "B",
    plan,
    promised: leads !== null,
    leads,
    minimum,
    concierge: lead.missed >= config.missedCallsForConcierge && (plan.id === "basic" || plan.id === "core"),
  };
}

/** The current offer, or null when it has not started or has ended. */
export function activeOffer(config, now = new Date()) {
  const offer = config.offer;
  if (!offer.on || !offer.end || offer.percent <= 0) return null;
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(now);
  return today > offer.end || (offer.start && today < offer.start) ? null : offer;
}

export function currentFee(config, plan, now = new Date()) {
  const offer = activeOffer(config, now);
  return offer && offer.plans.includes(plan.id) ? Math.round(plan.fee * (1 - offer.percent / 100)) : plan.fee;
}

export const roundish = (amount) =>
  amount >= 1e3 ? 100 * Math.round(amount / 100) : 10 * Math.round(amount / 10);

export function payment(config, plan) {
  const offer = activeOffer(config);
  const dueToday = currentFee(config, plan);
  return dueToday < plan.fee && offer
    ? { dueToday, months: offer.months, regular: plan.fee }
    : { dueToday: plan.fee, months: 1, regular: plan.fee };
}

export const longDate = (date) =>
  new Date(date + "T12:00:00Z").toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

export function eligibility(answers, trade = {}) {
  const missing = [];
  if (trade.states && !trade.states.includes(answers.state)) return { level: "state", missing };
  const isFood = trade.group === "food";
  if (!(isFood || answers.license !== "no")) {
    missing.push({
      title: "Get the license your state requires",
      how: "Google checks licenses in many industries. Apply with your state board or city first.",
    });
  }
  if (!(isFood || answers.license !== "unsure")) {
    missing.push({
      title: "Find out if your state requires a license",
      how: "Search for your state's licensing board. Some states license by city or county.",
    });
  }
  if (!(isFood || answers.insurance !== "no")) {
    missing.push({
      title: "Get the right insurance",
      how: "Ask your insurer for a certificate that shows your business name exactly as Google shows it.",
    });
  }
  if (answers.profile === "unverified") {
    missing.push({
      title: "Verify your Google Business Profile",
      how: "Open your profile and follow the Verify steps. Google may ask for a short video of your business.",
    });
  }
  if (answers.profile === "no") {
    missing.push({
      title: "Create a Google Business Profile",
      how: "It's free. Use your exact legal or trading name, then complete verification.",
    });
  }
  const blockers = [
    !isFood && answers.license === "no",
    !isFood && answers.insurance === "no",
    answers.profile === "no",
  ].filter(Boolean).length;
  return { level: missing.length === 0 ? "likely" : blockers >= 2 ? "notyet" : "nearly", missing };
}

export function valueEstimate(config, answers) {
  const trade = findTrade(config, answers.trade);
  const value = answers.jobValue || trade.jobValue;
  const rate = answers.jobRate || trade.jobRate;
  if (!value || !answers.jobs) return null;
  const revenue = roundish(answers.jobs * value);
  if (!rate)
    return {
      revenue,
      value,
      rate: null,
      leads: null,
      spend: null,
      fee: null,
      investment: null,
      plan: null,
      worth: null,
    };
  const leads = Math.ceil(answers.jobs / (rate / 100));
  if (!trade.cpl)
    return { revenue, value, rate, leads, spend: null, fee: null, investment: null, plan: null, worth: null };
  const spend = goalPlan(config, trade, answers.jobs, rate).spend;
  const plan = planForSpend(config, spend);
  const fee = plan.fee;
  const investment = roundish(spend + fee);
  return {
    revenue,
    value,
    rate,
    leads,
    spend,
    fee,
    investment,
    plan,
    worth: revenue > investment ? (revenue >= 2 * investment ? "good" : "tight") : "no",
  };
}

/** Who gets the money for the ads of this plan. */
export const paidTo = (planId) =>
  planId === "full" ? "Google, Facebook or ChatGPT" : planId === "growth" ? "Google or ChatGPT" : "Google";

export function agreementText(config, plan, trade, spend, jobs) {
  const pay = payment(config, plan);
  const leads = promisedLeads(config, trade, plan, spend);
  return [
    pay.dueToday < pay.regular
      ? `You pay ${money(pay.dueToday)} to start the ${plan.name} plan, then ${money(pay.dueToday)} a month until month ${pay.months}. From month ${pay.months + 1}, it is ${money(pay.regular)} a month.`
      : `You pay ${money(pay.regular)} to start the ${plan.name} plan, then ${money(pay.regular)} every month.`,
    "Payments repeat automatically each month until you cancel.\nThe minimum is 3 months. After that, cancel any time with 1 month's written notice by email.\nThe first month is non-refundable once work begins.",
    `Ads are separate: at least ${money(spend)} a month, paid by you to ${paidTo(plan.id)}.`,
    `Your goal is ${jobs} more ${jobs === 1 ? groupWords(trade.group).one : groupWords(trade.group).many} a month. That is a goal, not a promise. We promise new calls, and winning the work is up to you.`,
    leads
      ? `Our promise: ${leads} new calls in 100 days, for ${midSentence(trade.name)} at ${money(spend)} a month in ads. If we miss it, you don’t pay our fee until they come in.`
      : "This order has no promise of new calls.",
    "A new call is a new customer in your area who calls, messages or fills in your form about work you do. Spam, wrong numbers and repeat contacts don’t count.\nThe 100 days start when your ads go live. The promise ends if your business is a different kind than you told us, if you spend less on ads, or if you don’t answer people or get back to them the same day.\nOnly Google can approve your business for Local Services Ads.",
  ].join("\n");
}

export function missedCallCost(answers) {
  const missedPerMonth = (answers.calls * (answers.missed / 10) * 52) / 12;
  const jobs = missedPerMonth * (answers.winRate / 10);
  return { missedPerMonth, jobs, revenue: jobs * answers.jobValue };
}

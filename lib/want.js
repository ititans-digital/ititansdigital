"use client";

import { useSyncExternalStore } from "react";
import { readVisitor, saveVisitor, track } from "@/lib/visitor";
import { groupWords } from "@/lib/words";

const emptyWant = { trade: null, jobs: 6 };

export let current = emptyWant;

const listeners = new Set();

export const updateWant = (changes) => {
  const next = { ...current, ...changes };
  if (next.trade?.id === current.trade?.id && next.jobs === current.jobs && next.rate === current.rate)
    return;
  current = next;
  listeners.forEach((item) => item());
};

export const useWant = () =>
  useSyncExternalStore(
    (value) => {
      listeners.add(value);
      return () => {
        listeners.delete(value);
      };
    },
    () => current,
    () => emptyWant,
  );

export const keepAnswers = (answers) => {
  const saved = readVisitor();
  saveVisitor({ answers: { ...saved.answers, shared: { ...saved.answers.shared, ...answers } } });
};

export const jobWord = (trade, count) => {
  const words = groupWords(trade?.group ?? "home");
  return count === 1 ? words.one : words.many;
};

export const freshWant = (trade) => ({ trade, jobs: groupWords(trade.group).start, rate: undefined });

/** Uses this kind of business everywhere on the page, and remembers it. */
export function chooseTrade(config, id) {
  const picked = freshWant(config.trades.find((item) => item.id === id));
  updateWant(picked);
  keepAnswers({ trade: id, jobs: picked.jobs, jobRate: undefined, budget: undefined });
  track("promise_checked", { trade: id });
}

export function savedWant(config, fixedTrade) {
  const shared = readVisitor().answers.shared ?? {};
  const trade = config.trades.find((item) => item.id === (fixedTrade ?? shared.trade) && item.id !== "other");
  if (!trade) return emptyWant;
  const sameTrade = shared.trade === trade.id;
  const words = groupWords(trade.group);
  const rate = sameTrade && Number(shared.jobRate) > 0 ? Number(shared.jobRate) : undefined;
  const yesRate = rate ?? trade.jobRate;
  const fromBudget =
    sameTrade && Number(shared.budget) > 0 && trade.cpl && yesRate
      ? Math.floor((Number(shared.budget) / trade.cpl) * (yesRate / 100))
      : 0;
  const jobs = sameTrade && Number(shared.jobs) > 0 ? Number(shared.jobs) : fromBudget || words.start;
  return { trade, rate, jobs: Math.min(words.max, Math.max(1, Math.round(jobs))) };
}

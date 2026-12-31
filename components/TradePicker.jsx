/** @jsxImportSource @/lib/wording */
"use client";

import { Choices, Field } from "@/components/Fields";

const commonTrades = ["plumbing", "hvac", "roofing", "electrical", "dentists", "personal-injury-lawyers"];

const tradeGroups = [
  ["home", "Home services"],
  ["legal", "Lawyers"],
  ["health", "Health care"],
  ["money", "Real estate and finance"],
  ["auto", "Auto care"],
  ["beauty", "Beauty"],
  ["wellness", "Wellness and fitness"],
  ["learning", "Classes and tutoring"],
  ["care", "Pets and family care"],
  ["food", "Food and drink"],
  ["other", "Other"],
];

export function TradeSelect({ settings, value, onPick, label = "Kind of business" }) {
  return (
    <Field label={label}>
      <select value={value ?? ""} onChange={(event) => event.target.value && onPick(event.target.value)}>
        <option value="">Choose from the list</option>
        {tradeGroups.map(([group, groupName]) => {
          const trades = settings.trades.filter((item) => item.group === group);
          return (
            trades.length > 0 && (
              <optgroup key={group} label={groupName}>
                {trades.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </optgroup>
            )
          );
        })}
      </select>
    </Field>
  );
}

export function TradePicker({ settings, value, onPick }) {
  const common = commonTrades
    .map((item) => settings.trades.find((entry) => entry.id === item))
    .filter((item) => !!item);
  return (
    <>
      <Choices
        label="Common kinds of business"
        look="two"
        options={common.map((item) => [item.id, item.name])}
        value={value}
        onPick={onPick}
      />
      <TradeSelect
        settings={settings}
        label="Or find yours"
        value={value && !commonTrades.includes(value) ? value : ""}
        onPick={onPick}
      />
    </>
  );
}

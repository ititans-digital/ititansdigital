/** @jsxImportSource @/lib/wording */
"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { useSiteData } from "@/components/SiteData";

export function Compare({ plans }) {
  const { planFeatures } = useSiteData();
  const [shown, setShown] = useState(1);
  const highlight = (value) => (value === shown ? "on" : "");
  return (
    <div className="compare">
      <div className="tabs" role="group" aria-label="Choose a plan to see">
        {plans.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={index === shown}
            onClick={() => setShown(index)}
          >
            <strong>{item.name}</strong>
            <span>{item.price}</span>
          </button>
        ))}
      </div>
      <table>
        <thead>
          <tr>
            <th scope="col">
              <span className="hide">What you get</span>
            </th>
            {plans.map((item, index) => (
              <th key={item.name} scope="col" className={highlight(index)}>
                {item.name}
                <span>{item.price}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {planFeatures.map((item) => (
            <Fragment key={item.id}>
              <tr className={`g ${item.id}`}>
                <th colSpan={5} scope="colgroup">
                  <b>{item.name}</b>
                  <span>{item.line}</span>
                </th>
              </tr>
              {item.items.map(([feature, fromPlan]) => (
                <tr key={feature} className={item.id}>
                  <th scope="row">{feature}</th>
                  {plans.map((entry, index) => (
                    <td key={entry.name} className={highlight(index)}>
                      {index >= fromPlan ? (
                        <i className="yes" role="img" aria-label="Included">
                          <svg
                            viewBox="0 0 24 24"
                            width="16"
                            height="16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 13l5 5L19 7" />
                          </svg>
                        </i>
                      ) : (
                        <span className="no" role="img" aria-label="Not included">
                          –
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </Fragment>
          ))}
          <tr className="g leads">
            <th colSpan={5} scope="colgroup">
              <b>Leads promised in 100 days</b>
              <span>
                {"It depends on your kind of business and your ad spend. "}
                <a href="#plans">See your number</a>
              </span>
            </th>
          </tr>
          <tr className="cta">
            <th scope="row">
              <span className="hide">Buy</span>
            </th>
            {plans.map((item, index) => (
              <td key={item.name} className={highlight(index)}>
                <Link className="btn solid" href={`/buy/${item.id}`}>
                  {"Get "}
                  {item.name}
                </Link>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

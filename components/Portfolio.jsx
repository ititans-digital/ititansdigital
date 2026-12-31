/** @jsxImportSource @/lib/wording */
"use client";

import { useRef, useState } from "react";

/** Sizes of the pictures in /public, so the page doesn’t jump while they load. */
const sizes = {
  "/dash-detail.webp": [1812, 315],
  "/dash-s-detail.webp": [700, 133],
  "/dash-law.webp": [2029, 324],
  "/dash-s-law.webp": [639, 128],
  "/dash-store.webp": [1385, 272],
  "/dash-s-store.webp": [830, 245],
  "/dash-big.webp": [1390, 274],
  "/dash-s-big.webp": [830, 246],
};
const sizeOf = (address) => (sizes[address] ? { width: sizes[address][0], height: sizes[address][1] } : {});

function Case({ item, level: Title, first }) {
  const dialog = useRef(null);
  const close = () => dialog.current?.close();
  const loading = first ? "eager" : "lazy";
  return (
    <div className={`stg s-${item.id}`}>
      <div className="st-top">
        <div className="st-say">
          <Title>{item.client}</Title>
          <p className={`st-num ${item.number.length > 4 ? "long" : ""}`}>{item.number}</p>
          <p className="st-unit">{item.unit}</p>
        </div>
        <div className="st-pic">{item.picture && <img src={item.picture} alt="" loading={loading} />}</div>
      </div>
      {item.dashboard && (
        <div className="st-dash">
          <div className="st-bar">
            <p>{item.source}</p>
            <button type="button" onClick={() => dialog.current?.showModal()}>
              See it bigger
            </button>
          </div>
          <picture>
            {item.dashboardSmall && (
              <source
                media="(max-width: 700px)"
                srcSet={item.dashboardSmall}
                {...sizeOf(item.dashboardSmall)}
              />
            )}
            <img src={item.dashboard} {...sizeOf(item.dashboard)} alt={item.pictureText} loading={loading} />
          </picture>
        </div>
      )}
      <dl className="st-facts">
        {item.facts.map(([name, value]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {item.note && <p className="st-note">{item.note}</p>}
      {item.dashboard && (
        <dialog
          ref={dialog}
          className="st-big"
          aria-label={`${item.client}: real dashboard`}
          onClick={(event) => event.target === dialog.current && close()}
        >
          <div className="st-bar">
            <p>{item.source}</p>
            <button type="button" onClick={close}>
              Close
            </button>
          </div>
          <div className="st-scroll" tabIndex={0}>
            <img src={item.dashboard} {...sizeOf(item.dashboard)} alt={item.pictureText} loading="lazy" />
          </div>
        </dialog>
      )}
    </div>
  );
}

/** Client results with their real dashboards. With `pick`, visitors choose one client at a time. */
export function Portfolio({ list, pick, level = "h3" }) {
  const [shown, setShown] = useState(0);
  const tabs = useRef([]);
  if (!pick || list.length < 2)
    return (
      <div className="folio">
        {list.map((item) => (
          <Case key={item.id} item={item} level={level} />
        ))}
      </div>
    );
  const move = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (shown + step + list.length) % list.length;
    setShown(next);
    tabs.current[next]?.focus();
  };
  return (
    <div className="folio">
      <div className="picks" role="tablist" aria-label="Clients" onKeyDown={move}>
        {list.map((item, index) => (
          <button
            key={item.id}
            ref={(button) => {
              tabs.current[index] = button;
            }}
            type="button"
            role="tab"
            id={`pick-${item.id}`}
            aria-controls={`case-${item.id}`}
            aria-selected={index === shown}
            tabIndex={index === shown ? 0 : -1}
            onClick={() => setShown(index)}
          >
            <span className={`pk-pic s-${item.id}`}>
              {item.pictureSmall && <img src={item.pictureSmall} alt="" loading="lazy" />}
            </span>
            <span className="pk-who">{item.client}</span>
          </button>
        ))}
      </div>
      {list.map((item, index) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`case-${item.id}`}
          aria-labelledby={`pick-${item.id}`}
          hidden={index !== shown}
        >
          <Case item={item} level={level} first={!index} />
        </div>
      ))}
    </div>
  );
}

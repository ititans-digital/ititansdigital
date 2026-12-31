/** @jsxImportSource @/lib/wording */
"use client";

export function Choices({ options, value, onPick, look = "", label }) {
  return (
    <div className={`choices ${look}`} role="group" aria-label={label}>
      {options.map(([id, text]) => (
        <button
          key={id}
          type="button"
          className="pick-btn"
          aria-pressed={value === id}
          onClick={() => onPick(id)}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

export const Field = ({ label, note, children }) => (
  <label className="field">
    {label}
    {note && <small> {note}</small>}
    {children}
  </label>
);

export const Trap = ({ set }) => (
  <div className="trap" aria-hidden="true">
    <label>
      Leave this empty
      <input
        name="hp"
        tabIndex={-1}
        autoComplete="off"
        data-1p-ignore
        data-lpignore="true"
        onChange={(event) => set(event.target.value)}
      />
    </label>
  </div>
);

export const TextConsent = ({ on, set }) => (
  <label className="agree">
    <input type="checkbox" checked={on} onChange={(event) => set(event.target.checked)} />
    <span>
      I agree to get marketing texts from iTitans Digital at this number, including automated texts. Message
      and data rates may apply. Reply STOP to end. Consent is not required to buy anything.
    </span>
  </label>
);

export const Progress = ({ at, of }) => (
  <>
    <p className="small">
      {"Question "}
      {at}
      {" of "}
      {of}
    </p>
    <div className="prog">
      <i style={{ width: `${(at / of) * 100}%` }} />
    </div>
  </>
);

export const Slider = ({ value, min, max, step, show, label, onChange }) => (
  <div className="slide">
    <output>{show(value)}</output>
    <input
      type="range"
      aria-label={label}
      aria-valuetext={show(value)}
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(event) => onChange(Number(event.target.value))}
    />
  </div>
);

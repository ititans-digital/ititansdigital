/** @jsxImportSource @/lib/wording */
const iconPaths = {
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5",
  phone: "M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z",
  chat: "M4 5h16v11H10l-5 4v-4H4z",
  go: "M12 3l9 9-9 9-9-9zM9 14v-3h6M13 9l2 2-2 2",
  heart: "M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z",
  send: "M4 12L21 4l-6 17-3-7z",
  share: "M12 15V4M8 8l4-4 4 4M5 13v7h14v-7",
  up: "M12 20V5M6 11l6-6 6 6",
  down: "M12 4v15M6 13l6 6 6-6",
  like: "M4 11h4v9H4zM8 11l4-8c2 0 3 1 2 6h6l-2 11H8",
  back: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
  menu: "M4 7h16M4 12h16M4 17h16",
  mic: "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4",
  lock: "M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3",
  home: "M4 11l8-7 8 7v9H4zM10 20v-6h4v6",
  user: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-5 4-7 8-7s8 2 8 7",
  web: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c-5 6-5 12 0 18M12 3c5 6 5 12 0 18",
  cal: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",
  bell: "M6 17V11a6 6 0 0 1 12 0v6l2 1H4zM10 21h4",
  plus: "M12 5v14M5 12h14",
  tick: "M5 13l4 4L19 7",
  save: "M6 4h12v17l-6-5-6 5z",
  end: "M3 15c5-6 13-6 18 0l-3 3-4-2v-3h-4v3l-4 2z",
  mute: "M4 4l16 16M12 3a3 3 0 0 0-3 3v5M15 11V6M6 11a6 6 0 0 0 9 5",
  mail: "M3 6h18v13H3zM3 7l9 7 9-7",
  shield: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l4 2",
  play: "M8 5l11 7-11 7z",
  doc: "M6 3h9l4 4v14H6zM9 12h7M9 16h7",
};

export const Icon = ({ n, s = 18, fill }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill={fill ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={iconPaths[n]} />
  </svg>
);

const Van = ({ x, y, k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <ellipse cx="55" cy="51" rx="60" ry="5" fill="#03031c" opacity=".22" />
    <path d="M2 6q0-5 5-5h64l24 21 9 4q3 2 3 6v13H2z" fill="#fff" />
    <path d="M2 27h105v5q0 0 0 13H2z" fill="#480066" />
    <path d="M73 6l19 17H73z" fill="#a5dcf3" />
    <path d="M10 10h22v10H10z" fill="#6ec1e4" />
    <path d="M38 12h26M38 18h18" stroke="#c9b6d6" strokeWidth="3" strokeLinecap="round" />
    {[25, 84].map((item) => (
      <g key={item}>
        <circle cx={item} cy="45" r="10" fill="#1b1830" />
        <circle cx={item} cy="45" r="4.5" fill="#cfd0e0" />
      </g>
    ))}
    <path d="M102 30h6v5h-6z" fill="#f0b13a" />
  </g>
);

const artProps = { preserveAspectRatio: "xMidYMid slice", "aria-hidden": true };

const HouseArt = () => (
  <svg className="art" viewBox="0 0 300 210" {...artProps} preserveAspectRatio="xMidYMax slice">
    <path fill="#2b1a55" d="M0 0h300v210H0z" />
    <path fill="#5a3a86" d="M0 60q80-22 150-6t150-10v166H0z" />
    <path fill="#c77f9d" d="M0 104q90-24 160-8t140-10v124H0z" />
    <path fill="#f0b27a" d="M0 132q90-14 160-6t140-8v92H0z" />
    <circle cx="246" cy="34" r="12" fill="#fdecc8" />
    <g fill="#fff">
      {[
        [30, 24],
        [74, 40],
        [118, 16],
        [170, 34],
        [205, 16],
      ].map(([a, c]) => (
        <circle key={a} cx={a} cy={c} r="1.5" />
      ))}
    </g>
    <path fill="#22163f" d="M0 128l22-16 24 14 20-20 26 24 18-8v60H0zM214 126l26-18 22 14 38-20v70h-86z" />
    <path fill="#2f5b4c" d="M0 164h300v46H0z" />
    <path fill="#8b86a0" d="M0 184h300v26H0z" />
    <path fill="#fff" opacity=".6" d="M10 196h34v3H10zM78 196h34v3H78zM146 196h34v3h-34zM214 196h34v3h-34z" />
    <path fill="#f6efe6" d="M84 98h122v72H84z" />
    <path fill="#e2d3c4" d="M170 98h36v72h-36z" />
    <path fill="#3a2360" d="M72 102l46-42h64l38 42z" />
    <path fill="#4c3278" d="M72 102l46-42 34 42z" />
    <path fill="#ede2d6" d="M96 102l22-22 22 22z" />
    <path fill="#6a4a3a" d="M180 54h12v26h-12z" />
    <g fill="#ffd98a">
      <path d="M96 114h22v22H96zM182 114h16v22h-16zM112 88h12v10h-12z" />
    </g>
    <g stroke="#fff" strokeWidth="2.5" fill="none">
      <path d="M96 114h22v22H96zM107 114v22M96 125h22M182 114h16v22h-16zM190 114v22" />
    </g>
    <path fill="#480066" d="M134 122h22v48h-22z" />
    <circle cx="152" cy="147" r="1.8" fill="#f0b13a" />
    <path fill="#ffd98a" d="M138 127h14v10h-14z" />
    <path fill="#b9b2c6" d="M128 168h34l12 16h-58z" />
    <g fill="#1e4a3b">
      <circle cx="82" cy="164" r="11" />
      <circle cx="96" cy="167" r="8" />
      <circle cx="212" cy="164" r="12" />
    </g>
    <Van x={182} y={148} k={0.86} />
  </svg>
);

const ShopArt = () => (
  <svg className="art" viewBox="0 0 300 210" {...artProps}>
    <path fill="#bfe6f6" d="M0 0h300v210H0z" />
    <circle cx="44" cy="38" r="17" fill="#fff3cf" />
    <g fill="#fff">
      <path d="M206 40q4-14 18-10 10-14 24 0 16-2 16 12h-58zM92 26q4-10 14-7 8-9 18 1 10-1 11 8H92z" />
    </g>
    <path fill="#9fcfe3" d="M0 76h52v110H0zM252 64h48v122h-48z" />
    <g fill="#d9f0f8">
      {[86, 106, 126].flatMap((item) =>
        [8, 28, 260, 280].map((entry) => (
          <path key={entry + "-" + item} d={`M${entry} ${item}h11v12h-11z`} />
        )),
      )}
    </g>
    <path fill="#f4eff7" d="M46 46h208v140H46z" />
    <path fill="#480066" d="M46 46h208v30H46z" />
    <path fill="#2a003d" d="M40 40h220v8H40z" />
    <g fill="#fff">
      <path d="M98 57h52v8H98zM156 57h46v8h-46z" />
    </g>
    {Array.from({ length: 10 }, (value, index) => (
      <path
        key={index}
        fill={index % 2 ? "#fff" : "#6ec1e4"}
        d={`M${46 + 20.8 * index} 76h20.8v18q-10.4 12-20.8 0z`}
      />
    ))}
    <path fill="#33245a" d="M62 112h68v58H62zM170 112h68v58h-68z" />
    <path fill="#ffe2a6" d="M66 116h60v50H66zM174 116h60v50h-60z" />
    <g fill="#a45ee0">
      <path d="M76 146h14v20H76zM100 138h16v28h-16z" />
    </g>
    <g fill="#6ec1e4">
      <path d="M184 142h12v24h-12zM204 150h20v16h-20z" />
    </g>
    <path fill="#fff" opacity=".4" d="M66 116h18l-18 26zM174 116h18l-18 26z" />
    <path fill="#480066" d="M136 108h28v72h-28z" />
    <path fill="#a5dcf3" d="M140 113h20v44h-20z" />
    <path fill="#fff" d="M143 126h14v10h-14z" />
    <path fill="#d3cbdc" d="M0 180h300v30H0z" />
    <path fill="#b7adc4" d="M0 196h300v14H0z" />
    <g>
      <path fill="#dc960f" d="M48 164h12v16H48zM240 164h12v16h-12z" />
      <circle cx="54" cy="156" r="11" fill="#2f7a5d" />
      <circle cx="246" cy="156" r="11" fill="#2f7a5d" />
    </g>
  </svg>
);

const Heater = ({ x, old }) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M24 58V16h-30M56 58V28h40" stroke={old ? "#8a5a3c" : "#d98a3d"} strokeWidth="7" fill="none" />
    <rect x="8" y="52" width="64" height="126" rx="14" fill={old ? "#b9ab9b" : "#f7f5fb"} />
    <path d="M54 52h4q14 0 14 14v98q0 14-14 14h-4z" fill={old ? "#a08f7d" : "#dcd5e6"} />
    {old ? (
      <g fill="#8a4b2a">
        <path d="M12 150q10-16 20 0t18-6v32H22q-10-2-10-12z" opacity=".85" />
        <circle cx="26" cy="86" r="6" opacity=".6" />
        <circle cx="46" cy="112" r="8" opacity=".5" />
      </g>
    ) : (
      <g>
        <rect x="18" y="80" width="30" height="34" rx="4" fill="#480066" />
        <path d="M23 88h20M23 95h14" stroke="#fff" strokeWidth="3" />
        <circle cx="33" cy="146" r="9" fill="#6ec1e4" />
        <path d="M33 146l5-5" stroke="#03031c" strokeWidth="2.5" />
      </g>
    )}
  </g>
);

const BeforeAfterArt = () => (
  <svg className="art" viewBox="0 0 300 250" {...artProps}>
    <path fill="#8f8577" d="M0 0h150v250H0z" />
    <path fill="#7a7063" d="M0 0h150v18H0zM60 90h70v3H60zM12 130h50v3H12z" />
    <path fill="#5e564b" d="M0 200h150v50H0z" />
    <path fill="#4d7f99" opacity=".75" d="M10 226q40-22 84-10t44 10q-30 16-70 14t-58-14z" />
    <g transform="translate(26 32)">
      <Heater x={0} old />
    </g>
    <path fill="#6fb2d2" d="M106 96q9 14 0 18-9-4 0-18zM112 130q9 14 0 18-9-4 0-18z" />
    <path fill="#dff2fa" d="M150 0h150v250H150z" />
    <path
      stroke="#c6e6f3"
      strokeWidth="2"
      d="M150 40h150M150 80h150M150 120h150M150 160h150M190 0v200M230 0v200M270 0v200"
    />
    <path fill="#cdbdd8" d="M150 200h150v50H150z" />
    <path fill="#b9a6c6" d="M150 200h150v6H150z" />
    <g transform="translate(182 32)">
      <Heater x={0} />
    </g>
    <path fill="#fff" d="M148 0h4v250h-4z" />
  </svg>
);

const PersonArt = () => (
  <svg className="art" viewBox="0 0 282 600" {...artProps}>
    <path fill="#cfe9f6" d="M0 0h282v600H0z" />
    <path
      stroke="#b5dcee"
      strokeWidth="3"
      d="M0 90h282M0 180h282M0 270h282M0 360h282M70 0v400M160 0v400M250 0v400"
    />
    <g transform="translate(176 60) scale(1.7)">
      <Heater x={0} />
    </g>
    <path fill="#7a5a96" d="M0 92h92v12H0zM0 190h78v12H0z" />
    <g>
      <path fill="#dc960f" d="M10 58h26v34H10z" />
      <path fill="#480066" d="M42 48h16v44H42z" />
      <path fill="#6ec1e4" d="M64 66h20v26H64zM12 158h34v32H12z" />
    </g>
    <path fill="#480066" d="M12 600q0-190 78-214l50-14 52 14q78 24 78 214z" />
    <path fill="#5e1a80" d="M90 386l26 214H60zM192 386l-26 214h56z" />
    <path fill="#c98f6b" d="M114 332h54v56q-27 28-54 0z" />
    <path fill="#b57c59" d="M114 344q27 22 54 0v18q-27 20-54 0z" />
    <rect x="90" y="226" width="102" height="128" rx="50" fill="#dba27d" />
    <path fill="#3a2418" d="M90 292q4 66 51 66t51-66q-6 26-18 30-33-14-66 0-12-4-18-30z" />
    <path fill="#fff" d="M122 326q19 14 38 0-4 14-19 14t-19-14z" />
    <g fill="#1b1830">
      <circle cx="121" cy="286" r="5.5" />
      <circle cx="161" cy="286" r="5.5" />
    </g>
    <path stroke="#3a2418" strokeWidth="5" strokeLinecap="round" d="M111 272q10-6 20-1M151 271q10-5 20 1" />
    <path stroke="#c08560" strokeWidth="4" fill="none" strokeLinecap="round" d="M141 290l-4 18h8" />
    <path fill="#6ec1e4" d="M84 254q0-58 57-58t57 58q-57-16-114 0z" />
    <path fill="#3f9cc4" d="M78 252q63-26 128 0 4 10-6 9-58-18-116 0-10 1-6-9z" />
    <rect x="170" y="440" width="52" height="30" rx="5" fill="#fff" />
    <path stroke="#480066" strokeWidth="4" d="M178 450h34M178 459h22" />
  </svg>
);

const MapArt = ({ tone = "a" }) => {
  const colors =
    tone === "a"
      ? {
          land: "#eef0ea",
          block: "#e1e3df",
          park: "#bfe3c4",
          water: "#9fd6ec",
          road: "#fff",
          main: "#ffd98a",
        }
      : { land: "#f5f1e8", block: "#e9e2d4", park: "#cfe5b8", water: "#a9cdf0", road: "#fff", main: "#fff" };
  return (
    <svg className="art" viewBox="0 0 300 330" {...artProps}>
      <path fill={colors.land} d="M0 0h300v330H0z" />
      <g fill={colors.block}>
        <path d="M14 92h54v40H14zM84 92h40v40H84zM14 150h54v44H14zM84 208h64v40H84zM166 92h44v52h-44zM226 160h60v44h-60zM166 208h44v40h-44zM14 262h54v44H14zM226 262h60v50h-60zM84 14h64v60H84z" />
      </g>
      <path fill={colors.park} d="M84 150h64v44H84zM226 20h74v56h-74zM166 262h44v50h-44z" />
      <g fill="#8fc79b">
        {[
          [96, 164],
          [114, 178],
          [134, 162],
          [244, 40],
          [268, 54],
          [284, 34],
          [180, 280],
          [196, 296],
        ].map(([a, c]) => (
          <circle key={a} cx={a} cy={c} r="6" />
        ))}
      </g>
      <path d="M-10 60Q70 40 90 0" stroke={colors.water} strokeWidth="26" fill="none" />
      <g stroke={colors.road} fill="none" strokeWidth="9">
        <path d="M0 84h300M0 142h300M0 200h300M0 254h300M76 0v330M156 0v330M218 0v330" />
      </g>
      {tone === "b" && (
        <path d="M-10 236Q120 226 190 150T310 60" stroke="#e8c77a" strokeWidth="16" fill="none" />
      )}
      <path d="M-10 236Q120 226 190 150T310 60" stroke={colors.main} strokeWidth="13" fill="none" />
      {tone === "b" && (
        <path
          className="route"
          d="M54 200H156V142H186"
          stroke="#2f6fed"
          strokeWidth="7"
          fill="none"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      )}
      {tone === "b" && (
        <>
          <circle cx="54" cy="200" r="18" fill="#2f6fed" opacity=".22" />
          <circle cx="54" cy="200" r="8" fill="#2f6fed" stroke="#fff" strokeWidth="3" />
        </>
      )}
    </svg>
  );
};

const screenNames = {
  lsa: "Google Local Services Ads",
  search: "Google Search",
  maps: "Google Maps",
  ai: "AI search",
  apple: "Apple Maps",
  bing: "Bing",
  facebook: "Facebook",
  instagram: "Instagram",
  reddit: "Reddit",
  x: "X",
  website: "Your website",
  landing: "Your landing page",
  video: "Your video",
  text: "Text messages",
  call: "Phone call",
  email: "Email",
  crm: "Your leads",
  review: "Reviews",
  desk: "AI Concierge",
  tracking: "Call tracking",
  report: "Monthly report",
};

const plumberLook = {
  q: "plumber near me",
  ask: "Who’s a good plumber near me?",
  need: "My water heater is leaking.",
  line: "Fixed right. Today.",
  does: ["Water heaters", "Leak repair", "Drain cleaning"],
};

const Stars = ({ n = "4.9" }) => (
  <span className="strs">
    {n} <b>{+n > 4.5 ? "★★★★★" : "★★★★☆"}</b>
  </span>
);

const Logo = ({ s = 38 }) => (
  <i className="logo" style={{ width: s, height: s, fontSize: 0.4 * s }}>
    YC
  </i>
);

const Face = ({ t, c, s = 34 }) => (
  <i className="face" style={{ width: s, height: s, background: c, fontSize: 0.38 * s }}>
    {t}
  </i>
);

const PhoneButton = ({ i, t, on }) => (
  <span className={`pb ${on ? "onn" : ""}`}>
    <Icon n={i} s={15} />
    {t}
  </span>
);

const SearchTop = ({ q, name, tabs }) => (
  <div className="srch">
    <p className="app">
      <b>{name}</b>
    </p>
    <p className="q">
      <Icon n="search" s={16} />
      <span>{q}</span>
      <Icon n="mic" s={16} />
    </p>
    <p className="tabz">
      {tabs.map((item, index) => (
        <span key={item} className={index ? "" : "onn"}>
          {item}
        </span>
      ))}
    </p>
  </div>
);

const AddressBar = ({ u }) => (
  <p className="url">
    <Icon n="lock" s={12} />
    {u}
  </p>
);

const OtherBusiness = ({ t, r, c: c2 }) => (
  <div className="biz dim">
    <i className="logo" style={{ background: c2 }} />
    <div>
      <b>{t}</b>
      <Stars n={r} />
      <small>Closed now</small>
    </div>
  </div>
);

const Wave = ({ n = 22 }) => (
  <span className="wave" aria-hidden="true">
    {Array.from({ length: n }, (value, index) => (
      <i
        key={index}
        style={{ height: `${25 + ((37 * index) % 70)}%`, animationDelay: `${(index % 7) * 0.11}s` }}
      />
    ))}
  </span>
);

const Dock = ({ l, on = 0 }) => (
  <p className="dock">
    {l.map((item, index) => (
      <span key={item} className={index === on ? "onn" : ""}>
        <Icon n={item} s={21} />
      </span>
    ))}
  </p>
);

/** The phone mockup. `id` picks the screen; `look` changes the words for one industry. */
export function Phone({ id, look = plumberLook }) {
  const Art = look.shop ? ShopArt : HouseArt;
  const services = look.does ?? plumberLook.does;
  const screen = {
    lsa: (
      <>
        <SearchTop q={look.q} name="Google Local Services Ads" tabs={["All", "Maps", "Photos", "News"]} />
        <div className="sec">
          <p className="cap">Sponsored</p>
          <div className="biz win">
            <Logo s={46} />
            <div>
              <b>Your Company</b>
              <Stars />
              <small>
                <em>Open now</em>
                {" · Serves your area"}
              </small>
            </div>
            <p className="pair">
              <PhoneButton i="phone" t="Call" on />
              <PhoneButton i="chat" t="Message" />
            </p>
          </div>
          <OtherBusiness t="Another company" r="4.2" c="#b9c6cf" />
          <OtherBusiness t="Another company" r="3.9" c="#cdbfb2" />
        </div>
        <div className="sec">
          <p className="cap">Other results</p>
          <p className="res">
            <small>directory.example</small>
            <b>Ten to call in your town</b>
          </p>
        </div>
      </>
    ),
    search: (
      <>
        <SearchTop
          q="new water heater cost"
          name="Google Search"
          tabs={["All", "Shopping", "Photos", "Maps"]}
        />
        <div className="sec win2">
          <p className="cap">Sponsored</p>
          <p className="site1">
            <Logo s={26} />
            <span>
              Your Company<small>yourcompany.com</small>
            </span>
          </p>
          <b className="blue">New water heater, installed this week</b>
          <p className="txt">Clear price before we start. Licensed and insured. Free quote by phone.</p>
          <p className="links">
            <span>Free quote</span>
            <span>Prices</span>
            <span>Reviews</span>
          </p>
          <p className="pair">
            <PhoneButton i="phone" t="Call now" on />
          </p>
        </div>
        <div className="sec">
          <p className="cap">People also ask</p>
          {["How long does a water heater last?", "Repair or replace?", "Gas or electric?"].map((item) => (
            <p key={item} className="askq">
              {item}
              <Icon n="down" s={14} />
            </p>
          ))}
        </div>
      </>
    ),
    bing: (
      <>
        <SearchTop q={look.q} name="Bing" tabs={["All", "Maps", "Images", "Videos"]} />
        <div className="panel">
          <div className="pic">
            <Art />
          </div>
          <div className="inn">
            <p className="row">
              <b className="h">Your Company</b>
              <Logo s={30} />
            </p>
            <Stars />
            <p className="trio1">
              <PhoneButton i="web" t="Site" />
              <PhoneButton i="go" t="Go" />
              <PhoneButton i="phone" t="Call" on />
            </p>
            <p className="fact">
              <Icon n="clock" s={15} />
              <span>
                <em>Open</em>
                {" · Closes 8 pm"}
              </span>
            </p>
            <p className="fact">
              <Icon n="home" s={15} />
              <span>Serves your town and nearby</span>
            </p>
          </div>
        </div>
        <div className="sec">
          <p className="res">
            <small>yourcompany.com</small>
            <b>Your Company: services and prices</b>
          </p>
        </div>
      </>
    ),
    maps: (
      <div className="full">
        <MapArt />
        <p className="q float">
          <Icon n="search" s={16} />
          <span>{look.q}</span>
          <Icon n="mic" s={16} />
        </p>
        <p className="chips">
          <span>Open now</span>
          <span>Top rated</span>
          <span>Nearby</span>
        </p>
        <i className="pin small1" style={{ left: "18%", top: "26%" }} />
        <i className="pin small1" style={{ left: "78%", top: "33%" }} />
        <div className="pin bigp" style={{ left: "46%", top: "40%" }}>
          <span>YC</span>
        </div>
        <b className="label" style={{ left: "46%", top: "41%" }}>
          Your Company
        </b>
        <div className="sheet1">
          <i className="grab" />
          <p className="row">
            <b className="h">Your Company</b>
            <Logo s={34} />
          </p>
          <Stars />
          <small>
            <em>Open now</em>
            {" · 6 min away"}
          </small>
          <p className="trio1">
            <PhoneButton i="go" t="Go" on />
            <PhoneButton i="phone" t="Call" />
            <PhoneButton i="web" t="Site" />
          </p>
          <div className="shots">
            <Art />
            {look.shop ? <MapArt /> : <BeforeAfterArt />}
          </div>
        </div>
      </div>
    ),
    apple: (
      <div className="full">
        <MapArt tone="b" />
        <div className="pin bigp rnd" style={{ left: "62%", top: "25%" }}>
          <span>YC</span>
        </div>
        <b className="label" style={{ left: "62%", top: "26%" }}>
          Your Company
        </b>
        <div className="sheet1 tall0">
          <i className="grab" />
          <p className="q">
            <Icon n="search" s={16} />
            <span>{look.q.replace(/ near me$/, "")}</span>
          </p>
          <p className="row" style={{ marginTop: 12 }}>
            <span>
              <b className="h">Your Company</b>
              <small>Apple Maps · Open now</small>
            </span>
            <Logo s={38} />
          </p>
          <p className="bigbtn">
            <Icon n="go" s={18} />
            Directions, 6 min
          </p>
          <p className="trio1">
            <PhoneButton i="phone" t="Call" />
            <PhoneButton i="web" t="Site" />
            <PhoneButton i="save" t="Save" />
          </p>
          <p className="stat3">
            <span>
              <small>Hours</small>
              <em>Open</em>
            </span>
            <span>
              <small>Rating</small>
              <b>4.9</b>
            </span>
            <span>
              <small>Distance</small>
              <b>2 mi</b>
            </span>
          </p>
        </div>
      </div>
    ),
    ai: (
      <div className="chatx">
        <p className="hd">
          <Icon n="menu" />
          <b>AI search</b>
          <Icon n="plus" />
        </p>
        <div className="msgs">
          <p className="us grey">{look.ask}</p>
          <div className="bot">
            <p>Here are three nearby. The first one looks like the best match.</p>
            <div className="pick1">
              <Logo s={36} />
              <div>
                <b>Your Company</b>
                <small>Strong recent reviews, clear prices, open now</small>
              </div>
            </div>
            <p className="txt">Why: their site explains each service, and their details match everywhere.</p>
            <p className="srcs">
              <span>yourcompany.com</span>
              <span>Map listing</span>
            </p>
            <p className="or">
              <b>2.</b>
              {" Another company"}
            </p>
            <p className="or">
              <b>3.</b>
              {" Another company"}
            </p>
          </div>
        </div>
        <p className="type">
          Ask a question
          <Icon n="mic" s={18} />
        </p>
      </div>
    ),
    facebook: (
      <>
        <p className="hd left">
          <b>Facebook</b>
          <span>
            <Icon n="search" />
            <Icon n="chat" />
          </span>
        </p>
        <div className="card1">
          <p className="by">
            <Logo />
            <span>
              <b>Your Company</b>
              <small>Sponsored · Near you</small>
            </span>
          </p>
          <p className="txt">Cold shower this morning? Our crews have openings today.</p>
          <div className="pic tall1">
            <HouseArt />
          </div>
          <p className="offer1">
            <span>
              <small>yourcompany.com</small>
              <b>Free quote today</b>
            </span>
            <em>Get quote</em>
          </p>
          <p className="acts1">
            <span>
              <Icon n="like" s={16} />
              Like
            </span>
            <span>
              <Icon n="chat" s={16} />
              Comment
            </span>
            <span>
              <Icon n="share" s={16} />
              Share
            </span>
          </p>
        </div>
        <div className="card1">
          <p className="by">
            <Face t="MJ" c="#d98a5b" />
            <span>
              <b>A neighbor</b>
              <small>2 h</small>
            </span>
          </p>
          <p className="txt">Anyone know a good plumber?</p>
        </div>
      </>
    ),
    instagram: (
      <>
        <p className="hd left">
          <b>Instagram</b>
          <span>
            <Icon n="heart" />
            <Icon n="send" />
          </span>
        </p>
        <p className="rings">
          {[
            ["YC", "#480066", "You"],
            ["AK", "#d98a5b", "Ana"],
            ["LB", "#2f7a5d", "Lee"],
            ["SR", "#3f7fb0", "Sam"],
          ].map(([a, c, d]) => (
            <span key={a}>
              <Face t={a} c={c} s={46} />
              <small>{d}</small>
            </span>
          ))}
        </p>
        <p className="by pad">
          <Logo s={30} />
          <span>
            <b>yourcompany</b>
            <small>Your town</small>
          </span>
        </p>
        <div className="pic sq">
          <BeforeAfterArt />
          <span className="tag1">Before</span>
          <span className="tag1 r">After</span>
        </div>
        <p className="icons">
          <Icon n="heart" s={22} fill />
          <Icon n="chat" s={22} />
          <Icon n="send" s={22} />
          <Icon n="save" s={22} />
        </p>
        <p className="txt pad">
          <b>yourcompany</b>
          {" Old tank out, new one in. Hot water by dinner."}
        </p>
        <Dock l={["home", "search", "plus", "play", "user"]} />
      </>
    ),
    reddit: (
      <>
        <p className="hd left">
          <b>Reddit</b>
          <span>
            <Icon n="search" />
            <Icon n="user" />
          </span>
        </p>
        <div className="card1">
          <p className="by">
            <Face t="h" c="#2f7a5d" s={28} />
            <span>
              <b>Home owners group</b>
              <small>4 h</small>
            </span>
          </p>
          <b className="h2x">Is it worth fixing a 12-year-old water heater?</b>
          <p className="txt">It’s leaking from the bottom. The repair quote seems high.</p>
          <p className="votes">
            <span>
              <Icon n="up" s={14} />
              Vote
              <Icon n="down" s={14} />
            </span>
            <span>
              <Icon n="chat" s={14} />
              Replies
            </span>
            <span>
              <Icon n="share" s={14} />
            </span>
          </p>
        </div>
        <div className="card1 rep">
          <p className="by">
            <Logo s={28} />
            <span>
              <b>Your Company</b>
              <small>Local plumber · 1 h</small>
            </span>
          </p>
          <p className="txt">
            We’re a plumbing company, so weigh this as you like. A leak at the bottom means the tank itself is
            gone. Don’t pay to repair it.
          </p>
          <p className="txt">Check the date on the label. Past 10 years, put the money toward a new one.</p>
          <p className="votes">
            <span>
              <Icon n="up" s={14} />
              Helpful
              <Icon n="down" s={14} />
            </span>
            <span>Reply</span>
          </p>
        </div>
      </>
    ),
    x: (
      <>
        <p className="hd left">
          <b>X</b>
          <span>
            <Icon n="search" />
          </span>
        </p>
        <p className="tabz tw2">
          <span className="onn">For you</span>
          <span>Following</span>
        </p>
        {[
          ["Freeze warning tonight. Let your taps drip and open the cabinet doors.", "12 m"],
          ["Know where your main shut-off is? Find it now, before you need it.", "3 h"],
          ["We’re on call all night if a pipe bursts.", "5 h"],
        ].map(([a, c], index) => (
          <div key={a} className="tw">
            <Logo s={36} />
            <div>
              <p>
                <b>Your Company</b> <small>{c}</small>
              </p>
              <p className="txt">{a}</p>
              {index === 0 && (
                <div className="pic low">
                  <HouseArt />
                </div>
              )}
              <p className="icons sm">
                <Icon n="chat" s={15} />
                <Icon n="up" s={15} />
                <Icon n="heart" s={15} />
                <Icon n="share" s={15} />
              </p>
            </div>
          </div>
        ))}
      </>
    ),
    website: (
      <div className="web">
        <AddressBar u="yourcompany.com" />
        <p className="nav1">
          <Logo s={28} />
          <b>Your Company</b>
          <Icon n="menu" />
        </p>
        <div className="hero1">
          <Art />
          <div>
            <b>{look.line}</b>
            <p>
              <Stars />
            </p>
          </div>
        </div>
        <p className="cta1">
          <Icon n="phone" s={17} />
          Tap to call
        </p>
        <p className="trust">
          <span>
            <Icon n="shield" s={18} />
            Insured
          </span>
          <span>
            <Icon n="clock" s={18} />
            Open now
          </span>
          <span>
            <Icon n="tick" s={18} />
            Clear prices
          </span>
        </p>
        <b className="h">How can we help?</b>
        {services.slice(0, 3).map((item) => (
          <p key={item} className="svcx">
            {item}
            <Icon n="next" s={15} />
          </p>
        ))}
      </div>
    ),
    landing: (
      <div className="web">
        <AddressBar u="yourcompany.com/water-heater" />
        <div className="top1">
          <small>This week only</small>
          <b>A new water heater, installed this week</b>
          <p>
            <Icon n="tick" s={15} />
            Clear price before we start
          </p>
          <p>
            <Icon n="tick" s={15} />
            Licensed and insured
          </p>
        </div>
        <div className="form1">
          <b className="h">Get a free quote</b>
          <p className="fld">Sam Rivera</p>
          <p className="fld onn">
            (555) 010-0142
            <i />
          </p>
          <p className="cta1">Get my quote</p>
          <small>We call back in minutes.</small>
        </div>
        <div className="pic low">
          <HouseArt />
        </div>
      </div>
    ),
    video: (
      <div className="full vid">
        <PersonArt />
        <p className="pgbar">
          <i />
        </p>
        <p className="hd clear">
          <b>Your video</b>
        </p>
        <p className="rail">
          <Icon n="heart" s={27} fill />
          <Icon n="chat" s={27} />
          <Icon n="share" s={27} />
        </p>
        <div className="cap2">
          <p className="by">
            <Logo s={32} />
            <b>Your Company</b>
          </p>
          <p className="sub">
            {"“Three signs your "}
            <mark>water heater</mark>
            {" is about to go.”"}
          </p>
          <small>Made with AI, approved by you</small>
        </div>
      </div>
    ),
    text: (
      <div className="chatx">
        <p className="hd">
          <Icon n="back" />
          <span className="who1">
            <Logo s={32} />
            <small>Your Company</small>
          </span>
          <Icon n="phone" />
        </p>
        <div className="msgs">
          <p className="missd">
            <Icon n="phone" s={14} />
            Missed call · 8:42 pm
          </p>
          <p className="us inn">Sorry we missed you. How can we help?</p>
          <p className="them">{look.need}</p>
          <p className="us inn">We have tomorrow at 9 am. Shall I book it?</p>
          <p className="them">Yes please!</p>
          <div className="ev">
            <i>
              <small>Tue</small>14
            </i>
            <span>
              <b>You’re booked</b>
              <small>Tomorrow, 9:00 am</small>
            </span>
            <Icon n="tick" s={20} />
          </div>
          <small className="sent">Sent while you were busy</small>
        </div>
        <p className="type">
          Text message
          <Icon n="send" s={18} />
        </p>
      </div>
    ),
    call: (
      <div className="ring">
        <small>Answered by your AI receptionist</small>
        <b className="nm">New caller</b>
        <span className="tm">00:24</span>
        <div className="orb">
          <i />
          <i />
          <Icon n="phone" s={36} fill />
        </div>
        <Wave n={26} />
        <div className="said">
          <p>“Thanks for calling Your Company. What’s going on?”</p>
          <p className="c">“I need someone first thing.”</p>
          <p>“I can get someone to you at 7 am. What’s the address?”</p>
        </div>
        <p className="keys">
          <span>
            <Icon n="mute" s={22} />
          </span>
          <span className="off">
            <Icon n="end" s={24} fill />
          </span>
          <span>
            <Icon n="user" s={22} />
          </span>
        </p>
      </div>
    ),
    email: (
      <div className="mail">
        <p className="hd">
          <Icon n="back" />
          <b>Email</b>
          <Icon n="save" />
        </p>
        <b className="h2x">Time for your yearly check?</b>
        <p className="by">
          <Logo s={34} />
          <span>
            <b>Your Company</b>
            <small>to Sam · 8:05 am</small>
          </span>
        </p>
        <div className="letter">
          <div className="pic low">
            <HouseArt />
          </div>
          <div className="inn">
            <p>Hi Sam,</p>
            <p>
              It’s been a year since we put in your water heater. A quick check now can catch small problems
              early.
            </p>
            <p className="cta1">Pick a time</p>
            <p>
              Thanks,
              <br />
              Your Company
            </p>
          </div>
        </div>
        <p className="pair">
          <PhoneButton i="back" t="Reply" />
          <PhoneButton i="send" t="Forward" />
        </p>
      </div>
    ),
    crm: (
      <>
        <p className="hd left">
          <b>Your leads</b>
          <span>
            <Icon n="search" />
            <Icon n="bell" />
          </span>
        </p>
        <div className="toast">
          <Icon n="bell" s={18} />
          <span>
            <b>New lead from Google Maps</b>
            <small>Call Sam back now</small>
          </span>
        </div>
        <p className="pipe">
          <span className="onn">All</span>
          <span>New</span>
          <span>Quoted</span>
          <span>Booked</span>
        </p>
        {[
          ["SR", "Sam R.", "Water heater · Maps", "New", "n", "#3f7fb0"],
          ["AP", "Ana P.", "Repipe · Website", "Quote sent", "q1", "#a45ee0"],
          ["LK", "Lee K.", "Drain · Local ads", "Booked", "b", "#d98a5b"],
          ["JM", "Jo M.", "Leak repair · Facebook", "Done", "d", "#2f7a5d"],
          ["TB", "Tom B.", "Water heater · Call", "Quote sent", "q1", "#8b86a0"],
        ].map(([a, c, d, e, f, g]) => (
          <div key={c} className="ld">
            <Face t={a} c={g} />
            <span>
              <b>{c}</b>
              <small>{d}</small>
            </span>
            <em className={f}>{e}</em>
          </div>
        ))}
        <Dock l={["home", "chat", "cal", "user"]} />
      </>
    ),
    review: (
      <div className="rev">
        <p className="hd left">
          <b>Reviews</b>
        </p>
        <div className="toast plain">
          <Logo s={32} />
          <span>
            <b>Your Company</b>
            <small>Thanks, Lee! Would you leave a quick review?</small>
          </span>
        </div>
        <div className="rate">
          <Logo s={54} />
          <b className="h2x">How was your visit?</b>
          <p className="five">
            {[1, 2, 3, 4, 5].map((item) => (
              <i key={item} style={{ animationDelay: `${0.35 + 0.13 * item}s` }}>
                ★
              </i>
            ))}
          </p>
          <p className="chips st">
            <span className="onn">On time</span>
            <span className="onn">Tidy</span>
            <span>Friendly</span>
            <span className="onn">Fair price</span>
          </p>
          <p className="cta1">Post review</p>
        </div>
        <div className="toast good">
          <Icon n="tick" s={20} />
          <span>
            <b>Posted</b>
            <small>It now shows on your profile</small>
          </span>
        </div>
      </div>
    ),
    desk: (
      <div className="chatx">
        <p className="hd">
          <Icon n="menu" />
          <b>AI Concierge</b>
          <Icon n="bell" />
        </p>
        <div className="msgs">
          <p className="us">Send Ana her invoice, and remind me to call Sam at 3.</p>
          <p className="them">Done. Here’s what I did:</p>
          {[
            ["doc", "Invoice sent to Ana", "Just now"],
            ["bell", "Call Sam", "Reminder, 3:00 pm"],
          ].map(([a, c, d]) => (
            <div key={c} className="did1">
              <i>
                <Icon n={a} s={18} />
              </i>
              <span>
                <b>{c}</b>
                <small>{d}</small>
              </span>
              <Icon n="tick" s={18} />
            </div>
          ))}
          <p className="us">What’s left today?</p>
          <p className="them">Two things: check Lee’s quote, and order parts for Friday.</p>
        </div>
        <p className="type talk">
          <Wave n={18} />
          <Icon n="mic" s={18} />
        </p>
      </div>
    ),
    tracking: (
      <>
        <p className="hd left">
          <b>Call tracking</b>
          <span>
            <Icon n="search" />
          </span>
        </p>
        <div className="card1">
          <p className="cap">Where your calls came from</p>
          {[
            ["Local ads", 92, "#480066"],
            ["Maps", 64, "#6ec1e4"],
            ["Website", 45, "#a45ee0"],
            ["Facebook", 24, "#dc960f"],
          ].map(([a, c, d]) => (
            <p key={a} className="mt1">
              <span>{a}</span>
              <i>
                <u style={{ width: `${c}%`, background: d }} />
              </i>
            </p>
          ))}
        </div>
        <p className="cap pad">Latest calls</p>
        <div className="card1 play1">
          <p className="by">
            <i className="pl">
              <Icon n="play" s={15} fill />
            </i>
            <span>
              <b>Water heater job</b>
              <small>Local ads · 4 min</small>
            </span>
            <em>Booked</em>
          </p>
          <Wave n={34} />
        </div>
        {[
          ["Price question", "Maps · 2 min", "Call back"],
          ["Drain cleaning", "Website · 3 min", "Booked"],
        ].map(([a, c, d]) => (
          <div key={a} className="ld">
            <i className="pl">
              <Icon n="phone" s={15} />
            </i>
            <span>
              <b>{a}</b>
              <small>{c}</small>
            </span>
            <em className={d === "Booked" ? "b" : "n"}>{d}</em>
          </div>
        ))}
      </>
    ),
    report: (
      <>
        <p className="hd left">
          <b>Monthly report</b>
          <small className="ex">Example</small>
        </p>
        <div className="kpi">
          <p>
            <small>Leads</small>
            <b>42</b>
          </p>
          <p>
            <small>Answered</small>
            <b>39</b>
          </p>
          <p>
            <small>Missed</small>
            <b>3</b>
          </p>
        </div>
        <div className="card1">
          <p className="cap">Leads each week</p>
          <svg className="line1" viewBox="0 0 250 96" aria-hidden="true">
            <path d="M0 24h250M0 48h250M0 72h250" stroke="#ece5f0" />
            <path d="M0 96V78L62 64 125 58 188 34 250 14V96z" fill="#d8eff9" />
            <path
              className="draw"
              d="M0 78L62 64 125 58 188 34 250 14"
              fill="none"
              stroke="#480066"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="246" cy="15" r="6" fill="#480066" stroke="#fff" strokeWidth="2.5" />
          </svg>
        </div>
        <div className="card1">
          <p className="cap">Where they came from</p>
          <div className="don">
            <svg viewBox="0 0 42 42" aria-hidden="true">
              {[
                [19, 0, "#480066"],
                [11, 19, "#6ec1e4"],
                [8, 30, "#a45ee0"],
                [4, 38, "#dc960f"],
              ].map(([a, c, d]) => (
                <circle
                  key={d}
                  cx="21"
                  cy="21"
                  r="15.9"
                  fill="none"
                  stroke={d}
                  strokeWidth="7"
                  strokeDasharray={`${a / 0.42 - 1} ${101 - a / 0.42}`}
                  strokeDashoffset={25 - c / 0.42}
                />
              ))}
            </svg>
            <ul>
              {[
                ["Local ads", 19, "#480066"],
                ["Maps", 11, "#6ec1e4"],
                ["Website", 8, "#a45ee0"],
                ["Facebook", 4, "#dc960f"],
              ].map(([a, c, d]) => (
                <li key={a}>
                  <i style={{ background: d }} />
                  {a}
                  <b>{c}</b>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="card1 nxt">
          <b>Next month</b>
          <p className="txt">Move more budget to water heater jobs.</p>
        </div>
      </>
    ),
  }[id];
  const dark = id === "call" || id === "video";
  return (
    <div
      className={`fone s-${id}`}
      role="img"
      aria-label={`Example of how your business could look: ${screenNames[id]}`}
    >
      <i className="key1" />
      <i className="key2" />
      <div className={`fscreen ${dark ? "dk" : ""}`}>
        <p className="sbar">
          <span>{id === "call" ? "2:14" : "9:41"}</span>
          <i />
          <svg width="44" height="13" viewBox="0 0 44 13" fill="currentColor" aria-hidden="true">
            <path d="M0 9h3v4H0zM5 6h3v7H5zM10 3h3v10h-3z" />
            <rect
              x="20"
              y="1.5"
              width="20"
              height="10"
              rx="3"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <rect x="22" y="3.5" width="14" height="6" rx="1.5" />
            <path d="M41.5 5h1.5v3h-1.5z" />
          </svg>
        </p>
        <div key={id} className="fbody">
          {screen}
        </div>
        <i className="bar0" />
      </div>
    </div>
  );
}

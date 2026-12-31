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
  chevd: "M5 9l7 7 7-7",
  pin: "M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12zM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  edit: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
  copy: "M8 8h12v12H8zM16 8V4H4v12h4",
  video: "M3 7h12v10H3zM15 11l6-4v10l-6-4",
  keys: "M6 6h.01M12 6h.01M18 6h.01M6 12h.01M12 12h.01M18 12h.01M6 18h.01M12 18h.01M18 18h.01",
  speak: "M4 9v6h4l6 5V4L8 9zM17 9a4 4 0 0 1 0 6M19.500 6.500a8 8 0 0 1 0 11",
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

const Photo = ({ n, at = "50% 50%", zoom }) => (
  <img
    className="art"
    src={`/mock-${n}.webp`}
    alt=""
    loading="lazy"
    decoding="async"
    style={{ objectPosition: at, ...(zoom ? { scale: String(zoom), transformOrigin: at } : {}) }}
  />
);

const MapPhoto = ({ tone = "a" }) => (
  <img className="art" src={`/mock-map-${tone}.webp`} alt="" loading="lazy" decoding="async" />
);

const screenNames = {
  lsa: "Google Local Services Ads",
  search: "Google Search",
  maps: "Google Maps",
  ai: "AI search",
  chatgpt: "ChatGPT ads",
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
  ring: "A new call coming in",
  email: "Email",
  crm: "Your customers",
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

const Stars = ({ n = "4.9", of = "128" }) => (
  <span className="strs">
    {n}{" "}
    <b className="st5" style={{ "--n": n / 5 }}>
      ★★★★★
    </b>
    {" ("}
    {of})
  </span>
);

const RoundButton = ({ i, t, on }) => (
  <span className={`rnd1 ${on ? "onn" : ""}`}>
    <i>
      <Icon n={i} s={19} />
    </i>
    {t}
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
      <i className="me">S</i>
    </p>
    <p className="q">
      <Icon n="search" s={16} />
      <span>{q}</span>
      <Icon n="mic" s={16} />
    </p>
    <p className="tabz">
      {tabs.map((tab, index) => (
        <span key={tab} className={index ? "" : "onn"}>
          {tab}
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

const OtherBusiness = ({ t, r, of, at }) => (
  <div className="biz dim">
    <i className="thumb">
      <Photo n="house" at={at} zoom={2.2} />
    </i>
    <div>
      <b>{t}</b>
      <Stars n={r} of={of} />
      <small>
        <u>Closed</u>
        {" · Opens 8 AM"}
      </small>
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
    {l.map((icon, index) => (
      <span key={icon} className={index === on ? "onn" : ""}>
        <Icon n={icon} s={21} />
      </span>
    ))}
  </p>
);

export function Phone({ id, look = plumberLook }) {
  const isPlumber = look === plumberLook;
  const services = look.does ?? plumberLook.does;
  const kind = isPlumber ? "Plumber" : look.shop ? "Local business" : "Home services";
  const mainPhoto = <Photo n={look.shop ? "store" : "house"} at={look.shop ? "40% 60%" : "60% 60%"} />;
  const secondPhoto = (
    <Photo
      n={look.shop ? "desk" : isPlumber ? "new" : "house"}
      at={look.shop ? "30% 50%" : isPlumber ? "50% 40%" : "92% 78%"}
      zoom={look.shop || isPlumber ? undefined : 1.7}
    />
  );
  const thirdPhoto = (
    <Photo
      n={look.shop ? "store" : isPlumber ? "sink" : "house"}
      at={look.shop ? "15% 70%" : isPlumber ? "70% 50%" : "20% 60%"}
      zoom={isPlumber ? undefined : 1.6}
    />
  );
  const screens = {
    lsa: (
      <>
        <SearchTop q={look.q} name="Google" tabs={["All", "Maps", "Images", "News", "Videos"]} />
        <div className="sec">
          <p className="cap">
            {"Sponsored "}
            <small>· Local Services Ads</small>
          </p>
          <div className="biz win">
            <div className="strip">
              <span>{mainPhoto}</span>
              <span>{secondPhoto}</span>
              <span>{thirdPhoto}</span>
            </div>
            <Logo s={42} />
            <div>
              <b>Your Company</b>
              <Stars />
              <small>
                <em>Open 24 hours</em>
                {" · Serves your area"}
              </small>
            </div>
            <p className="okz">
              <span>
                <Icon n="shield" s={14} />
                License checked
              </span>
              <span>
                <Icon n="tick" s={14} />
                Insured
              </span>
            </p>
            <p className="pair">
              <PhoneButton i="phone" t="Call" on />
              <PhoneButton i="chat" t="Message" />
            </p>
          </div>
          <OtherBusiness t="Another company" r="4.2" of="31" at="20% 60%" />
          <OtherBusiness t="Another company" r="3.9" of="12" at="85% 30%" />
        </div>
        <div className="sec">
          <p className="res">
            <small>directory.example › your-town</small>
            <b>10 local companies to call in your town</b>
            <small>Compare hours, prices and reviews near you.</small>
          </p>
        </div>
      </>
    ),
    search: (
      <>
        <SearchTop
          q="new water heater cost"
          name="Google"
          tabs={["All", "Shopping", "Images", "Maps", "News"]}
        />
        <div className="sec win2">
          <p className="cap">Sponsored</p>
          <p className="site1">
            <Logo s={28} />
            <span>
              Your Company<small>https://www.yourcompany.com</small>
            </span>
          </p>
          <div className="adrow">
            <b className="blue">New Water Heater, Installed This Week</b>
            <i className="thumb">
              <Photo n="new" at="50% 45%" />
            </i>
          </div>
          <p className="txt">
            Clear price before we start. Licensed and insured. Call for a free quote today.
          </p>
          {["Get a free quote", "See prices", "Read reviews"].map((text) => (
            <p key={text} className="slink">
              {text}
              <Icon n="next" s={15} />
            </p>
          ))}
          <p className="slink call0">
            <Icon n="phone" s={16} />
            Call (555) 010-0142
          </p>
        </div>
        <div className="sec">
          <b className="h">People also ask</b>
          {[
            "How long does a water heater last?",
            "Is it better to repair or replace?",
            "Gas or electric: which costs less?",
          ].map((question) => (
            <p key={question} className="askq">
              {question}
              <Icon n="chevd" s={16} />
            </p>
          ))}
        </div>
      </>
    ),
    bing: (
      <>
        <SearchTop q={look.q} name="Bing" tabs={["All", "Maps", "Images", "Videos", "News"]} />
        <div className="panel">
          <div className="trip">
            <span>{mainPhoto}</span>
            <span>{secondPhoto}</span>
            <span>{thirdPhoto}</span>
          </div>
          <div className="inn">
            <p className="row">
              <b className="h big0">Your Company</b>
              <Logo s={32} />
            </p>
            <Stars />
            <small className="blk">{kind}</small>
            <p className="four">
              <RoundButton i="phone" t="Call" on />
              <RoundButton i="go" t="Directions" />
              <RoundButton i="web" t="Website" />
              <RoundButton i="save" t="Save" />
            </p>
            <p className="fact">
              <Icon n="pin" s={18} />
              <span>120 Maple St, Your Town</span>
            </p>
            <p className="fact">
              <Icon n="clock" s={18} />
              <span>
                <em>Open</em>
                {" · Closes 8 PM"}
              </span>
            </p>
            <p className="fact">
              <Icon n="phone" s={18} />
              <span>(555) 010-0142</span>
            </p>
          </div>
        </div>
        <div className="sec">
          <p className="res">
            <small>https://www.yourcompany.com</small>
            <b>Your Company | Services and prices</b>
            <small>See what we do, what it costs and when we can come.</small>
          </p>
        </div>
      </>
    ),
    maps: (
      <div className="full">
        <MapPhoto />
        <p className="q float">
          <Icon n="menu" s={19} />
          <span>{look.q}</span>
          <Icon n="mic" s={18} />
          <i className="me">S</i>
        </p>
        <p className="chips">
          <span>
            <Icon n="clock" s={14} />
            Open now
          </span>
          <span>★ Top rated</span>
          <span>Nearby</span>
        </p>
        <i className="dotp" style={{ left: "17%", top: "27%" }} />
        <i className="dotp" style={{ left: "80%", top: "33%" }} />
        <i className="dotp" style={{ left: "72%", top: "21%" }} />
        <div className="pin2" style={{ left: "46%", top: "42%" }}>
          <b>YC</b>
        </div>
        <b className="label" style={{ left: "46%", top: "43%" }}>
          Your Company<small>4.9 ★</small>
        </b>
        <div className="sheet1">
          <i className="grab" />
          <b className="h big0">Your Company</b>
          <Stars />
          <small className="blk">
            {kind}
            {" · 6 min away"}
          </small>
          <small className="blk">
            <em>Open</em>
            {" · Closes 8 PM"}
          </small>
          <p className="pills">
            <PhoneButton i="go" t="Directions" on />
            <PhoneButton i="phone" t="Call" />
            <PhoneButton i="web" t="Website" />
            <PhoneButton i="save" t="Save" />
          </p>
          <div className="shots">
            <span>{mainPhoto}</span>
            <span>{secondPhoto}</span>
            <span>{thirdPhoto}</span>
          </div>
        </div>
      </div>
    ),
    apple: (
      <div className="full">
        <MapPhoto tone="b" />
        <div className="pin2 rnd" style={{ left: "58.6%", top: "19.6%" }}>
          <b>YC</b>
        </div>
        <b className="label" style={{ left: "58.6%", top: "20.6%" }}>
          Your Company
        </b>
        <p className="ways">
          <span>
            <Icon n="go" s={18} />
          </span>
          <span>
            <Icon n="web" s={18} />
          </span>
        </p>
        <div className="sheet1 tall0">
          <i className="grab" />
          <p className="row">
            <span>
              <b className="h big0">Your Company</b>
              <small className="blk">
                {kind}
                {" · Your Town"}
              </small>
            </span>
            <i className="xx">×</i>
          </p>
          <p className="tiles4">
            <span className="onn">
              <Icon n="go" s={20} />6 min
            </span>
            <span>
              <Icon n="phone" s={20} />
              Call
            </span>
            <span>
              <Icon n="web" s={20} />
              Website
            </span>
            <span>
              <Icon n="more" s={20} />
              More
            </span>
          </p>
          <p className="stat3">
            <span>
              <small>Hours</small>
              <em>Open</em>
            </span>
            <span>
              <small>128 ratings</small>
              <b>4.9 ★</b>
            </span>
            <span>
              <small>Distance</small>
              <b>2.1 mi</b>
            </span>
          </p>
          <div className="shots big1">
            <span>{mainPhoto}</span>
            <span>{secondPhoto}</span>
          </div>
        </div>
      </div>
    ),
    ai: (
      <div className="chatx">
        <p className="hd">
          <Icon n="menu" s={21} />
          <b>AI search</b>
          <Icon n="edit" s={20} />
        </p>
        <div className="msgs">
          <p className="us grey">{look.ask}</p>
          <div className="bot">
            <p>
              {"I found three close to you. "}
              <b>Your Company</b>
              {" looks like the best match:"}
            </p>
            <div className="pick1">
              <i className="thumb">
                <>{mainPhoto}</>
              </i>
              <div>
                <b>Your Company</b>
                <Stars />
                <small>Open now · 2.1 mi</small>
              </div>
            </div>
            <ul>
              <li>Strong recent reviews</li>
              <li>Prices explained on their site</li>
              <li>The same details everywhere online</li>
            </ul>
            <p className="srcs">
              <span>
                <Logo s={16} />
                yourcompany.com
              </span>
              <span>+2 sources</span>
            </p>
            <p>
              {"Two others nearby are "}
              <b>Another company</b>
              {" and "}
              <b>A third one</b>, but both are closed now.
            </p>
            <p className="acts0">
              <Icon n="copy" s={17} />
              <Icon n="like" s={17} />
              <Icon n="share" s={17} />
            </p>
          </div>
        </div>
        <p className="type">
          <Icon n="plus" s={20} />
          <span>Ask anything</span>
          <Icon n="mic" s={19} />
        </p>
      </div>
    ),
    chatgpt: (
      <div className="chatx">
        <p className="hd">
          <Icon n="menu" s={21} />
          <b>ChatGPT</b>
          <Icon n="edit" s={20} />
        </p>
        <div className="msgs">
          <p className="us grey">Why is my water heater leaking from the bottom?</p>
          <div className="bot">
            <p>Most often, it’s one of these:</p>
            <ul>
              <li>
                <b>A loose drain valve.</b>
                {" Often a quick fix."}
              </li>
              <li>
                <b>A worn-out tank.</b>
                {" It needs replacing."}
              </li>
            </ul>
            <p>Turn off the power and the water to it. Then have a plumber take a look.</p>
            <div className="gad">
              <small className="gadl">Sponsored</small>
              <div className="gadb">
                <i className="thumb">
                  <Photo n="new" at="50% 40%" />
                </i>
                <div>
                  <p className="by">
                    <Logo s={22} />
                    <span>Your Company</span>
                  </p>
                  <b>Leaking water heater? Fixed today.</b>
                  <small>Clear price before we start. Serving your town.</small>
                </div>
              </div>
            </div>
            <p className="acts0">
              <Icon n="copy" s={17} />
              <Icon n="like" s={17} />
              <Icon n="share" s={17} />
            </p>
          </div>
        </div>
        <p className="type">
          <Icon n="plus" s={20} />
          <span>Ask anything</span>
          <Icon n="mic" s={19} />
        </p>
      </div>
    ),
    facebook: (
      <>
        <p className="hd left">
          <b>Facebook</b>
          <span>
            <Icon n="plus" s={21} />
            <Icon n="search" s={21} />
            <Icon n="chat" s={21} />
          </span>
        </p>
        <div className="card1">
          <p className="by">
            <Logo s={40} />
            <span>
              <b>Your Company</b>
              <small>
                {"Sponsored · "}
                <Icon n="web" s={11} />
              </small>
            </span>
            <Icon n="more" s={20} />
          </p>
          <p className="txt">
            Cold shower this morning? We have openings today. Clear price before we start.
          </p>
          <div className="pic tall1">
            <Photo n="sink" at="60% 50%" />
          </div>
          <p className="offer1">
            <span>
              <small>YOURCOMPANY.COM</small>
              <b>Free quote today</b>
            </span>
            <em>Get quote</em>
          </p>
          <p className="cnts">
            <span>👍❤️ 48</span>
            <span>12 comments · 5 shares</span>
          </p>
          <p className="acts1">
            <span>
              <Icon n="like" s={18} />
              Like
            </span>
            <span>
              <Icon n="chat" s={18} />
              Comment
            </span>
            <span>
              <Icon n="share" s={18} />
              Share
            </span>
          </p>
        </div>
        <div className="card1">
          <p className="by">
            <Face t="MJ" c="#d98a5b" s={40} />
            <span>
              <b>A neighbor</b>
              <small>
                {"2 h · "}
                <Icon n="user" s={11} />
              </small>
            </span>
            <Icon n="more" s={20} />
          </p>
          <p className="txt">Anyone know a good plumber? Ours just retired.</p>
        </div>
      </>
    ),
    instagram: (
      <>
        <p className="hd left plain0">
          <b>Instagram</b>
          <span>
            <Icon n="heart" s={23} />
            <Icon n="send" s={23} />
          </span>
        </p>
        <p className="rings">
          {[
            ["YC", "#480066", "Your story"],
            ["AK", "#d98a5b", "ana.k"],
            ["LB", "#2f7a5d", "leeb"],
            ["SR", "#3f7fb0", "sam_r"],
            ["TP", "#8b5a9f", "tpark"],
          ].map(([initials, color, name]) => (
            <span key={initials}>
              <Face t={initials} c={color} s={56} />
              <small>{name}</small>
            </span>
          ))}
        </p>
        <p className="by pad">
          <Logo s={32} />
          <span>
            <b>yourcompany</b>
            <small>Your Town</small>
          </span>
          <Icon n="more" s={20} />
        </p>
        <div className="pic sq">
          <span className="half">
            <Photo n="old" at="50% 60%" />
          </span>
          <span className="half">
            <Photo n="new" at="50% 60%" />
          </span>
          <span className="tag1">Before</span>
          <span className="tag1 r">After</span>
        </div>
        <p className="icons">
          <Icon n="heart" s={25} fill />
          <Icon n="chat" s={25} />
          <Icon n="send" s={25} />
          <Icon n="save" s={25} />
        </p>
        <p className="txt pad">
          <b>214 likes</b>
          <br />
          <b>yourcompany</b>
          {" Old tank out, new one in. Hot water by dinner. 🔧"}
          <small className="blk">2 hours ago</small>
        </p>
        <Dock l={["home", "search", "plus", "play", "user"]} />
      </>
    ),
    reddit: (
      <>
        <p className="hd left">
          <Icon n="menu" s={21} />
          <b>Reddit</b>
          <span>
            <Icon n="search" s={21} />
            <i className="me">S</i>
          </span>
        </p>
        <div className="card1">
          <p className="by">
            <Face t="h" c="#2f7a5d" s={26} />
            <span>
              <b className="in0">Home owners group</b> <small className="in0">· 4h</small>
            </span>
            <Icon n="more" s={18} />
          </p>
          <b className="h2x">Is it worth fixing a 12-year-old water heater?</b>
          <p className="txt">It’s leaking from the bottom and the repair quote seems high.</p>
          <div className="pic rnd0">
            <Photo n="old" at="50% 78%" />
          </div>
          <p className="votes">
            <span>
              <Icon n="up" s={16} />
              86
              <Icon n="down" s={16} />
            </span>
            <span>
              <Icon n="chat" s={16} />
              23
            </span>
            <span>
              <Icon n="share" s={16} />
              Share
            </span>
          </p>
        </div>
        <div className="card1 rep">
          <p className="by">
            <Logo s={26} />
            <span>
              <b className="in0">Your Company</b> <small className="in0">· Local plumber · 1h</small>
            </span>
          </p>
          <p className="txt">
            We’re a plumbing company, so weigh this as you like. A leak at the bottom means the tank itself is
            gone. Don’t pay to repair it.
          </p>
          <p className="txt">Past 10 years, put the money toward a new one.</p>
          <p className="votes flat">
            <span>
              <Icon n="up" s={16} />
              41
              <Icon n="down" s={16} />
            </span>
            <span>
              <Icon n="chat" s={16} />
              Reply
            </span>
          </p>
        </div>
      </>
    ),
    x: (
      <>
        <p className="hd left">
          <i className="me">S</i>
          <b>X</b>
          <Icon n="more" s={20} />
        </p>
        <p className="tabz tw2">
          <span className="onn">For you</span>
          <span>Following</span>
        </p>
        {[
          [
            "Freeze warning tonight. Let your taps drip and open the cabinet doors under your sinks.",
            "12m",
            "9",
            "31",
            "120",
          ],
          ["Know where your main shut-off is? Find it now, before you need it.", "3h", "4", "12", "57"],
          ["We’re on call all night if a pipe bursts. (555) 010-0142", "5h", "2", "8", "33"],
        ].map(([text, time, replies, shares, likes], index) => (
          <div key={text} className="tw">
            <Logo s={40} />
            <div>
              <p>
                <b>Your Company</b>{" "}
                <small>
                  {"@yourcompany · "}
                  {time}
                </small>
              </p>
              <p className="txt">{text}</p>
              {index === 0 && (
                <div className="pic low">
                  <Photo n="house" at="60% 40%" />
                </div>
              )}
              <p className="icons sm">
                <span>
                  <Icon n="chat" s={16} />
                  {replies}
                </span>
                <span>
                  <Icon n="share" s={16} />
                  {shares}
                </span>
                <span>
                  <Icon n="heart" s={16} />
                  {likes}
                </span>
                <Icon n="save" s={16} />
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
          <Logo s={30} />
          <b>Your Company</b>
          <Icon n="menu" s={22} />
        </p>
        <div className="hero1">
          {mainPhoto}
          <div>
            <b>{look.line}</b>
            <p>
              <Stars />
            </p>
            <p className="cta1">
              <Icon n="phone" s={18} />
              Tap to call
            </p>
          </div>
        </div>
        <p className="trust">
          <span>
            <Icon n="shield" s={20} />
            Insured
          </span>
          <span>
            <Icon n="clock" s={20} />
            Open now
          </span>
          <span>
            <Icon n="tick" s={20} />
            Clear prices
          </span>
        </p>
        <b className="h big0">How can we help?</b>
        <div className="svcs">
          {services.slice(0, 3).map((service, index) => (
            <p key={service}>
              <i className="thumb">{[secondPhoto, thirdPhoto, mainPhoto][index]}</i>
              <span>{service}</span>
              <Icon n="next" s={16} />
            </p>
          ))}
        </div>
      </div>
    ),
    landing: (
      <div className="web">
        <AddressBar u="yourcompany.com/water-heater" />
        <div className="top1">
          <Photo n="new" at="50% 35%" />
          <div>
            <small>This week only</small>
            <b>A new water heater, installed this week</b>
            <p>
              <Icon n="tick" s={16} />
              Clear price before we start
            </p>
            <p>
              <Icon n="tick" s={16} />
              Licensed and insured
            </p>
          </div>
        </div>
        <div className="form1">
          <b className="h big0">Get a free quote</b>
          <p className="fld">
            <small>Name</small>Sam Rivera
          </p>
          <p className="fld onn">
            <small>Phone</small>(555) 010-0142
            <i />
          </p>
          <p className="cta1">Get my free quote</p>
          <small>We call back in minutes. No spam.</small>
        </div>
        <p className="quote0">
          <Stars />
          “Example review from a happy customer goes here.”
        </p>
      </div>
    ),
    video: (
      <div className="full vid">
        <Photo n="new" at="50% 40%" />
        <p className="hd clear">
          <b>For you</b>
        </p>
        <p className="rail">
          <span>
            <Logo s={44} />
          </span>
          <span>
            <Icon n="heart" s={30} fill />
            1.2K
          </span>
          <span>
            <Icon n="chat" s={30} />
            48
          </span>
          <span>
            <Icon n="save" s={30} />
            96
          </span>
          <span>
            <Icon n="share" s={30} />
            Share
          </span>
        </p>
        <div className="cap2">
          <p className="sub">
            {"“Three signs your "}
            <mark>water heater</mark>
            {" is about to go.”"}
          </p>
          <p className="by">
            <b>yourcompany</b>
          </p>
          <small>Made with AI, approved by you · #homecare</small>
        </div>
        <p className="pgbar">
          <i />
        </p>
      </div>
    ),
    text: (
      <div className="chatx im">
        <p className="hd">
          <Icon n="back" s={24} />
          <span className="who1">
            <Logo s={44} />
            <small>Your Company ›</small>
          </span>
          <Icon n="video" s={24} />
        </p>
        <div className="msgs">
          <small className="when0">
            <b>Missed call</b>
            {" · Today 8:42 PM"}
          </small>
          <p className="us inn">Hi, this is Your Company. Sorry we missed you! How can we help?</p>
          <p className="them">{look.need}</p>
          <p className="us inn">We can help with that. We have tomorrow at 9 AM. Shall I book it?</p>
          <p className="them">Yes please!</p>
          <div className="ev">
            <i>
              <small>TUE</small>14
            </i>
            <span>
              <b>You’re booked</b>
              <small>Tomorrow, 9:00 AM</small>
            </span>
            <Icon n="tick" s={22} />
          </div>
          <small className="sent">Delivered</small>
        </div>
        <p className="type">
          <Icon n="plus" s={20} />
          <span>Text message</span>
          <Icon n="mic" s={19} />
        </p>
      </div>
    ),
    ring: (
      <div className="ring inc">
        {mainPhoto}
        <div className="veil" />
        <small>Incoming call</small>
        <b className="nm">(555) 010-0142</b>
        <span className="tm">New customer</span>
        <div className="incb">
          <span>
            <i className="no">
              <Icon n="end" s={32} fill />
            </i>
            Decline
          </span>
          <span>
            <i className="yes">
              <Icon n="phone" s={30} fill />
            </i>
            Accept
          </span>
        </div>
      </div>
    ),
    call: (
      <div className="ring">
        {mainPhoto}
        <div className="veil" />
        <small>Answered by your AI receptionist</small>
        <b className="nm">(555) 010-0142</b>
        <span className="tm">New caller · 00:24</span>
        <Wave n={34} />
        <div className="said">
          <p>“Thanks for calling Your Company. What’s going on?”</p>
          <p className="c">“I need someone first thing tomorrow.”</p>
          <p>“I can get someone to you at 7 AM. What’s the address?”</p>
        </div>
        <div className="pad6">
          {[
            ["mute", "Mute"],
            ["keys", "Keypad"],
            ["speak", "Speaker"],
            ["plus", "Add"],
            ["user", "Take over"],
            ["doc", "Notes"],
          ].map(([icon, name]) => (
            <span key={name}>
              <i>
                <Icon n={icon} s={25} />
              </i>
              {name}
            </span>
          ))}
        </div>
        <span className="off0">
          <Icon n="end" s={30} fill />
        </span>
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
            <small>to Sam · 8:05 AM</small>
          </span>
        </p>
        <div className="letter">
          <div className="pic low">
            <Photo n="house" at="60% 60%" />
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
          <b>Your customers</b>
          <span>
            <Icon n="search" />
            <Icon n="bell" />
          </span>
        </p>
        <div className="toast">
          <Icon n="bell" s={18} />
          <span>
            <b>New customer from Google Maps</b>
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
        ].map(([initials, name, job, stage, look, color]) => (
          <div key={name} className="ld">
            <Face t={initials} c={color} />
            <span>
              <b>{name}</b>
              <small>{job}</small>
            </span>
            <em className={look}>{stage}</em>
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
            {[1, 2, 3, 4, 5].map((star) => (
              <i key={star} style={{ animationDelay: `${0.35 + 0.13 * star}s` }}>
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
            ["bell", "Call Sam", "Reminder, 3:00 PM"],
          ].map(([icon, title, note]) => (
            <div key={title} className="did1">
              <i>
                <Icon n={icon} s={18} />
              </i>
              <span>
                <b>{title}</b>
                <small>{note}</small>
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
          ].map(([name, share, color]) => (
            <p key={name} className="mt1">
              <span>{name}</span>
              <i>
                <u style={{ width: `${share}%`, background: color }} />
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
        ].map(([name, from, result]) => (
          <div key={name} className="ld">
            <i className="pl">
              <Icon n="phone" s={15} />
            </i>
            <span>
              <b>{name}</b>
              <small>{from}</small>
            </span>
            <em className={result === "Booked" ? "b" : "n"}>{result}</em>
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
            <small>New calls</small>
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
          <p className="cap">New calls each week</p>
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
              ].map(([count, before, color]) => (
                <circle
                  key={color}
                  cx="21"
                  cy="21"
                  r="15.9"
                  fill="none"
                  stroke={color}
                  strokeWidth="7"
                  strokeDasharray={`${count / 0.42 - 1} ${101 - count / 0.42}`}
                  strokeDashoffset={25 - before / 0.42}
                />
              ))}
            </svg>
            <ul>
              {[
                ["Local ads", 19, "#480066"],
                ["Maps", 11, "#6ec1e4"],
                ["Website", 8, "#a45ee0"],
                ["Facebook", 4, "#dc960f"],
              ].map(([name, count, color]) => (
                <li key={name}>
                  <i style={{ background: color }} />
                  {name}
                  <b>{count}</b>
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
  const dark = id === "call" || id === "ring" || id === "video";
  return (
    <div
      className={`fone s-${id}`}
      role="img"
      aria-label={`Example of how your business could look: ${screenNames[id]}`}
    >
      <i className="key1" />
      <i className="key2" />
      <div className={`fscreen ${dark ? "dk" : ""}`}>
        <div className="fscale">
          <p className="sbar">
            <span>{id === "call" ? "2:14" : "9:41"}</span>
            <i />
            <svg width="66" height="14" viewBox="0 0 66 14" fill="currentColor" aria-hidden="true">
              <path d="M0 9.5h3V13H0zM4.7 7h3v6h-3zM9.4 4.2h3V13h-3zM14.1 1h3v12h-3z" />
              <path d="M29 3.2c2.6 0 5 1 6.800 2.700l1.100-1.200A11.400 11.400 0 0 0 29 1.500 11.400 11.400 0 0 0 21.100 4.700l1.100 1.200A9.800 9.800 0 0 1 29 3.200zm0 3.700c1.600 0 3.100.6 4.200 1.700l1.200-1.200A7.700 7.700 0 0 0 29 5.200a7.700 7.700 0 0 0-5.400 2.200l1.200 1.200A6 6 0 0 1 29 6.900zm-2.900 3.100L29 13l2.900-3a4.100 4.100 0 0 0-5.800 0z" />
              <rect
                x="41.500"
                y="1.500"
                width="21"
                height="11"
                rx="3.400"
                fill="none"
                stroke="currentColor"
                opacity=".4"
              />
              <rect x="43.200" y="3.200" width="15" height="7.600" rx="2" />
              <path d="M64 5v4c.9-.3 1.500-1.100 1.500-2S64.900 5.300 64 5z" opacity=".5" />
            </svg>
          </p>
          <div key={id} className="fbody">
            {screens}
          </div>
          <i className="bar0" />
        </div>
      </div>
      <i className="glass" />
    </div>
  );
}

/** Google names countries with three letters. The browser's own list needs two. */
const codes =
  "usa US can CA gbr GB ind IN pak PK aus AU nzl NZ irl IE mex MX phl PH bgd BD nga NG zaf ZA ken KE gha GH egy EG mar MA sau SA are AE qat QA kwt KW omn OM bhr BH jor JO lbn LB irq IQ irn IR isr IL tur TR deu DE fra FR ita IT esp ES prt PT nld NL bel BE lux LU che CH aut AT dnk DK swe SE nor NO fin FI isl IS pol PL cze CZ svk SK hun HU rou RO bgr BG grc GR hrv HR srb RS svn SI ukr UA rus RU blr BY ltu LT lva LV est EE chn CN hkg HK twn TW jpn JP kor KR sgp SG mys MY idn ID tha TH vnm VN khm KH mmr MM lka LK npl NP afg AF kaz KZ uzb UZ bra BR arg AR chl CL col CO per PE ven VE ecu EC bol BO pry PY ury UY cri CR pan PA gtm GT hnd HN slv SV nic NI dom DO cub CU jam JM tto TT pri PR bhs BS brb BB guy GY dza DZ tun TN lby LY sdn SD eth ET uga UG tza TZ rwa RW sen SN civ CI cmr CM ago AO moz MZ zmb ZM zwe ZW mus MU cyp CY mlt MT alb AL mkd MK bih BA geo GE arm AM aze AZ mng MN".split(
    " ",
  );
const names = new Intl.DisplayNames("en-US", { type: "region" });

export function countryName(code) {
  const at = codes.indexOf(code.toLowerCase());
  return at < 0 ? (code === "zzz" ? "Unknown" : code.toUpperCase()) : names.of(codes[at + 1]);
}

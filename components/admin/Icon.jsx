const paths = {
  home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
  people:
    "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c0-4 3-6 6.5-6s6.500 2 6.500 6M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14.500c2.300.8 3.500 2.700 3.500 5.500",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",
  card: "M3 6h18v12H3zM3 10h18M7 15h4",
  text: "M5 6h14M5 10h14M5 14h14M5 18h8",
  form: "M4 5h16v5H4zM4 14h9v5H4zM17 16.500h3",
  layers: "M12 4l9 4.500-9 4.500-9-4.500zM3 13l9 4.500 9-4.500",
  page: "M6 3h8l4 4v14H6zM14 3v4h4M12 11v6M9 14h6",
  menu: "M4 5h16v14H4zM4 9h16M7 7h.01",
  brush:
    "M20 4L10 14M8 13c-2.500 0-4 1.800-4 4 0 1.500-1 2.500-1 2.500 3 1 8 .5 8-3.500 0-1.700-1.300-3-3-3z",
  power: "M12 3v9M6.500 6.500a8 8 0 1 0 11 0",
  tag: "M4 4h8l8 8-8 8-8-8zM8.500 8.500h.01",
  building: "M5 21V4h10v17M15 9h4v12M3 21h18M8.500 8h3M8.500 12h3M8.500 16h3",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  tool: "M14.500 6.500a4 4 0 0 1 5-1l-2.500 2.500 1 2 2 1 2-2.500c.5 3-2 5.500-5 5L9 20a2.500 2.500 0 0 1-3.500-3.500L13 9c-.3-1 .5-2 1.500-2.500z",
  help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.4-1 .9-1 1.700M12 17h.01",
  quote: "M4 5h16v11h-9l-5 4v-4H4zM8 9h8M8 12h5",
  video: "M3 6h12v12H3zM15 10l6-3v10l-6-3",
  image: "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5",
  rows: "M4 5h16v4H4zM4 11h16v4H4zM4 19h16",
  check: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12l3 3 5-6",
  link: "M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-5.500-5.500L12 7.500M14 10a4 4 0 0 0-6-.5l-3 3A4 4 0 0 0 10.500 18l1.500-1.500",
  arrow: "M4 7h10a5 5 0 0 1 0 10H8M11 14l-3 3 3 3",
  map: "M12 4v4M5 20v-4h14v4M12 8v8M9 4h6v4H9zM3 20h4M17 20h4M12 16v4M10 20h4",
  sliders: "M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4",
  pin: "M12 21s7-6.500 7-11.500a7 7 0 0 0-14 0C5 14.500 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.500 2",
  save: "M12 4v11M7.500 11l4.500 4.500 4.500-4.500M4 19h16",
  lock: "M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3",
  open: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",
  out: "M10 4H4v16h6M15 8l4 4-4 4M19 12H9",
  plus: "M12 5v14M5 12h14",
  back: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
  up: "M12 19V5M6 11l6-6 6 6",
  down: "M12 5v14M6 13l6 6 6-6",
  trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5",
  phone: "M7 3h10v18H7zM11 18h2",
  screen: "M3 5h18v11H3zM9 20h6M12 16v4",
  call: "M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a1.500 1.500 0 0 1-1.500 1.500C11 20.500 3.500 13 3.500 5.500A1.500 1.500 0 0 1 5 4z",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  again: "M20 12a8 8 0 1 1-2.500-5.800M20 3v4.500h-4.500",
  close: "M6 6l12 12M18 6L6 18",
};

export const Icon = ({ name, size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={paths[name]} />
  </svg>
);

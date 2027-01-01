/** Parts of each page that can be hidden or moved in the dashboard: [id, name]. The ids match the keys in the page files. */
export const pageSections = {
  home: {
    name: "Home",
    view: "/",
    parts: [
      ["hero", "Main heading with the calculator"],
      ["hundred", "100 new calls in 100 days"],
      ["promise", "Our promise and kinds of business"],
      ["results", "Client results with real numbers"],
      ["stories", "Client stories"],
      ["steps", "Your part is easy"],
      ["plans", "Plans"],
      ["faq", "Questions and answers"],
      ["book", "Book a call"],
    ],
  },
  services: {
    name: "Services page",
    view: "/services",
    parts: [
      ["hero", "Main heading with the platforms"],
      ["list", "All services"],
      ["calculator", "Value calculator"],
      ["next", "Not sure what you need"],
    ],
  },
  service: {
    name: "Every service page",
    view: "/services/google-local-ads",
    parts: [
      ["hero", "Main heading with the picture"],
      ["more1", "First drawing, different for every service"],
      ["steps", "What we do for you"],
      ["more2", "Second drawing, different for every service"],
      ["needs", "What we need, and when it works"],
      ["more3", "Third drawing, different for every service"],
      ["more4", "Fourth drawing, on some services"],
      ["fit", "Is it right for you"],
      ["faq", "Questions and answers"],
      ["plan", "The plan it comes in"],
    ],
  },
  industries: {
    name: "Industries page",
    view: "/industries",
    parts: [
      ["hero", "Main heading"],
      ["list", "All industries"],
      ["jobs", "Same three jobs"],
      ["other", "Don’t see yours"],
    ],
  },
  industry: {
    name: "Every industry page",
    view: "/plumbing",
    parts: [
      ["hero", "Main heading with the promise"],
      ["jobs", "Jobs they want more of"],
      ["work", "What we’d do for them"],
      ["calculator", "Value calculator"],
      ["results", "A client of the same kind, with real numbers"],
      ["story", "One client story"],
      ["google", "What Google checks first"],
      ["checks", "Free checks"],
      ["steps", "Your part is easy"],
      ["plans", "Plans"],
      ["faq", "Questions and answers"],
      ["next", "Want more calls"],
    ],
  },
  plans: {
    name: "Plans",
    view: "/plans",
    parts: [
      ["plans", "Plan cards"],
      ["compare", "Everything in each plan"],
      ["promise", "Our promise in full"],
      ["steps", "Your part is easy"],
      ["faq", "Questions and answers"],
    ],
  },
  results: {
    name: "Results",
    view: "/results",
    parts: [
      ["numbers", "Client results with real numbers"],
      ["stories", "Client stories"],
      ["count", "How we count a result"],
      ["quiz", "Does it count? You decide"],
      ["spend", "Ad spend managed"],
      ["report", "What you see every month"],
      ["next", "Want to be next"],
    ],
  },
  about: {
    name: "About",
    view: "/about",
    parts: [
      ["hero", "Main heading"],
      ["grow", "You grow, we grow"],
      ["words", "Hold us to it"],
      ["work", "What working with us looks like"],
      ["spend", "Ad spend managed"],
      ["steps", "Your part is easy"],
      ["fit", "Are we right for you"],
      ["visit", "Come say hello"],
    ],
  },
  contact: {
    name: "Contact",
    view: "/contact",
    parts: [
      ["book", "Booking calendar"],
      ["call", "What happens on the call"],
      ["faq", "Questions and answers"],
      ["write", "Message form"],
    ],
  },
  calculator: {
    name: "Value calculator",
    view: "/calculator",
    parts: [
      ["hero", "Calculator"],
      ["method", "How we work it out"],
      ["better", "Want a better number"],
      ["story", "One client story"],
      ["faq", "Questions and answers"],
      ["next", "Like what you see"],
    ],
  },
  tools: {
    name: "Free tools page",
    view: "/tools",
    parts: [
      ["hero", "Main heading with the calculator"],
      ["checks", "Three quick checks"],
      ["which", "Which one to start with"],
    ],
  },
};

/** The original order, with everything shown: { home: [["hero", true], …], … }. */
export const layouts = Object.fromEntries(
  Object.entries(pageSections).map(([page, { parts }]) => [page, parts.map(([id]) => [id, true])]),
);

/** Keeps every known part once. Parts added to the code later show up where they were put in the code. */
export function wholeLayout(page, rows) {
  const parts = layouts[page].map(([id]) => id);
  const list = rows.filter(
    ([id], index) => parts.includes(id) && rows.findIndex((row) => row[0] === id) === index,
  );
  parts.forEach((id, at) => {
    if (list.some((row) => row[0] === id)) return;
    const before = list.findIndex((row) => row[0] === parts[at - 1]);
    list.splice(at ? before + 1 : 0, 0, [id, true]);
  });
  return list;
}

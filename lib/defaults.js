import { copy } from "@/lib/copy";
import { design } from "@/lib/design";
import { bookingFaq, calculatorFaq, commonFaq, groupFaq, ownerFaq, qualifyFaq, toolFaq } from "@/lib/faqs";
import { forms } from "@/lib/forms";
import { industries, industryGroups } from "@/lib/industries";
import { navigation } from "@/lib/navigation";
import { layouts } from "@/lib/page-sections";
import { planFeatures } from "@/lib/plan-features";
import { seo } from "@/lib/seo/settings";
import { headingsOf } from "@/lib/text-headings";
import { includedIn, serviceGroups, services } from "@/lib/services";
import { groupCosts, leadCosts, settings } from "@/lib/settings";
import { site } from "@/lib/site";
import { stories } from "@/lib/stories";

const formNames = {
  plumbing: "Plumbing",
  roofing: "Roofing",
  electrical: "Electrical",
  landscaping: "Landscaping",
};

/** Every industry with the same fields, so each one can be edited in the dashboard. */
const fullIndustries = industries.map((item) => ({
  id: item.id,
  group: item.group,
  nav: item.nav,
  formName: formNames[item.id] ?? "",
  who: item.who,
  h1: item.h1,
  intro: item.intro,
  jobs: item.jobs,
  busy: item.busy,
  extra: item.extra ?? "",
  states: item.states ?? [],
  leadCost: (leadCosts[item.id] ?? groupCosts[item.group])?.[0] ?? null,
  leadCostSource: (leadCosts[item.id] ?? groupCosts[item.group])?.[1] ?? "",
  jobRate: item.group === "home" ? 23 : null,
  jobValue: item.id === "hvac" ? 2450 : null,
  lowPromise: ["roofing", "plumbing", "hvac"].includes(item.id),
}));

/** The website as written in the code. What the dashboard saves is laid over this. */
export const defaults = {
  site,
  settings,
  industries: fullIndustries,
  industryGroups,
  services,
  serviceGroups,
  includedIn,
  faqs: {
    common: commonFaq,
    owner: ownerFaq,
    calculator: calculatorFaq,
    booking: bookingFaq,
    qualify: qualifyFaq,
    tools: toolFaq,
    groups: groupFaq,
  },
  stories,
  planFeatures,
  navigation,
  notice: {
    on: false,
    text: "Preview of the website. Forms are saved in the dashboard, but visitors get no emails or texts, and the website score is a sample.",
  },
  seo,
  redirects: [],
  design,
  layouts,
  ownPages: [],
  wording: [],
  status: {
    closed: false,
    heading: "We’ll be right back.",
    text: "We’re making some changes to the website. Please call or email us in the meantime.",
    showContact: true,
  },
  // Each form is saved on its own, so undoing one never changes another.
  ...Object.fromEntries(Object.entries(forms).map(([id, form]) => [`form.${id}`, form])),
  ...Object.fromEntries(
    Object.entries(copy).map(([group, text]) => [
      `copy.${group}`,
      // Levels, sizes and sides of headings, chosen in the dashboard.
      headingsOf(group).length ? { ...text, headings: {} } : text,
    ]),
  ),
};

import { aiVideo } from "@/components/service/AiVideo";
import { callTracking } from "@/components/service/Tracking";
import { chatAds } from "@/components/service/ChatAds";
import { concierge } from "@/components/service/Concierge";
import { crm } from "@/components/service/Crm";
import { email } from "@/components/service/Email";
import { landing } from "@/components/service/Landing";
import { localAds } from "@/components/service/LocalAds";
import { maps } from "@/components/service/Maps";
import { metaAds } from "@/components/service/MetaAds";
import { profile } from "@/components/service/Profile";
import { receptionist } from "@/components/service/Receptionist";
import { reddit } from "@/components/service/Reddit";
import { report } from "@/components/service/Report";
import { reviews } from "@/components/service/Reviews";
import { searchAds } from "@/components/service/SearchAds";
import { seo } from "@/components/service/Seo";
import { social } from "@/components/service/Social";
import { textBack } from "@/components/service/TextBack";
import { website } from "@/components/service/Website";

/**
 * What is different on every service page, by its address. A service that was added in the dashboard has none of it.
 * `more`: the sections between the usual ones.
 * `tone` and `side`: the color behind the top, and where its picture goes: “right”, “left” or “full” (up to the edge).
 * `steps` is “row”, “list”, “cards” or “arrows”. `needs` is “split”, “ticket” or “strip”.
 * `says`: the headings above the steps, what we need, when it works, and who it is for.
 * `pairs`: the services that go well with it, and why.
 */
export const servicePages = {
  "google-local-ads": {
    more: localAds,
    tone: "ink",
    side: "right",
    steps: "row",
    needs: "split",
    says: {
      steps: "We do the paperwork and watch the calls",
      needs: "Have these ready",
      when: "When your ads go live",
      fit: "Are Local Services Ads right for you?",
    },
    pairs: [
      ["reviews", "Google looks at your reviews when it picks who to show."],
      ["text-back", "Gives a call you miss a second chance."],
      ["google-profile", "Your ad shows the reviews from this profile."],
    ],
  },
  "google-profile": {
    more: profile,
    tone: "ink",
    side: "full",
    steps: "cards",
    needs: "ticket",
    says: {
      steps: "How we look after your profile",
      needs: "What helps us start",
      when: "When you’ll see a change",
      fit: "Is the map right for your business?",
    },
    pairs: [
      ["reviews", "New reviews can help you show higher on the map."],
      ["maps", "The same details on Apple and Bing too."],
      ["seo", "Pages that back up what your profile says."],
    ],
  },
  "search-ads": {
    more: searchAds,
    tone: "accent",
    side: "right",
    steps: "list",
    needs: "split",
    says: {
      steps: "How we pick and run your ads",
      needs: "Tell us this first",
      when: "When your ads start",
      fit: "Are Search ads the right start?",
    },
    pairs: [
      ["landing-page", "Where the click goes. It says what the ad says."],
      ["call-tracking", "Shows which ad brought the call."],
      ["google-local-ads", "Pay for calls there, and for clicks here."],
    ],
  },
  seo: {
    more: seo,
    tone: "tint",
    side: "right",
    steps: "arrows",
    needs: "strip",
    says: {
      steps: "The work that gets you found",
      needs: "What we need to start",
      when: "How long it takes",
      fit: "Can you wait a few months?",
    },
    pairs: [
      ["website", "Good pages need a good site to live on."],
      ["search-ads", "Brings calls while your pages grow."],
      ["google-profile", "Shows you on the map. Your pages do the rest."],
    ],
  },
  maps: {
    more: maps,
    tone: "accent",
    side: "left",
    steps: "list",
    needs: "ticket",
    says: {
      steps: "How we put you on both maps",
      needs: "What we ask for",
      when: "When you’re on the map",
      fit: "Will these maps help you?",
    },
    pairs: [
      ["google-profile", "The one we match both maps to."],
      ["seo", "The same details everywhere help you there too."],
      ["website", "Where people tap next to see your work."],
    ],
  },
  "chatgpt-ads": {
    more: chatAds,
    tone: "purple",
    side: "right",
    steps: "cards",
    needs: "strip",
    says: {
      steps: "How we get your ad into ChatGPT",
      needs: "What we need to start",
      when: "When your ad can run",
      fit: "Are you ready to try it?",
    },
    pairs: [
      ["seo", "Helps with the answer itself. Your ad sits below it."],
      ["search-ads", "Start here first. It’s where people look when they need help now."],
      ["landing-page", "Where people land when they tap your ad."],
    ],
  },
  "meta-ads": {
    more: metaAds,
    tone: "purple",
    side: "left",
    steps: "arrows",
    needs: "split",
    says: {
      steps: "From an idea to an ad in their feed",
      needs: "Bring us these",
      when: "When people start to see you",
      fit: "Do you want to be remembered?",
    },
    pairs: [
      ["social", "They look at your page next. Show them a busy one."],
      ["landing-page", "Where the offer from your ad waits for them."],
      ["crm", "Nobody who asks about your offer gets lost."],
    ],
  },
  website: {
    more: website,
    tone: "purple",
    side: "right",
    steps: "cards",
    needs: "ticket",
    says: {
      steps: "How we build it",
      needs: "Send us these",
      when: "When it’s ready",
      fit: "Do you need a new website?",
    },
    pairs: [
      ["seo", "Helps Google and AI find your new pages."],
      ["reviews", "New stars to show at the top of your site."],
      ["text-back", "For the calls your site brings while you’re busy."],
    ],
  },
  "landing-page": {
    more: landing,
    tone: "ink",
    side: "right",
    steps: "row",
    needs: "strip",
    says: {
      steps: "One page, built to get calls",
      needs: "What the page needs",
      when: "How fast it goes",
      fit: "Do you need a landing page?",
    },
    pairs: [
      ["search-ads", "Brings the people who want this one job."],
      ["meta-ads", "Shows the same offer to people nearby."],
      ["call-tracking", "Counts the calls, so we know which page wins."],
    ],
  },
  social: {
    more: social,
    tone: "purple",
    side: "left",
    steps: "list",
    needs: "ticket",
    says: {
      steps: "From your phone to their feed",
      needs: "Your part is small",
      when: "When the posts start",
      fit: "Is posting worth it for you?",
    },
    pairs: [
      ["reviews", "Every good review can be a post."],
      ["meta-ads", "Puts your offers in front of new people."],
      ["ai-video", "Videos of you, without filming every week."],
    ],
  },
  "reddit-x": {
    more: reddit,
    tone: "accent",
    side: "right",
    steps: "arrows",
    needs: "split",
    says: {
      steps: "How we join the conversation",
      needs: "What we ask you",
      when: "How long it takes",
      fit: "Is this your style?",
    },
    pairs: [
      ["seo", "Good answers help people find you on Google too."],
      ["social", "Shows the work behind the answers."],
      ["google-profile", "Where people check you after they read your answer."],
    ],
  },
  "ai-video": {
    more: aiVideo,
    tone: "purple",
    side: "full",
    steps: "row",
    needs: "ticket",
    says: {
      steps: "You record once. We do the rest.",
      needs: "We need this once",
      when: "When the videos start",
      fit: "Would you like to be on video?",
    },
    pairs: [
      ["social", "The posts between your videos."],
      ["meta-ads", "Ads made from your own work."],
      ["website", "Where people go after they watch."],
    ],
  },
  "text-back": {
    more: textBack,
    tone: "night",
    side: "right",
    steps: "list",
    needs: "strip",
    says: {
      steps: "How we set it up",
      needs: "What we need to switch it on",
      when: "When it’s on",
      fit: "Do you miss calls?",
    },
    pairs: [
      ["ai-receptionist", "Picks up, so there are fewer missed calls to text back."],
      ["google-local-ads", "You can pay for a call you miss. This gives it a second chance."],
      ["call-tracking", "Shows which ad the missed call came from."],
    ],
  },
  "ai-receptionist": {
    more: receptionist,
    tone: "accent",
    side: "right",
    steps: "cards",
    needs: "split",
    says: {
      steps: "How we teach it your business",
      needs: "What it needs to know",
      when: "When it starts to answer",
      fit: "Do you need it on your phone?",
    },
    pairs: [
      ["text-back", "For callers who hang up before anyone answers."],
      ["crm", "Every caller goes on your list."],
      ["google-local-ads", "Ads that ring at all hours need someone to pick up."],
    ],
  },
  crm: {
    more: crm,
    tone: "night",
    side: "left",
    steps: "arrows",
    needs: "ticket",
    says: {
      steps: "How we set up your list",
      needs: "Tell us this",
      when: "When you can use it",
      fit: "Do you need one list?",
    },
    pairs: [
      ["ai-receptionist", "Puts every caller on the list."],
      ["email", "Writes to the people on your list."],
      ["reviews", "Asks for a review after each finished job."],
    ],
  },
  reviews: {
    more: reviews,
    tone: "accent",
    side: "left",
    steps: "list",
    needs: "strip",
    says: {
      steps: "What happens after every job",
      needs: "All we need",
      when: "When the first one goes out",
      fit: "Is it right for your business?",
    },
    pairs: [
      ["google-profile", "Where your new reviews show."],
      ["google-local-ads", "Google looks at your reviews for these ads too."],
      ["social", "Turns your best reviews into posts."],
    ],
  },
  email: {
    more: email,
    tone: "night",
    side: "right",
    steps: "cards",
    needs: "split",
    says: {
      steps: "How we bring customers back",
      needs: "What we work from",
      when: "When the first email goes out",
      fit: "Do you have customers to write to?",
    },
    pairs: [
      ["crm", "Keeps the list these emails go to."],
      ["reviews", "Asks for a review after the job."],
      ["meta-ads", "Reminds the same people while they scroll."],
    ],
  },
  "ai-concierge": {
    more: concierge,
    tone: "accent",
    side: "right",
    steps: "row",
    needs: "ticket",
    says: {
      steps: "How we build it around your office",
      needs: "Show us how you work",
      when: "When it’s ready for you",
      fit: "Is the paperwork piling up?",
    },
    pairs: [
      ["ai-receptionist", "Answers the phone. This does the paperwork after."],
      ["crm", "One list with all your customers."],
      ["text-back", "A quick text when you can’t pick up."],
    ],
  },
  "call-tracking": {
    more: callTracking,
    tone: "ink",
    side: "right",
    steps: "arrows",
    needs: "strip",
    says: {
      steps: "How we know where a call came from",
      needs: "What you have to do",
      when: "When it starts to count",
      fit: "Do you need it?",
    },
    pairs: [
      ["report", "Puts these numbers on one page."],
      ["search-ads", "Shows which ads are worth your money."],
      ["landing-page", "Counts the calls for each version of your page."],
    ],
  },
  report: {
    more: report,
    tone: "accent",
    side: "left",
    steps: "list",
    needs: "ticket",
    says: {
      steps: "What we do before it reaches you",
      needs: "Your part",
      when: "When it comes",
      fit: "Is it worth five minutes?",
    },
    pairs: [
      ["call-tracking", "Where the numbers come from."],
      ["google-local-ads", "Your report shows what each of these calls cost."],
      ["search-ads", "The report says what we change here next."],
    ],
  },
};

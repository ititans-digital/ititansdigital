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
 * The extra sections of every service page, by its address, and how the parts that all pages share look on it.
 * `steps` is “row”, “list”, “cards” or “arrows”. `needs` is “split”, “ticket” or “strip”.
 */
export const servicePages = {
  "google-local-ads": { more: localAds, steps: "row", needs: "split" },
  "google-profile": { more: profile, steps: "cards", needs: "ticket" },
  "search-ads": { more: searchAds, steps: "list", needs: "split" },
  seo: { more: seo, steps: "arrows", needs: "strip" },
  maps: { more: maps, steps: "list", needs: "ticket" },
  "chatgpt-ads": { more: chatAds, steps: "cards", needs: "strip" },
  "meta-ads": { more: metaAds, steps: "arrows", needs: "split" },
  website: { more: website, steps: "cards", needs: "ticket" },
  "landing-page": { more: landing, steps: "row", needs: "strip" },
  social: { more: social, steps: "list", needs: "ticket" },
  "reddit-x": { more: reddit, steps: "arrows", needs: "split" },
  "ai-video": { more: aiVideo, steps: "row", needs: "ticket" },
  "text-back": { more: textBack, steps: "list", needs: "strip" },
  "ai-receptionist": { more: receptionist, steps: "cards", needs: "split" },
  crm: { more: crm, steps: "arrows", needs: "ticket" },
  reviews: { more: reviews, steps: "list", needs: "strip" },
  email: { more: email, steps: "cards", needs: "split" },
  "ai-concierge": { more: concierge, steps: "row", needs: "ticket" },
  "call-tracking": { more: callTracking, steps: "arrows", needs: "strip" },
  report: { more: report, steps: "list", needs: "ticket" },
};

import { AiVideoScene, LandingScene, RedditScene, SocialScene, WebsiteScene } from "@/components/service/scenes/chosen";
import {
  ChatAdsScene,
  LocalAdsScene,
  MapsScene,
  MetaAdsScene,
  ProfileScene,
  SearchAdsScene,
  SeoScene,
} from "@/components/service/scenes/found";
import {
  ConciergeScene,
  CrmScene,
  EmailScene,
  ReceptionistScene,
  ReviewsScene,
  TextBackScene,
} from "@/components/service/scenes/booked";
import { ReportScene, TrackingScene } from "@/components/service/scenes/tracking";

const scenes = {
  "google-local-ads": LocalAdsScene,
  "google-profile": ProfileScene,
  "search-ads": SearchAdsScene,
  seo: SeoScene,
  maps: MapsScene,
  "chatgpt-ads": ChatAdsScene,
  "meta-ads": MetaAdsScene,
  website: WebsiteScene,
  "landing-page": LandingScene,
  social: SocialScene,
  "reddit-x": RedditScene,
  "ai-video": AiVideoScene,
  "text-back": TextBackScene,
  "ai-receptionist": ReceptionistScene,
  crm: CrmScene,
  reviews: ReviewsScene,
  email: EmailScene,
  "ai-concierge": ConciergeScene,
  "call-tracking": TrackingScene,
  report: ReportScene,
};

/** The picture of a service, or null for a service that was added in the dashboard: that one shows a phone. */
export const sceneOf = (id) => (Object.hasOwn(scenes, id) ? scenes[id] : null);

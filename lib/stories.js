const placeholder = {
  approved: false,
  name: "Owner name",
  company: "Company name",
  city: "City, State",
  before: "What was going wrong goes here, in the owner’s words",
  result: "Result goes here, with a number and time period",
  services: [],
  youtube: "",
  video: "",
  poster: "",
};

/**
 * PLACEHOLDERS: replace each one with a real client who agreed in writing.
 * Add `youtube` (a video id) or `video` (a file address), and `poster` for the picture.
 * Set `approved: true` to show the owner's name on the video.
 */
export const stories = [
  { id: "story-1", trade: "plumbing", services: ["Google Local Services Ads", "AI receptionist"] },
  { id: "story-2", trade: "hvac", services: ["Google Local Services Ads", "SEO and AI search", "Website"] },
  {
    id: "story-3",
    trade: "roofing",
    services: ["Google Local Services Ads", "Facebook and Instagram posts"],
  },
  { id: "story-4", trade: "electrical" },
  { id: "story-5", trade: "landscaping" },
  { id: "story-6", trade: "cleaning" },
  { id: "story-7", trade: "plumbing" },
  { id: "story-8", trade: "hvac" },
  { id: "story-9", trade: "roofing" },
].map((story) => ({ ...placeholder, ...story }));

/** The story for a kind of business, a real one before a placeholder, or else the first one. */
export const storyFor = (stories, trade) =>
  stories.find((story) => story.trade === trade && story.approved) ??
  stories.find((story) => story.trade === trade) ??
  stories[0];

const adSpend = [
  "Do I pay you or Google for the ads?",
  "Both. The ad money goes straight to Google, Facebook or ChatGPT. Our monthly fee pays us to run everything.",
];
const clock = [
  "When do the 100 days start?",
  "When your ads go live, after Google approves your business. They don’t start when you sign.",
];
const lockedIn = [
  "Am I locked in?",
  "You stay for at least 3 months. After that, you can cancel by telling us in writing 1 month ahead. We can’t refund the first month once we start work. There is no setup fee.",
];

/** Asked on every industry page, after the questions for that kind of business. */
export const commonFaq = [adSpend, clock, lockedIn];

/** Home and plans pages. */
export const ownerFaq = [
  [
    "What is a new call?",
    "A new customer in your area who calls you, messages you or fills in your form. Spam, wrong numbers and the same person twice don’t count.",
  ],
  [
    "Do you promise new calls to my kind of business?",
    "Yes. We promise new calls to all {count} kinds of business we work with. If yours isn’t on the list, talk to us and we’ll set your number with you.",
  ],
  [
    "How many new calls will you promise me?",
    "It depends on what you do and what you spend on ads. A call for a lawyer costs more than a call for a hair salon, so the numbers are different. Pick your business on the plans page to see yours before you pay.",
  ],
  [
    "Do you promise me jobs?",
    "No. We promise new calls. Winning the job is up to you. It depends on your price, your timing and how fast you answer.",
  ],
  adSpend,
  [
    "What if nobody calls me?",
    "With Google Local Services Ads, you pay when someone calls or messages you. No calls, no charge from Google. And if we miss our promise, you don’t pay our fee until the calls come in.",
  ],
  clock,
  lockedIn,
  [
    "What do I need before we start?",
    "Insurance, a license if your state asks for one, a Google Business Profile, and someone to answer the phone. If something is missing, we’ll show you how to get it.",
  ],
  [
    "Why do you ask about my budget?",
    "If your budget is too small to work, we’d rather tell you now than take your money.",
  ],
];

/** Under each free tool, by its address. */
export const toolFaq = {
  "lsa-check": [
    [
      "What are Google Local Services Ads?",
      "They’re the ads at the very top of Google with a business name, reviews and a call button. You pay when someone calls or messages you, not when they click.",
    ],
    [
      "What does Google check?",
      "It depends on what you do and where. Most often it’s your license, your insurance, your business details and sometimes the people who run it.",
    ],
    [
      "Does this check get me approved?",
      "No. Google decides. This shows what you likely have ready and what’s missing, so there are fewer surprises.",
    ],
  ],
  "missed-calls": [
    [
      "How do you work it out?",
      "We take the calls you miss, how many of those people would have hired you, and what one job is worth. All four numbers are yours, and you can change them.",
    ],
    [
      "Why do businesses miss calls?",
      "Most often you’re on a job, it’s after hours, or two people call at once.",
    ],
    [
      "How can I stop missing them?",
      "A text that goes out right away helps. So does an AI receptionist that answers when you can’t.",
    ],
  ],
  scorecard: [
    [
      "What does the score look at?",
      "How your website works for a customer on a phone: whether it opens fast, says what you do, and makes it easy to call you.",
    ],
    ["Will it change my website?", "No. We only look at the page anyone can see."],
    [
      "Is a low score bad?",
      "It means people may leave before they call. The report shows what to fix first.",
    ],
  ],
};

export const calculatorFaq = [
  [
    "Is this a promise?",
    "No. It’s an estimate from averages and your own answers. Our written promise is on the plans page.",
  ],
  [
    "How do you know what a call costs?",
    "Published averages for Google Local Services Ads. Costs change by city and season, so your real number may be higher or lower. We replace averages with our own numbers as we collect them.",
  ],
  [
    "Is this money all mine to keep?",
    "No. It’s what customers pay you. Take off your own costs, such as staff, parts and fuel.",
  ],
];
export const bookingFaq = [
  ["Is the call free?", "Yes. You don’t need a card, and you don’t have to buy anything."],
  [
    "Who will I talk to?",
    "A person from our team who works on plans like yours. It’s a video call, so we can show you your numbers. The AI receptionist answers our main phone line, but your booked call is with a person.",
  ],
  [
    "Can we meet in person?",
    "For larger projects around Dallas-Fort Worth, yes. Everyone else meets us on a video call.",
  ],
  [
    "What if the time doesn’t work anymore?",
    "Use the link in your confirmation email to move or cancel the call. It takes one tap.",
  ],
];
export const qualifyFaq = [
  [
    "How long does it take?",
    "About two minutes. Up to five questions, and you can go back and change any answer.",
  ],
  [
    "What do I get at the end?",
    "One plan that fits, with its price. You can buy it, or pick a time to talk first.",
  ],
  [
    "What if no plan fits?",
    "We tell you why, and give you free steps that will get you closer. We don’t push you into a plan that won’t work.",
  ],
];

/** Questions by industry group. */
export const groupFaq = {
  home: [
    [
      "Can I choose which jobs I get calls for?",
      "Yes. You pick the job types and the area. We turn off work you don’t want, such as small repairs or towns that are too far away.",
    ],
    [
      "What if I get busy and can’t take more work?",
      "Tell us and we’ll turn your ads down or pause them. Pausing also pauses your 100 days, so you don’t lose them.",
    ],
    [
      "I work alone. Who answers while I’m on a job?",
      "With Core, people you miss get a text right away. The AI receptionist, which answers every call, comes with Growth.",
    ],
    [
      "Do my slow months count?",
      "Yes, and we plan for them. We push different jobs in different seasons, such as heating checks before winter.",
    ],
  ],
  legal: [
    [
      "Are you allowed to advertise my firm?",
      "Yes. We charge a flat monthly fee for marketing. We don’t recommend you, take a share of fees or promise a result in a case. Your state bar has its own rules, so you approve every ad.",
    ],
    [
      "Will I get cases outside my practice area?",
      "We choose the case types you want and block the ones you don’t. Some wrong calls still come in. They don’t count toward our promise.",
    ],
    [
      "Why do some calls cost so much?",
      "Many firms want the same clients, above all in injury law. We show you the likely cost before you spend, and tell you if the budget won’t work.",
    ],
    [
      "Who sees what a caller tells us?",
      "Only the people who need to. Ask callers to save private details for a lawyer, and we set up your forms and AI receptionist to do the same.",
    ],
  ],
  health: [
    [
      "How do you protect patient information?",
      "We agree in writing how it’s handled before we start, and we keep health details out of ads, forms and reports. Please have your own compliance advisor check the setup.",
    ],
    [
      "Can we use patient reviews?",
      "Patients can leave reviews on Google. Using a review in your own ads needs the patient’s written permission. When you reply to one, never confirm that they’re a patient.",
    ],
    [
      "Our front desk is full. Can we handle more calls?",
      "We look at missed calls first. Often the patients are already calling, and nobody can pick up.",
    ],
    [
      "When can our Google ads start?",
      "After Google checks the practice and each provider. More providers means more paperwork, so start early.",
    ],
  ],
  money: [
    [
      "Do you follow the rules for my license?",
      "You approve every ad before it runs. If your broker or firm must approve ads too, send them our drafts first.",
    ],
    [
      "These clients take months to decide. Is that a problem?",
      "No, but follow-up matters more. We help you stay in touch, so you’re the one they call when they’re ready.",
    ],
    [
      "Can I choose the ZIP codes?",
      "Yes, for ads that allow it. Housing and credit ads have fair-housing limits on how we can target people, and we follow them.",
    ],
    [
      "Do you buy or sell lists of names?",
      "No. Every new call comes from a person who chose to contact you.",
    ],
  ],
  auto: [
    [
      "Can you send me bigger repairs instead of oil changes?",
      "We aim your ads and pages at the work you want. Small jobs still come in, and many turn into regular customers.",
    ],
    [
      "Can I get the Google Verified badge?",
      "Not for auto businesses right now. You can still run the ads, and we’ll tell you if that changes.",
    ],
    [
      "Do drivers really read reviews?",
      "Yes. Many compare two or three shops on the map before they call. That’s why we work on reviews from week one.",
    ],
    [
      "We’re a mobile service. Does this work?",
      "Yes. You set the area you drive to, and we hide your home address if you don’t want it shown.",
    ],
  ],
  beauty: [
    [
      "My prices are low. Can ads still pay off?",
      "Only if clients come back. We look at what a regular is worth over a year, not one visit. If it doesn’t add up, we’ll say so.",
    ],
    ["Can people book online?", "Yes. We link your ads and profile to the booking page you already use."],
    [
      "Who takes the photos?",
      "You do, on your phone, with the client’s permission. We pick the best ones and write the posts.",
    ],
    [
      "How do I fill quiet days?",
      "We point ads and posts at the days with open chairs, instead of pushing days that are already full.",
    ],
  ],
  wellness: [
    [
      "Can we make health claims?",
      "Only ones you can prove. We don’t promise cures, weight loss or fixed results, because that breaks ad rules and can mislead people.",
    ],
    [
      "How do I get members, not one-time visitors?",
      "We promote a first visit, then help you follow up, so people come back.",
    ],
    [
      "Is January the only good month?",
      "It’s a strong one. We plan for the rest of the year too, such as back-to-school and early summer.",
    ],
    [
      "I train clients at their homes. Does this work?",
      "Yes. You choose the area, and we don’t show your home address.",
    ],
  ],
  learning: [
    [
      "When should we start before a new term?",
      "Six to eight weeks ahead is a good aim. Google’s checks can take a few weeks before ads can run.",
    ],
    [
      "Can we show photos of students?",
      "Only with written permission, and from a parent for anyone under 18. Hands, projects and empty classrooms work well too.",
    ],
    [
      "Parents ask the same questions every time. Can you help?",
      "Yes. We answer them on your page, and the AI receptionist can answer them on the phone.",
    ],
    [
      "Do you help fill one class or all of them?",
      "Either. Tell us which classes have open seats, and we’ll put the budget there.",
    ],
  ],
  care: [
    [
      "Families are careful about who they trust. How do you help?",
      "We show your team, your licenses and your real reviews early, so people feel sure before they call.",
    ],
    [
      "Will the ads feel pushy?",
      "No. We keep the words calm and plain, above all for funeral homes and child care. You approve everything.",
    ],
    [
      "Can you help with emergencies, such as a sick pet?",
      "Yes. We make your hours and phone number easy to find, and every call can be answered day and night on Growth.",
    ],
    [
      "We’re a nonprofit. Is this right for us?",
      "Maybe not. Look at Google Ad Grants first. It gives many nonprofits free search ads. We’re happy to point you to it.",
    ],
  ],
  other: [
    [
      "Does this work for a small shop?",
      "It can. It depends on what one customer is worth and how many more you can serve. Try the calculator above.",
    ],
    [
      "Can you help with more than one location?",
      "Yes. Each one gets its own Google profile, and we track calls for each.",
    ],
    [
      "What matters most for us?",
      "Being close, having good reviews and answering fast. We work on all three.",
    ],
    [
      "Can I start small?",
      "Basic is our smallest plan. If your budget is under $1,000 a month in ads, start with our free checklist.",
    ],
  ],
  food: [
    [
      "Is this worth it for a restaurant?",
      "Often not at first. Orders are small, so start with your free Google profile, photos and reviews. If those are strong and tables are still empty, ads may help.",
    ],
    [
      "Do I need a website?",
      "At least one fast page with your menu, hours, address and an order or booking button.",
    ],
    [
      "Can you help with delivery apps?",
      "We help people find you and order from you directly. We don’t manage your delivery app accounts.",
    ],
    [
      "What works best for catering?",
      "Search ads and a clear page, because one catering order can be worth many dinners.",
    ],
  ],
};

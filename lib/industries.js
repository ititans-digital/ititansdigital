export const industryGroups = [
  {
    id: "home",
    name: "Home services",
    line: "Plumbers, roofers, cleaners, movers and everyone who works on homes.",
    one: "job",
    many: "jobs",
    people: "customers",
    want: "The jobs you want more of",
    intro:
      "When something breaks or needs doing, homeowners call the first company they find and trust. We help that be you.",
    busy: "The company that answers first usually wins. We track how many of your calls get picked up, not just how many come in.",
    checks: [
      "Background checks on the business and its owner",
      "Business registration",
      "General liability insurance for most trades",
      "State or local license, where your trade needs one",
    ],
    notes: [],
  },
  {
    id: "legal",
    name: "Lawyers",
    line: "Injury, family, criminal, immigration, estate and more.",
    one: "case",
    many: "cases",
    people: "clients",
    want: "The cases you want more of",
    intro: "People look for a lawyer on a hard day. We help them find your firm when they search nearby.",
    busy: "Many people call more than one firm. Fast, kind answers win. We track every call and show you which ones went unanswered.",
    checks: [
      "Identity check for the business owner",
      "State bar license check for each lawyer",
      "Background and business registration checks",
      "Professional liability insurance, where your state requires it",
    ],
    notes: [
      "You pay us a flat monthly fee. We never take a share of your legal fees, and we don’t recommend you to anyone.",
      "Your state bar has its own advertising rules. You approve every ad before it runs.",
    ],
  },
  {
    id: "health",
    name: "Health care",
    line: "Dentists, doctors, therapists and eye care.",
    one: "patient",
    many: "new patients",
    people: "patients",
    want: "The visits you want more of",
    intro: "Help people nearby find your practice when they need care, and make it easy for them to book.",
    busy: "A full front desk misses calls. We show you when that happens, so new patients don’t go elsewhere.",
    checks: [
      "Background checks on the practice and each provider",
      "Practice and provider licenses",
      "Malpractice or professional liability insurance",
      "National Provider Identifier (NPI)",
    ],
    notes: [
      "Please don’t send us patient details through this website. Before we start, we agree in writing how patient information is handled.",
      "Google doesn’t show health care ads until every check is passed, so allow extra time.",
    ],
  },
  {
    id: "money",
    name: "Real estate and finance",
    line: "Agents, financial planners, tax and insurance.",
    one: "client",
    many: "clients",
    people: "clients",
    want: "The clients you want more of",
    intro:
      "People choose someone they trust with a big decision. We help local clients find you and see why others chose you.",
    busy: "These clients take time to decide. We help you follow up, so a good lead doesn’t go quiet.",
    checks: [
      "Identity check for the business owner",
      "License check for each agent or planner",
      "Background and business registration checks",
      "Professional liability insurance, where required",
    ],
    notes: ["You approve every ad before it runs, so it fits the rules of your license."],
  },
  {
    id: "auto",
    name: "Auto care",
    line: "Repair, tires, body work, towing and detailing.",
    one: "job",
    many: "jobs",
    people: "drivers",
    want: "The jobs you want more of",
    intro:
      "Drivers search on their phone, often from the side of the road. We help them find your shop first.",
    busy: "Most drivers call the closest shop with good reviews. We work on both: being found, and being chosen.",
    checks: [
      "Background checks on the business and its owner",
      "Business registration",
      "General liability insurance, plus garage keepers’ cover for repair and body shops",
      "State licenses, where required",
    ],
    notes: [
      "Google doesn’t offer its Verified badge to auto businesses right now. You can still run the ads.",
    ],
  },
  {
    id: "beauty",
    name: "Beauty",
    line: "Salons, barbers, nails, lashes and tattoos.",
    one: "booking",
    many: "bookings",
    people: "clients",
    want: "The bookings you want more of",
    intro: "Fill the empty chairs on your calendar with people who live nearby.",
    busy: "Regulars pay the bills. We look for clients who will come back, not one-time bargain hunters.",
    checks: [
      "Background checks on the business and its owner",
      "Business registration",
      "State licenses for the business and owner",
      "General and professional liability insurance",
    ],
    notes: [
      "Google doesn’t offer its Verified badge to beauty businesses right now. You can still run the ads.",
    ],
  },
  {
    id: "wellness",
    name: "Wellness and fitness",
    line: "Trainers, massage, yoga and acupuncture.",
    one: "client",
    many: "clients",
    people: "clients",
    want: "The clients you want more of",
    intro: "Help people nearby who are ready to start find you before they find a big chain.",
    busy: "Most people are nervous about a first visit. Clear reviews and quick replies help them take the step.",
    checks: [
      "Background checks on the business and its owner",
      "Business registration",
      "State licenses, where required",
      "Liability insurance for massage and acupuncture",
    ],
    notes: [],
  },
  {
    id: "learning",
    name: "Classes and tutoring",
    line: "Tutors, driving schools, dance and preschools.",
    one: "student",
    many: "students",
    people: "students and parents",
    want: "The students you want more of",
    intro: "Parents and students search close to home. We help them find you and book a first lesson.",
    busy: "Sign-ups come in waves through the year. We plan ahead of each one, so your classes fill on time.",
    checks: [
      "Background checks for most categories",
      "Business registration",
      "State licenses, where required",
      "Insurance for driving, beauty and massage schools and preschools",
    ],
    notes: [],
  },
  {
    id: "care",
    name: "Pets and family care",
    line: "Vets, groomers, child care and funeral homes.",
    one: "client",
    many: "clients",
    people: "families",
    want: "What families call you for",
    intro: "Families want someone they can trust close to home. We help them find you.",
    busy: "Trust comes first here. We put your reviews, your team and your answers in front of people early.",
    checks: [
      "Business registration",
      "State licenses, where required",
      "Background checks for most categories",
      "Liability insurance for grooming, vets, child care and funeral homes",
    ],
    notes: [],
  },
  {
    id: "food",
    name: "Food and drink",
    line: "Restaurants, coffee shops, bakeries and meal delivery.",
    one: "order",
    many: "orders",
    people: "guests",
    want: "What guests come for",
    intro: "Help hungry people nearby find you and choose you.",
    busy: "Orders are small, so ads only pay off when guests come back. We’ll tell you if the numbers don’t work.",
    checks: ["A verified Google Business Profile"],
    notes: [
      "Google is still testing these ads for restaurants, and the Verified badge isn’t available. Start with your Google profile and reviews first.",
    ],
  },
  {
    id: "other",
    name: "Other local services",
    line: "Storage, phone repair and more.",
    one: "customer",
    many: "customers",
    people: "customers",
    want: "What customers call you for",
    intro: "Help people nearby find you when they need you.",
    busy: "People choose the closest place with good reviews and a quick answer. We work on all three.",
    checks: [
      "Background checks",
      "Business registration",
      "Business license, where required",
      "Liability insurance",
    ],
    notes: [],
  },
];

const limitedStates = ["California", "Florida"];

/** One line per page: id | name | who | headline | jobs */
const industryLists = {
  home: `
appliance-repair|Appliance repair|appliance repair companies|Be the first call when the fridge quits.|Refrigerator repair;Washers and dryers;Ovens and dishwashers;Same-day visits
architects|Architects|architects|Meet homeowners before they pick a builder.|Home additions;New home design;Permit drawings;Small commercial projects
bathroom-remodeling|Bathroom remodeling|bathroom remodelers|Fill your calendar with bathroom projects.|Full remodels;Walk-in showers;Tub replacements;Accessible bathrooms
carpenters|Carpenters|carpenters|More custom work, less chasing quotes.|Built-ins and shelving;Decks and porches;Doors and trim;Repairs
carpet-cleaning|Carpet cleaning|carpet cleaners|More rooms booked every week.|Whole-home carpet cleaning;Upholstery;Pet stains and odor;Move-out cleaning
countertops|Countertops|countertop companies|Talk to homeowners picking a countertop now.|Quartz and granite;Kitchen countertops;Bathroom vanities;Repairs and resealing
drain-experts|Drain experts|drain companies|Win the clogged drain call.|Clogged drains;Sewer line cleaning;Hydro jetting;Camera inspections
fencing|Fencing|fence companies|More fence quotes from homes near you.|Wood and vinyl fences;Gates;Repairs after storms;Pool fencing
flooring|Flooring|flooring companies|Get found before they go to the big store.|Hardwood floors;Tile and vinyl plank;Refinishing;Whole-home installs
foundations|Foundations|foundation companies|Reach homeowners who just found a crack.|Foundation repair;Crawl space work;Drainage;Inspections
garage-doors|Garage doors|garage door companies|Be the first call when the door won’t open.|Broken springs;Opener repair;New doors;Same-day service
general-contractors|General contractors|general contractors|More serious projects, fewer tire kickers.|Home additions;Whole-home remodels;New builds;Commercial build-outs
handyman|Handyman|handyman businesses|Keep your week full of good small jobs.|Repairs and odd jobs;Drywall patching;Furniture and TV mounting;Honey-do lists
home-inspectors|Home inspectors|home inspectors|Get booked before the closing date.|Buyer inspections;Pre-listing inspections;Radon and mold tests;New build checks
home-insulation|Home insulation|insulation companies|Reach homeowners tired of high bills.|Attic insulation;Spray foam;Crawl spaces;Air sealing
home-security|Home security|security companies|Meet homeowners who want to feel safer.|Alarm systems;Cameras;Smart locks;Monitoring plans
home-theater|Home theater|home theater installers|More installs for people who care about sound.|Media rooms;Surround sound;TV mounting;Whole-home audio
interior-designers|Interior designers|interior designers|Find clients who love your style.|Full-room design;Whole-home projects;Kitchen and bath design;Color and furniture advice
junk-removal|Junk removal|junk removal companies|Fill the truck every day.|Furniture and appliances;Garage and estate cleanouts;Construction debris;Same-day pickups
kitchen-remodeling|Kitchen remodeling|kitchen remodelers|Meet homeowners planning a new kitchen.|Full kitchen remodels;Cabinets;Countertops and islands;Layout changes
lawn-care|Lawn care|lawn care companies|Build a route full of weekly lawns.|Weekly mowing;Fertilizing and weed control;Aeration;Leaf cleanup
locksmiths|Locksmiths|locksmiths|Be the locksmith people find when they’re locked out.|Home and car lockouts;Rekeying;New locks;Business locks
moving|Moving|moving companies|Book more moves, in busy months and slow ones.|Local moves;Long-distance moves;Packing;Apartment moves
painters|Painters|painters|More painting quotes, closer to home.|Interior painting;Exterior painting;Cabinets;Whole-home projects
pest-control|Pest control|pest control companies|Turn one bug problem into a yearly plan.|Ants, roaches and spiders;Termites;Rodents;Quarterly plans
pool-cleaning|Pool cleaning|pool cleaners|Add more pools to your route.|Weekly service;Green pool cleanup;Equipment repair;Opening and closing
pool-contractors|Pool contractors|pool builders|Talk to families planning a pool.|New pools;Resurfacing;Spas;Equipment upgrades
sewage-systems|Sewage systems|septic and sewer companies|Be there when the septic backs up.|Septic pumping;Sewer line repair;New systems;Inspections
siding|Siding|siding companies|More siding projects from homes near you.|Vinyl and fiber cement siding;Storm repairs;Full replacements;Trim and soffits
snow-removal|Snow removal|snow removal companies|Sign customers before the first storm.|Driveway plowing;Walkways and steps;Season contracts;Business lots
window-cleaning|Window cleaning|window cleaners|Fill your route with regular windows.|Homes;Storefronts;Screens and tracks;Gutter add-ons
window-repair|Window repair|window companies|Get the call when the glass breaks.|Broken glass;Foggy windows;Full replacements;Doors and screens`,
  legal: `
personal-injury-lawyers|Personal injury lawyers|personal injury firms|Help injured people find your firm.|Car and truck crashes;Slip and fall;Wrongful death;Work injuries
family-lawyers|Family lawyers|family law firms|Be there when a family needs advice.|Divorce;Child custody;Support changes;Prenups
criminal-lawyers|Criminal lawyers|criminal defense firms|Be the firm they call from the station.|Felony defense;Misdemeanors;Record clearing;Bail hearings
dui-lawyers|DUI lawyers|DUI defense firms|Answer when someone needs help tonight.|First-time DUI;License hearings;Repeat charges;Commercial drivers
immigration-lawyers|Immigration lawyers|immigration firms|Help families find the right guide.|Family visas;Green cards;Citizenship;Work visas
estate-lawyers|Estate lawyers|estate planning firms|Reach families planning ahead.|Wills;Living trusts;Probate;Powers of attorney
bankruptcy-lawyers|Bankruptcy lawyers|bankruptcy firms|Help people who need a fresh start find you.|Chapter 7;Chapter 13;Foreclosure help;Creditor calls
business-lawyers|Business lawyers|business law firms|Meet owners who need a lawyer they can keep.|Company formation;Contracts;Partner disputes;Buying or selling a business
contract-lawyers|Contract lawyers|contract law firms|More contract work from local businesses.|Contract review;Drafting;Breach of contract;Leases
disability-lawyers|Disability lawyers|disability firms|Help people get the benefits they applied for.|Social Security disability;SSI claims;Appeals;Denied claims
employment-lawyers|Labor lawyers|labor and employment firms|Be found when work goes wrong.|Unpaid wages;Wrongful firing;Discrimination;Severance review
ip-lawyers|IP lawyers|intellectual property firms|Meet founders before they file.|Trademarks;Patents;Copyright;Licensing
litigation-lawyers|Litigation lawyers|litigation firms|Bring in disputes worth taking.|Business disputes;Civil lawsuits;Property disputes;Appeals
malpractice-lawyers|Malpractice lawyers|malpractice firms|Help patients with serious claims find you.|Medical errors;Birth injuries;Wrong diagnosis;Nursing home harm
real-estate-lawyers|Real estate lawyers|real estate law firms|Be part of more closings.|Closings;Title problems;Landlord disputes;Commercial deals
tax-lawyers|Tax lawyers|tax law firms|Reach people with a letter from the IRS.|IRS debt;Audits;Tax appeals;Business tax disputes
traffic-lawyers|Traffic lawyers|traffic law firms|Be the easy call after a ticket.|Speeding tickets;Suspended licenses;Commercial drivers;Reckless driving`,
  health: `
dentists|Dentists|dental practices|Fill your chairs with new patients nearby.|New patient exams;Implants;Emergency visits;Whitening and veneers
orthodontists|Orthodontists|orthodontic practices|More first visits for braces and aligners.|Braces;Clear aligners;Teen treatment;Adult treatment
chiropractors|Chiropractors|chiropractic practices|Help people in pain find you today.|Back and neck pain;Sports injuries;After a car crash;First visits
physical-therapists|Physical therapists|physical therapy clinics|Keep every therapist’s schedule full.|Recovery after surgery;Sports injuries;Back pain;Balance and mobility
primary-care|Primary care doctors|primary care practices|Welcome more patients who want a regular doctor.|New patient visits;Annual checkups;Ongoing conditions;Same-week visits
dermatologists|Dermatologists|dermatology practices|Bring in the visits your practice needs.|Skin checks;Acne;Eczema and rashes;Cosmetic visits
optometrists|Optometrists|eye care practices|More eye exams on the calendar.|Eye exams;Glasses;Contact lens fittings;Children’s exams
ophthalmologists|Ophthalmologists|ophthalmology practices|Help patients find a specialist sooner.|Cataracts;LASIK consultations;Glaucoma care;Diabetic eye exams
podiatrists|Podiatrists|podiatry practices|Reach people whose feet hurt right now.|Heel pain;Ingrown toenails;Diabetic foot care;Sports injuries
allergists|Allergists|allergy practices|Be found before allergy season starts.|Allergy testing;Asthma care;Food allergies;Allergy shots
audiologists|Audiologists|hearing clinics|Help more people hear their family again.|Hearing tests;Hearing aids;Tinnitus;Hearing aid repair
dietitians|Dietitians|dietitian practices|Meet people ready to change how they eat.|Diabetes nutrition;Food allergies;Sports nutrition;Heart health
occupational-therapists|Occupational therapists|occupational therapy clinics|Help more families find the right therapy.|Children’s therapy;Recovery after stroke;Hand therapy;Home safety
orthopedic-surgeons|Orthopedic surgeons|orthopedic practices|More consultations for the cases you treat.|Knee and hip pain;Shoulder injuries;Sports medicine;Fractures
plastic-surgeons|Plastic surgeons|plastic surgery practices|More consultations with well-informed patients.|Reconstructive surgery;Breast surgery;Face procedures;Consultations`,
  money: `
real-estate-agents|Real estate agents|real estate agents|Meet buyers and sellers in your own ZIP codes.|Home sellers;First-time buyers;Relocations;Investors
financial-planners|Financial planners|financial planners|Meet families planning their next big step.|Retirement planning;New families;Business owners;Second opinions
tax-services|Tax services|tax and accounting firms|Fill tax season early, and keep clients all year.|Personal returns;Small business returns;Back taxes;Bookkeeping
insurance-agencies|Insurance agencies|insurance agencies|Quote more local families and businesses.|Home insurance;Auto insurance;Business cover;Life insurance`,
  auto: `
auto-repair|Auto repair|auto repair shops|Keep every bay busy.|Check engine lights;Suspension and steering;Engine repair;Regular maintenance
auto-body-shops|Auto body shops|body shops|Be the shop they call after the crash.|Collision repair;Dents and scratches;Paint;Insurance claims
auto-glass|Auto glass|auto glass companies|Win the cracked windshield call.|Windshield replacement;Chip repair;Side and rear glass;Mobile service
tire-shops|Tire shops|tire shops|Sell more tires to drivers near you.|New tires;Flat repair;Alignment;Seasonal changes
towing|Towing|towing companies|Be the first truck they call.|Breakdowns;Crash towing;Lockouts and jump starts;Long-distance towing
oil-change|Oil change|oil change shops|Turn a quick oil change into a regular customer.|Oil changes;Fluid checks;Filters;Fleet accounts
brake-shops|Brake shops|brake shops|Get found when the squeaking starts.|Brake pads;Rotors;Brake lines;Inspections
transmission-shops|Transmission shops|transmission shops|Bring in the big repairs.|Rebuilds;Fluid service;Slipping gears;Clutch work
auto-air-conditioning|Auto air conditioning|auto AC shops|Fill your bays when it gets hot.|AC recharge;Leak repair;Compressors;Heater repair
car-batteries|Car batteries|battery shops|Be close by when the car won’t start.|Battery replacement;Testing;Mobile installs;Alternators
car-inspections|Car inspections|inspection stations|Bring in drivers before the sticker runs out.|State inspections;Emissions tests;Pre-purchase checks;Fleet inspections
car-washes|Car washes|car washes|Build a base of monthly members.|Monthly plans;Full-service washes;Interior cleaning;Bike washes
car-detailing|Car detailing|car detailers|More full details, fewer quick rinses.|Interior details;Ceramic coating;Paint correction;Mobile detailing
window-tinting|Window tinting|window tint shops|More tint jobs from drivers near you.|Car tint;Ceramic film;Tint removal;Fleet vehicles
auto-springs|Auto springs|spring shops|Get found for the work few shops do.|Leaf springs;Coil springs;Truck suspension;Lift and lowering
auto-sunroofs|Auto sunroofs|sunroof shops|Reach drivers with a leaking sunroof.|Leak repair;Glass replacement;Motor repair;New installs`,
  beauty: `
hair-salons|Hair salons|hair salons|Fill every chair in your salon.|Color;Cuts and styling;Treatments;Wedding hair
barber-shops|Barber shops|barber shops|Keep the chairs full on slow days.|Haircuts;Fades;Beard trims;Kids’ cuts
nail-salons|Nail salons|nail salons|More bookings from people nearby.|Manicures;Pedicures;Gel and acrylic;Nail art
lash-and-brow-salons|Lashes and brows|lash and brow studios|Turn first visits into monthly regulars.|Lash extensions;Lash lifts;Brow shaping;Lamination
facial-spas|Facial spas|facial spas|Bring in clients who come back every month.|Facials;Skin treatments;Peels;Gift visits
hair-removal|Hair removal|hair removal studios|Build a calendar of repeat visits.|Waxing;Laser hair removal;Brazilian waxing;Packages
hair-extensions|Hair extensions|extension specialists|Meet clients who want your exact skill.|Tape-in and sew-in;Fittings;Maintenance;Color matching
hair-braiding|Braiding and textured hair|braiding studios|Be found for the style you’re known for.|Box braids;Locs;Cornrows;Natural hair care
makeup-artists|Makeup artists|makeup artists|Book more weddings and events.|Weddings;Photo shoots;Events;Lessons
tanning-salons|Tanning salons|tanning salons|Bring in more members before summer.|Spray tans;Memberships;Event tans;Packages
tattoo-studios|Tattoo studios|tattoo studios|Meet clients who love your artists’ work.|Custom pieces;Cover-ups;Fine line work;Consultations
piercing-studios|Piercing studios|piercing studios|Be the studio people trust.|Ear piercing;Jewelry;Curated ears;Aftercare visits`,
  wellness: `
massage-therapists|Massage therapists|massage therapists|Fill your open hours.|Deep tissue;Sports massage;Prenatal massage;Couples visits
personal-trainers|Personal trainers|personal trainers|Meet people ready to start this week.|One-on-one training;Small groups;Strength programs;Online coaching
yoga-studios|Yoga studios|yoga studios|Bring more people to their first class.|Beginner classes;Memberships;Private sessions;Workshops
acupuncturists|Acupuncturists|acupuncturists|Help new clients book a first visit.|Back and neck pain;Stress;Headaches;First visits
weight-loss-services|Weight loss services|weight loss clinics|Reach people looking for real support.|Consultations;Coaching programs;Medical programs;Follow-up visits
first-aid-training|First aid training|first aid trainers|Fill every seat in your next class.|CPR certification;Workplace training;Group classes;Renewals`,
  learning: `
tutors|Tutors|tutoring companies|Help more students catch up and get ahead.|Math;Reading;Test prep;Homework help
driving-schools|Driving schools|driving schools|Fill your cars with new drivers.|Teen lessons;Adult beginners;Road test prep;Defensive driving
dance-instructors|Dance instructors|dance studios|Fill your classes before the season starts.|Children’s classes;Wedding dance;Adult beginners;Private lessons
language-instructors|Language instructors|language schools|Find students who are ready to learn.|English classes;Spanish classes;Business language;Test prep
preschools|Preschools|preschools|Help parents find the right first school.|School tours;New enrollments;Summer programs;After-school care
beauty-schools|Beauty schools|beauty schools|Meet students choosing a new career.|Cosmetology;Barbering;Nail tech;Esthetics
massage-schools|Massage schools|massage schools|Fill your next class.|Certification programs;Evening classes;Continuing education;Open days`,
  care: `
veterinarians|Veterinarians|vet clinics|Welcome more pets from your neighborhood.|New pet visits;Vaccines;Dental care;Urgent visits
pet-grooming|Pet grooming|pet groomers|Keep your grooming table booked.|Full grooms;Baths;Nail trims;Mobile grooming
pet-boarding|Pet boarding|pet boarding businesses|Fill your kennels in every season.|Overnight stays;Daycare;Holiday bookings;Pickup service
pet-training|Pet training|dog trainers|Help more families enjoy their dog.|Puppy classes;Behavior problems;Private lessons;Board and train
pet-adoption|Pet adoption|adoption centers|Help more animals find a home.|Dog adoption;Cat adoption;Adoption events;Foster homes
animal-rescue|Animal rescue|animal rescues|Reach people who want to help.|Adoptions;Fosters;Volunteers;Lost and found pets
child-care|Child care|child care centers|Help parents find care they trust.|Infant care;Full-day care;After-school care;Tours
funeral-homes|Funeral homes|funeral homes|Be easy to find when a family needs you.|Funeral services;Cremation;Planning ahead;Memorials`,
  other: `
storage|Storage|storage companies|Fill more units with people nearby.|Household storage;Business storage;Climate-controlled units;Vehicle storage
phone-and-laptop-repair|Phone and laptop repair|phone repair shops|Be the closest fix for a cracked screen.|Screen repair;Battery replacement;Laptop repair;Water damage`,
};

const stateLimited = [
  "architects",
  "drain-experts",
  "home-insulation",
  "interior-designers",
  "insurance-agencies",
  "tattoo-studios",
  "piercing-studios",
];

const extraNotes = {
  "garage-doors":
    "Google puts garage door companies through its Advanced Verification, so approval can take longer.",
  locksmiths: "Google puts locksmiths through its Advanced Verification, so approval can take longer.",
  "pet-adoption": "If you’re a nonprofit, look into Google Ad Grants before you pay for ads.",
  "animal-rescue": "If you’re a nonprofit, look into Google Ad Grants before you pay for ads.",
};

const listedIndustries = Object.keys(industryLists).flatMap((groupId) => {
  const group = industryGroups.find((item) => item.id === groupId);
  return industryLists[groupId]
    .trim()
    .split("\n")
    .map((line) => {
      const [id, nav, who, h1, jobs] = line.split("|");
      return {
        id,
        group: groupId,
        nav,
        who,
        h1,
        intro: group.intro,
        busy: group.busy,
        jobs: jobs.split(";"),
        ...(stateLimited.includes(id) ? { states: limitedStates } : {}),
        ...(extraNotes[id] ? { extra: extraNotes[id] } : {}),
      };
    });
});

const foodIndustries = [
  [
    "restaurants",
    "Restaurants",
    "restaurants",
    "Fill more tables on slow nights.",
    ["Dinner reservations", "Takeout orders", "Catering", "Private events"],
    "Google lists more than 60 kinds of restaurant, from Mexican, Italian and Chinese to barbecue, sushi, halal and vegan. One page covers them all, because what you need is the same.",
  ],
  [
    "coffee-shops",
    "Coffee and tea shops",
    "coffee shops",
    "Become somebody’s morning habit.",
    ["Morning regulars", "Mobile orders", "Office catering", "Bubble tea and smoothies"],
    "",
  ],
  [
    "bakeries-and-desserts",
    "Bakeries and dessert shops",
    "bakeries",
    "Take more cake orders.",
    ["Custom cakes", "Party orders", "Ice cream and frozen yogurt", "Cookies and pastries"],
    "",
  ],
  [
    "meal-delivery",
    "Meal delivery",
    "meal delivery companies",
    "Sign up more weekly customers.",
    ["Weekly plans", "Healthy meals", "Office lunches", "Family meals"],
    "",
  ],
].map(([id, nav, who, h1, jobs, extra]) => ({
  id,
  nav,
  who,
  h1,
  jobs,
  group: "food",
  intro: industryGroups[9].intro,
  busy: industryGroups[9].busy,
  ...(extra ? { extra } : {}),
}));

export const industries = [
  ...[
    {
      id: "plumbing",
      nav: "Plumbers",
      who: "plumbers",
      h1: "More plumbing calls. Fewer empty days.",
      intro: "When a pipe bursts, people call the first plumber they find and trust. We help that be you.",
      jobs: [
        "Water heater replacements",
        "Burst pipes and leaks",
        "Drain and sewer work",
        "Repipes and remodels",
      ],
      busy: "Plumbing emergencies don't wait. The company that answers first usually wins, so we track how many of your calls get picked up.",
    },
    {
      id: "hvac",
      nav: "HVAC",
      who: "HVAC companies",
      h1: "Keep your HVAC crews booked in every season.",
      intro: "Hot and cold snaps bring calls. We help you win them, and fill the slow months in between.",
      jobs: [
        "AC repair and replacement",
        "Furnace and heat pump work",
        "Tune-ups and maintenance plans",
        "New system estimates",
      ],
      busy: "Demand jumps with the weather. We plan your ad spend around the seasons, so you aren't paying the most when calls are fewest.",
    },
    {
      id: "roofing",
      nav: "Roofers",
      who: "roofers",
      h1: "More roof inspections from homeowners near you.",
      intro:
        "Roofing leads cost more than most trades, so every one has to count. We go after the jobs worth your time.",
      jobs: ["Full roof replacements", "Storm and hail damage", "Leak repairs", "Free roof inspections"],
      busy: "Roofing needs a bigger ad budget than most trades. We'll tell you the real number before you spend a dollar.",
    },
    {
      id: "electrical",
      nav: "Electricians",
      who: "electricians",
      h1: "Get more electrical jobs without chasing them.",
      intro: "Homeowners want a licensed electrician they can trust. We help them find you first.",
      jobs: ["Panel upgrades", "EV charger installs", "Rewiring and repairs", "Generators"],
      busy: "Small repair calls often turn into bigger jobs. We help you win both, and show you which ads bring the good ones.",
    },
    {
      id: "landscaping",
      nav: "Landscapers",
      who: "landscapers",
      h1: "Fill your landscaping schedule before spring does.",
      intro:
        "Get in front of homeowners who are ready to start, from weekly mowing to full backyard projects.",
      jobs: ["Design and installation", "Weekly lawn care", "Patios and hardscape", "Irrigation"],
      busy: "The best projects are planned weeks ahead. We start early so your calendar is full when the season opens.",
    },
    {
      id: "cleaning",
      nav: "Cleaning",
      who: "cleaning companies",
      h1: "Turn one-time cleans into regular customers.",
      intro: "We bring you local homeowners who want a cleaner they can keep.",
      jobs: ["Weekly and biweekly cleaning", "Deep cleans", "Move-in and move-out", "Small offices"],
      busy: "A regular customer is worth far more than one clean. We aim your ads at the people who come back.",
    },
    {
      id: "water-damage",
      nav: "Water damage",
      who: "restoration companies",
      h1: "Be the first call when a home floods.",
      intro: "Water damage calls are urgent and expensive to win. You need fast answers and a clear budget.",
      jobs: ["Burst pipe cleanup", "Flooded basements", "Drying and dehumidifying", "Mold removal"],
      busy: "These leads cost more than any other trade we track, so we don't make a lead promise for water damage yet. We'll show you honest numbers on a call.",
    },
    {
      id: "tree-services",
      nav: "Tree services",
      who: "tree companies",
      h1: "More tree jobs, close to where your crew already is.",
      intro: "From storm cleanup to planned removals, we help local homeowners find you.",
      jobs: ["Tree removal", "Trimming and pruning", "Stump grinding", "Storm cleanup"],
      busy: "Storms bring a rush, then quiet. We help you catch the rush and stay busy after it.",
    },
    {
      id: "solar",
      nav: "Solar",
      who: "solar companies",
      h1: "Talk to homeowners who asked about solar.",
      intro: "No recycled lead lists. We help local homeowners find you and ask for a quote.",
      jobs: ["Home solar installs", "Battery storage", "Repairs and service", "Roof and solar together"],
      busy: "Solar buyers take their time. We follow up for you, so good leads don't go cold.",
    },
  ].map((item) => ({ ...item, group: "home" })),
  ...listedIndustries,
  ...foodIndustries,
];

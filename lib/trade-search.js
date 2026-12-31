/** Other words people type for each kind of business. The first six count a little more. */
const otherWords = {
  plumbing:
    "plumber, plumbers, plomero, pipes, leak, leaks, leaky faucet, water heater, hot water, toilet, sink, tap, burst pipe, repipe, tankless, garbage disposal, gas line, water softener, bathroom plumbing",
  hvac: "ac, a/c, air conditioning, air conditioner, air conditioners, aircon, heating, heater, heating and air, heating and cooling, cooling, furnace, heat pump, boiler, ducts, duct cleaning, vents, ventilation, thermostat, mini split, climate control, fix ac, ac repair, refrigeration",
  roofing:
    "roof, roofer, roofers, roof repair, shingles, gutters, gutter, leaking roof, storm damage, hail, metal roof, techos",
  electrical:
    "electrician, electricians, electricista, wiring, lights, lighting, panel, breaker, outlet, generator, ev charger, car charger, ceiling fan, power, electric",
  landscaping:
    "landscaper, landscapers, garden, gardener, gardening, yard, patio, hardscape, irrigation, sprinkler, sprinklers, sod, retaining wall, outdoor lighting, jardinero, pavers",
  cleaning:
    "cleaner, cleaners, house cleaning, maid, maids, maid service, housekeeper, housekeeping, janitor, janitorial, office cleaning, commercial cleaning, deep clean, limpieza, airbnb cleaning, pressure washing, power washing",
  "water-damage":
    "restoration, flood, flooding, flooded, water cleanup, mold, mold removal, fire damage, smoke damage, drying, water removal, disaster, sewage cleanup",
  "tree-services":
    "tree, trees, tree removal, tree trimming, stump, stump grinding, arborist, tree cutting, branches",
  solar: "solar panels, solar energy, solar installer, solar power, battery backup, renewable",
  "appliance-repair":
    "appliance, appliances, fridge, refrigerator, washer, dryer, oven, stove, dishwasher, microwave, freezer, washing machine",
  architects:
    "architect, architecture, house plans, blueprints, building design, drafting, designer of buildings",
  "bathroom-remodeling":
    "bathroom, bath remodel, shower, tub, walk in shower, bathroom renovation, bathtub, bath",
  carpenters:
    "carpenter, carpentry, woodwork, wood, deck, decks, porch, trim, shelves, built ins, framing, cabinet maker, carpintero, furniture maker",
  "carpet-cleaning":
    "carpet, carpets, rug, rugs, rug cleaning, upholstery, steam cleaning, stains, sofa cleaning",
  countertops: "countertop, counter tops, granite, quartz, marble, stone, kitchen counter",
  "drain-experts":
    "drain, drains, drain cleaning, clogged drain, clog, unclog, sewer cleaning, hydro jetting, rooter, blocked drain",
  fencing: "fence, fences, gate, gates, fence company, vinyl fence, wood fence, chain link",
  flooring:
    "floor, floors, hardwood, laminate, tile, tiles, tiling, vinyl plank, floor installer, floor refinishing, tiler, epoxy, epoxy floor",
  foundations:
    "foundation, foundation repair, basement, crawl space, waterproofing, basement waterproofing, slab, concrete, cement, cracks, house leveling, concrete contractor",
  "garage-doors": "garage, garage door, garage door repair, door opener, garage opener, overhead door",
  "general-contractors":
    "contractor, contractors, general contractor, gc, builder, builders, construction, home builder, remodel, remodeler, remodeling, renovation, renovations, home improvement, additions, constructor, demolition, drywall contractor",
  handyman:
    "handy man, handymen, odd jobs, small repairs, home repair, fix things, furniture assembly, drywall, mount tv, repairs, maintenance man",
  "home-inspectors":
    "home inspector, home inspection, house inspection, property inspection, inspector, radon, mold test",
  "home-insulation":
    "insulation, insulate, spray foam, attic, attic insulation, weatherproofing, energy saving",
  "home-security":
    "security, alarm, alarms, cameras, security cameras, cctv, surveillance, burglar alarm, doorbell camera, smart home",
  "home-theater":
    "theater, theatre, tv mounting, tv installation, surround sound, speakers, audio, home audio, audio video, av installer, media room, projector",
  "interior-designers":
    "interior design, interior designer, decorator, decorating, home staging, stager, home decor, interiors",
  "junk-removal":
    "junk, junk hauling, hauling, trash, trash removal, garbage, dump, dumpster, dumpster rental, debris, cleanout, estate cleanout, rubbish",
  "kitchen-remodeling": "kitchen, kitchen remodel, kitchen renovation, cabinets, cabinet, kitchen cabinets",
  "lawn-care":
    "lawn, lawn mowing, mowing, grass, grass cutting, weed control, fertilizer, lawn service, mow, leaf removal, aeration",
  locksmiths: "locksmith, lock, locks, keys, key, car keys, lockout, locked out, rekey, safe, cerrajero",
  moving: "movers, mover, moving company, relocation, moving truck, packing, move, mudanza, furniture moving",
  painters:
    "painter, painting, paint, house painter, interior painting, exterior painting, wallpaper, cabinet painting, pintor, staining",
  "pest-control":
    "pest, pests, exterminator, bugs, bug, termite, termites, roaches, cockroach, ants, rats, mice, rodents, mosquito, bed bugs, wildlife removal, insects, fumigation, spiders",
  "pool-cleaning": "pool, pools, pool service, pool maintenance, pool cleaner, hot tub, pool guy",
  "pool-contractors":
    "pool builder, pool builders, new pool, pool construction, swimming pool, pool installer, inground pool, resurfacing, spa builder",
  "sewage-systems":
    "septic, septic tank, sewage, sewer, sewer line, septic pumping, septic system, drain field",
  siding: "siding contractor, vinyl siding, exterior, hardie board, soffit, fascia, stucco",
  "snow-removal": "snow, snow plowing, plow, plowing, ice, de icing, salting, shoveling",
  "window-cleaning":
    "window washer, window washing, windows cleaned, glass cleaning, squeegee, gutter cleaning",
  "window-repair":
    "window, windows, glass, glass repair, broken window, window replacement, window installer, replacement windows, doors, door, door installation, glazier, screens",
  "personal-injury-lawyers":
    "personal injury, injury, injury lawyer, accident lawyer, car accident, accident, accident attorney, slip and fall, truck accident, wrongful death, pi lawyer, lawyer, attorney, law firm, abogado, workers comp, workers compensation",
  "family-lawyers":
    "divorce, divorce lawyer, custody, child custody, child support, family law, prenup, adoption lawyer, separation, alimony",
  "criminal-lawyers":
    "criminal, criminal defense, defense lawyer, defense attorney, felony, bail, arrested, expungement, criminal law",
  "dui-lawyers": "dui, dwi, drunk driving, dui lawyer, dwi lawyer",
  "immigration-lawyers":
    "immigration, visa, visas, green card, citizenship, immigration lawyer, asylum, deportation, inmigracion",
  "estate-lawyers":
    "estate planning, wills, will, trust, trusts, probate, inheritance, elder law, power of attorney, estate",
  "bankruptcy-lawyers": "bankruptcy, debt, chapter 7, chapter 13, foreclosure, debt lawyer, bankrupt",
  "business-lawyers":
    "business law, corporate lawyer, corporate, llc, company formation, business attorney, startup lawyer",
  "contract-lawyers": "contract law, contracts, breach of contract, lease review, contract attorney",
  "disability-lawyers": "disability, social security, ssi, ssdi, disability benefits, disability claim",
  "employment-lawyers":
    "employment law, employment, labor law, labour, wrongful termination, unpaid wages, discrimination, workplace, fired, harassment",
  "ip-lawyers": "intellectual property, patent, patents, trademark, trademarks, copyright, ip",
  "litigation-lawyers": "litigation, lawsuit, lawsuits, trial lawyer, civil law, sue, disputes",
  "malpractice-lawyers":
    "malpractice, medical malpractice, birth injury, nursing home abuse, medical negligence, negligence",
  "real-estate-lawyers":
    "real estate law, property lawyer, closing attorney, title, landlord, eviction, property law, tenant",
  "tax-lawyers": "tax attorney, tax law, irs, irs debt, tax debt, tax audit, tax relief",
  "traffic-lawyers":
    "traffic ticket, speeding ticket, traffic, suspended license, ticket lawyer, reckless driving",
  dentists:
    "dentist, dental, dental office, dental clinic, teeth, tooth, implants, dentures, veneers, whitening, root canal, crown, dentista, cosmetic dentist, oral surgeon, pediatric dentist",
  orthodontists:
    "orthodontist, braces, aligners, clear aligners, invisible braces, straight teeth, orthodontics",
  chiropractors: "chiropractor, chiro, chiropractic, back pain, neck pain, spine, adjustment",
  "physical-therapists":
    "physical therapy, pt clinic, physiotherapy, physio, physical therapist, rehab, sports injury, rehabilitation",
  "primary-care":
    "doctor, doctors, family doctor, physician, clinic, general practitioner, gp, medical, medical clinic, primary care, urgent care, checkup, internal medicine, pediatrician, pediatrics, direct primary care, med clinic, nurse practitioner",
  dermatologists: "dermatologist, dermatology, skin doctor, acne, eczema, skin cancer, skin clinic",
  optometrists: "optometrist, eye doctor, eye exam, glasses, contacts, optician, vision, optical, eyewear",
  ophthalmologists: "ophthalmologist, eye surgeon, cataract, lasik, glaucoma, retina, eye surgery",
  podiatrists: "podiatrist, foot doctor, foot, feet, heel pain, toenail, ankle",
  allergists: "allergist, allergy, allergies, asthma, allergy shots, allergy doctor, immunology",
  audiologists: "audiologist, hearing, hearing aid, hearing aids, hearing test, ears, ear doctor, tinnitus",
  dietitians: "dietitian, dietician, nutritionist, nutrition, diet, meal planning, diabetes nutrition",
  "occupational-therapists":
    "occupational therapy, ot, hand therapy, occupational therapist, stroke recovery",
  "orthopedic-surgeons":
    "orthopedic, orthopedics, orthopaedic, bone doctor, knee, hip, shoulder, joint, knee replacement, fracture, sports medicine",
  "plastic-surgeons":
    "plastic surgery, plastic surgeon, cosmetic surgery, cosmetic surgeon, botox, filler, tummy tuck, liposuction, facelift, breast augmentation",
  "real-estate-agents":
    "realtor, realtors, real estate, realty, real estate agent, broker, property, homes for sale, sell homes, sell houses, house sales, estate agent, realator, mortgage, property management",
  "financial-planners":
    "financial advisor, financial adviser, financial planning, wealth management, retirement, investments, investment advisor, money manager, wealth, 401k",
  "tax-services":
    "accountant, accounting, cpa, bookkeeper, bookkeeping, taxes, tax preparation, tax preparer, tax return, payroll, contador",
  "insurance-agencies":
    "insurance, insurance agent, insurance agency, insurance broker, car insurance, home insurance, life insurance, health insurance, seguros",
  "auto-repair":
    "mechanic, mechanics, auto mechanic, car repair, car mechanic, garage for cars, auto shop, engine, check engine, fix cars, mecanico, automotive, car, cars, diesel mechanic, truck repair, mobile mechanic, tune up",
  "auto-body-shops":
    "body shop, collision, collision repair, dent, dents, dent repair, car paint, bumper, auto paint, scratch, pdr, paintless dent repair",
  "auto-glass": "windshield, windshield replacement, car window, chip repair, car glass, windscreen",
  "tire-shops": "tire, tires, tyre, tyres, flat tire, wheels, rims, alignment, wheel alignment, llantas",
  towing: "tow, tow truck, tow company, roadside, roadside assistance, breakdown, jump start, wrecker, grua",
  "oil-change": "oil, oil changes, lube, quick lube, lube shop, oil filter",
  "brake-shops": "brake, brakes, brake repair, brake pads, rotors",
  "transmission-shops": "transmission, transmissions, gearbox, clutch, transmission repair",
  "auto-air-conditioning": "car ac, auto ac, car air conditioning, ac recharge, vehicle ac, car ac repair",
  "car-batteries": "car battery, battery, batteries, alternator, battery replacement",
  "car-inspections":
    "car inspection, vehicle inspection, smog, smog check, emissions, state inspection, smog shop",
  "car-washes": "car wash, carwash, auto wash, express wash, truck wash, wash cars",
  "car-detailing":
    "detailing, detailer, car detail, auto detailing, ceramic coating, paint correction, mobile detailing, car wrap, vinyl wrap, wraps, paint protection film, ppf",
  "window-tinting": "tint, tinting, window tint, car tint, window film, tint shop",
  "auto-springs": "springs, leaf spring, suspension, lift kit, lowering, truck springs",
  "auto-sunroofs": "sunroof, sun roof, moonroof, sunroof repair",
  "hair-salons":
    "hair, salon, hairdresser, hair stylist, hairstylist, stylist, haircut, hair color, highlights, balayage, beauty salon, blowout, hair dresser, beauty parlor, wigs, peluqueria",
  "barber-shops":
    "barber, barbers, barbershop, mens haircut, fade, fades, beard, beard trim, shave, barberia",
  "nail-salons":
    "nail, nails, nail salon, nail tech, manicure, pedicure, acrylic nails, gel nails, mani pedi",
  "lash-and-brow-salons":
    "lash, lashes, eyelash, eyelashes, eyelash extensions, brow, brows, eyebrow, eyebrows, microblading, threading, lash tech",
  "facial-spas":
    "facial, facials, spa, day spa, med spa, medspa, medical spa, esthetician, aesthetician, skincare, skin care, peel, hydrafacial, microneedling",
  "hair-removal": "waxing, wax, laser, laser hair removal, electrolysis, brazilian, sugaring",
  "hair-extensions": "extensions, extension, weave, sew in, tape in, hair extension",
  "hair-braiding":
    "braids, braiding, braider, locs, dreadlocks, dreads, cornrows, box braids, natural hair, twists, african hair",
  "makeup-artists": "makeup, make up, makeup artist, mua, bridal makeup, wedding makeup, cosmetics",
  "tanning-salons": "tan, tanning, spray tan, tanning bed, sunless tan",
  "tattoo-studios": "tattoo, tattoos, tattoo artist, tattoo shop, tattoo parlor, ink, tattoo removal",
  "piercing-studios": "piercing, piercings, ear piercing, nose piercing, body piercing, piercer",
  "massage-therapists":
    "massage, massages, masseuse, deep tissue, massage therapy, massage therapist, bodywork, masaje",
  "personal-trainers":
    "trainer, gym, fitness, workout, personal training, fitness coach, crossfit, boot camp, strength coach, exercise, fitness studio, martial arts, boxing",
  "yoga-studios": "yoga, pilates, yoga teacher, barre, meditation, yoga class",
  acupuncturists: "acupuncture, acupuncturist, chinese medicine, cupping, needles, herbal medicine",
  "weight-loss-services":
    "weight loss, lose weight, weight loss clinic, medical weight loss, slimming, weight management",
  "first-aid-training": "cpr, first aid, cpr class, bls, safety training, cpr training, emergency training",
  tutors:
    "tutor, tutoring, math tutor, test prep, sat, homework, learning center, reading help, teacher, music lessons, piano teacher, guitar lessons",
  "driving-schools":
    "driving school, driving lessons, drivers ed, driver education, driving instructor, cdl, cdl school, learn to drive",
  "dance-instructors":
    "dance, dance studio, dance school, ballet, salsa, dance classes, dance teacher, hip hop dance, ballroom",
  "language-instructors":
    "language, language school, english classes, esl, spanish lessons, english teacher, learn english, spanish classes",
  preschools: "preschool, pre school, pre k, prek, kindergarten, nursery school, montessori, early learning",
  "beauty-schools":
    "beauty school, cosmetology, cosmetology school, barber school, nail school, esthetics school",
  "massage-schools": "massage school, massage training, massage certification, massage course",
  veterinarians:
    "vet, vets, veterinarian, veterinary, animal hospital, animal clinic, pet doctor, dog doctor, pets, cat, dog, animals",
  "pet-grooming":
    "groomer, dog groomer, dog grooming, grooming, pet groomer, dog wash, mobile grooming, cat grooming",
  "pet-boarding":
    "boarding, dog boarding, kennel, kennels, dog daycare, pet hotel, pet sitting, pet sitter, dog walker, dog walking, doggy daycare",
  "pet-training": "dog trainer, dog training, puppy training, obedience, obedience school, puppy classes",
  "pet-adoption": "adopt a dog, adopt a pet, adoption, pet adoption, shelter, adopt a cat",
  "animal-rescue": "rescue, animal rescue, dog rescue, animal shelter, humane society, lost pets",
  "child-care":
    "daycare, day care, childcare, babysitter, babysitting, nanny, nursery, infant care, after school, kids, children, guarderia, creche",
  "funeral-homes": "funeral, funeral home, funeral director, cremation, burial, mortuary, memorial, cemetery",
  storage:
    "self storage, storage units, storage facility, storage unit, mini storage, warehouse, boat storage, rv storage",
  "phone-and-laptop-repair":
    "phone repair, cell phone, iphone repair, screen repair, computer repair, laptop, computer, cracked screen, tablet repair, it support, electronics repair, tech repair, cellphone, pc repair",
  restaurants:
    "restaurant, cafe food, diner, pizza, tacos, mexican food, food, bar, grill, catering, caterer, food truck, bbq, sushi, burgers, eatery, bistro, restaurante, pizzeria, wings",
  "coffee-shops":
    "coffee, cafe, coffee shop, tea, tea shop, espresso, boba, bubble tea, smoothies, juice bar, barista",
  "bakeries-and-desserts":
    "bakery, baker, bakeries, cake, cakes, cupcakes, dessert, desserts, ice cream, cookies, donuts, pastries, panaderia, custom cakes, frozen yogurt, donut shop",
  "meal-delivery": "meal prep, meal plan, food delivery, prepared meals, meals, healthy meals, meal kits",
};

/** Words that say nothing about the kind of business. */
const emptyWords = new Set(
  "i we a an the my our and or of for in on to do does with run own have am is are at me who that this company companies business businesses service services shop store firm agency local small near based provide provider offer owner work works working it its need help fix install installs installer installation sell guy people".split(
    " ",
  ),
);

const clean = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f’']/g, "")
    .replace(/a\/c/g, "ac")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/** "plumbers", "plumber" and "plumbing" all become the same word. */
const stem = (word) =>
  word.length < 5
    ? word.replace(/s$/, (match, at) => (at > 2 ? "" : match))
    : word
        .replace(/(ies)$/, "y")
        .replace(/(ings|ing|ers|er|ors|or|ists|ist|es|s|ed)$/, (match, group, at) => (at >= 3 ? "" : match));

const wordsOf = (text) => clean(text).split(" ").filter(Boolean);

/** How many letters are different (a swap counts as one). Stops counting above `limit`. */
function typos(one, two, limit) {
  if (Math.abs(one.length - two.length) > limit) return limit + 1;
  let before = [];
  let last = Array.from({ length: two.length + 1 }, (_, at) => at);
  for (let i = 1; i <= one.length; i++) {
    const row = [i];
    for (let j = 1; j <= two.length; j++) {
      row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (one[i - 1] === two[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && one[i - 1] === two[j - 2] && one[i - 2] === two[j - 1])
        row[j] = Math.min(row[j], before[j - 2] + 1);
    }
    before = last;
    last = row;
  }
  return last[two.length];
}

const ready = new WeakMap();

/** The search list of these trades, made once. */
function indexOf(trades) {
  if (ready.has(trades)) return ready.get(trades);
  const count = new Map();
  const list = trades
    .filter((item) => item.id !== "other")
    .map((item) => {
      const phrases = [
        [clean(item.name), 1.25],
        [clean(item.id), 1.1],
        ...(otherWords[item.id] ?? "").split(",").map((text, at) => [clean(text), at < 6 ? 1.1 : 1]),
        ...(item.id.endsWith("-lawyers")
          ? ["lawyer", "attorney", "law firm", "abogado", "legal"].map((text) => [text, 1])
          : []),
      ].filter(([text]) => text);
      const words = new Map();
      for (const [text, weight] of phrases)
        for (const word of wordsOf(text))
          for (const form of new Set([word, stem(word)]))
            if (!emptyWords.has(form))
              words.set(form, Math.max(words.get(form) ?? 0, weight * (text.includes(" ") ? 0.85 : 1)));
      for (const word of words.keys()) count.set(word, (count.get(word) ?? 0) + 1);
      return { item, phrases, words };
    });
  const made = { list, count };
  ready.set(trades, made);
  return made;
}

function phraseScore(phrase, typed, useful) {
  if (phrase === typed || phrase === useful) return 60;
  if (phrase.startsWith(typed) && typed.length > 1)
    return 34 - 0.5 * Math.min(12, phrase.length - typed.length);
  return useful.length > 3 && ` ${typed} `.includes(` ${phrase} `) ? 26 + 0.3 * phrase.length : 0;
}

function wordScore(word, typed, isLast) {
  const root = stem(typed);
  if (word === typed) return 14;
  if (word === root || stem(word) === root) return 12;
  if (word.startsWith(typed) && (typed.length > 2 || (isLast && typed.length > 1))) return 9;
  if (typed.length <= 3 || word.length <= 3) return 0;
  const limit = typed.length > 7 ? 2 : 1;
  const wrong = Math.min(
    typos(typed, word, limit),
    word.length > typed.length && isLast ? typos(typed, word.slice(0, typed.length), 1) + 0.5 : 9,
  );
  return wrong <= limit ? 8 - 2 * wrong : 0;
}

/** Finds the kinds of business for what someone typed, like "fix ac". The best one comes first. */
export function findTrades(trades, text, most = 8) {
  const typed = clean(text);
  if (!typed) return [];
  const all = wordsOf(typed);
  const useful = all.filter((word) => !emptyWords.has(word));
  const words = useful.length ? useful : all;
  const { list, count } = indexOf(trades);
  const rare = (word) => 1 + Math.log(list.length / (count.get(word) ?? 1)) / 5;
  const found = list
    .map((entry) => {
      let score = Math.max(
        0,
        ...entry.phrases.map(([phrase, weight]) => phraseScore(phrase, typed, words.join(" ")) * weight),
      );
      let hits = 0;
      words.forEach((word, at) => {
        let best = 0;
        for (const [known, weight] of entry.words)
          best = Math.max(best, wordScore(known, word, at === words.length - 1) * weight * rare(known));
        if (best) hits++;
        score += best;
      });
      return { item: entry.item, score: score * (0.35 + 0.65 * (hits / words.length)) };
    })
    .filter((entry) => entry.score > 3)
    .sort((one, two) => two.score - one.score);
  return found
    .filter((entry) => entry.score > 0.28 * found[0].score)
    .slice(0, most)
    .map((entry) => entry.item);
}

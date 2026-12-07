const A = "https://y9yn6k-me.myshopify.com/cdn/shop/t/28/assets";
export const asset = (name) => `${A}/${name}`;

export const inr = (n) => `Rs. ${Number(n).toLocaleString("en-IN")}`;

export const logo = asset("corepulse-header-logo.png?v=157508076680453226931792747952");

export const heroBgs = [
  asset("flytek-hero.jpg?v=15942457809529641321792649314"),
  asset("corepulse-hero-bg-02.jpg?v=160463485773261513671792668670"),
  asset("corepulse-hero-bg-03.jpg?v=174135204853164923831792668670"),
  asset("corepulse-hero-bg-04.jpg?v=99767105605603090281792668670"),
  asset("corepulse-hero-bg-05.jpg?v=131577622103104696191792668670"),
];

export const heroSlides = [
  asset("flytek-racing-drift-hero.jpg?v=165028407894540646751792649312"),
  asset("corepulse-hero-slide-02.jpg?v=77847264140845866951792665865"),
  asset("corepulse-hero-slide-03.jpg?v=75247301931791750181792665865"),
  asset("corepulse-hero-slide-04.jpg?v=98139254660675716401792665865"),
  asset("corepulse-hero-slide-05.jpg?v=41222894487814077131792665865"),
];

export const storyVideo = asset("flytek-story-hero.mp4?v=184225164123934845601792652526");

export const reels = [2, 3, 4, 5, 6, 7].map((n) =>
  asset(`flytek-reel-0${n}.mp4?v=${[54870014780469134581792651462, 95238670014807155471792651463, 93042314683936050751792651463, 27298044669411570291792651463, 68702280738626756821792651463, 51763341899993046991792651464][n - 2]}`)
);

const tub = asset("flytek-shop-249-unflavoured.jpg?v=160366189637144343671792733969");
const gold = asset("flytek-shop-p02-gold-combo.jpg?v=65680973809507379391792738932");
const two = asset("corepulse-arrivals-2tubs.jpg?v=101235010924830758891792737094");
const shaker = asset("flytek-shop-p26-shaker-combo.jpg?v=78264079613445323021792738933");
const three = asset("corepulse-arrivals-3tubs.jpg?v=112793150993418277841792737094");

export const FALLBACK = [
  {
    slug: "super-micronized-creatine-monohydrate",
    name: "Super Micronized Creatine Monohydrate 249g",
    price: 649,
    compareAt: 1499,
    rating: 4.7,
    reviewCount: 128,
    badge: null,
    blurb: "Perfect To Start Training",
    category: "creatine",
    tags: ["Daily", "Unflavoured", "Strength"],
    bestSeller: true,
    offer: true,
    servings: "83",
    imageUrl: tub,
    gallery: [tub, ...heroSlides],
    description:
      "Super micronized creatine monohydrate — 249g, 83 unflavoured servings, NABL lab tested for strength, power and recovery. Mix 1 scoop (3g) in 200–300ml water. No loading required.",
  },
  {
    slug: "gold-creatine-combo",
    name: "Gold Creatine Combo",
    price: 1298,
    compareAt: 2998,
    rating: 4.8,
    reviewCount: 53,
    badge: "FREE MINI",
    blurb: "Bulk unflavoured train",
    category: "creatine",
    tags: ["Bulk", "Unflavoured", "Train"],
    bestSeller: true,
    offer: true,
    servings: "166",
    imageUrl: gold,
    gallery: [gold],
    description: "Gold creatine combo with a free mini. Two tubs of unflavoured micronized creatine for daily training.",
  },
  {
    slug: "2-tubs-bundle",
    name: "2 Tubs Bundle",
    price: 1298,
    compareAt: 2998,
    rating: 4.8,
    reviewCount: 104,
    badge: "COMBO",
    blurb: "One For Gym And Home",
    category: "creatine",
    tags: ["Bulk", "Unflavoured", "Train"],
    bestSeller: true,
    offer: true,
    servings: "166",
    imageUrl: two,
    gallery: [two],
    description: "Two tubs — one for the gym, one for home.",
  },
  {
    slug: "creatine-shaker",
    name: "Creatine + Shaker Bottle",
    price: 649,
    compareAt: 1499,
    rating: 4.8,
    reviewCount: 34,
    badge: null,
    blurb: "Daily unflavoured strength",
    category: "creatine",
    tags: ["Daily", "Unflavoured", "Strength"],
    bestSeller: false,
    offer: true,
    servings: "83",
    imageUrl: shaker,
    gallery: [shaker],
    description: "Creatine tub plus shaker bottle. Mix one scoop and train.",
  },
  {
    slug: "3-tubs-bundle",
    name: "3 Tubs Bundle",
    price: 1947,
    compareAt: 4497,
    rating: 4.8,
    reviewCount: 18,
    badge: "Best Value",
    blurb: "Best Value For Training Partners",
    category: "creatine",
    tags: ["Bulk", "Unflavoured", "Train"],
    bestSeller: true,
    offer: true,
    servings: "249",
    imageUrl: three,
    gallery: [three],
    description: "Three tubs — best value for training partners.",
  },
  {
    slug: "unflavoured-creatine-249g",
    name: "Unflavoured Creatine 249g",
    price: 649,
    compareAt: 1499,
    rating: 4.9,
    reviewCount: 28,
    badge: null,
    blurb: "83 Servings · Nabl Tested",
    category: "creatine",
    tags: ["Daily", "Unflavoured", "Strength"],
    bestSeller: true,
    offer: false,
    servings: "83",
    imageUrl: tub,
    gallery: [tub, ...heroSlides],
    description: "Unflavoured creatine monohydrate, 83 servings, NABL tested.",
  },
];

export const categories = [
  { label: "Protein", href: "/collections/creatine-monohydrate", icon: asset("ft-cat-protein.png?v=117231865702564446391792738956") },
  { label: "Creatine", href: "/products/super-micronized-creatine-monohydrate", icon: asset("ft-cat-creatine.png?v=24912269890819498851792738956") },
  { label: "Offers", href: "/pages/offers", icon: asset("ft-cat-offers.png?v=81361776413052061981792738956") },
  { label: "Gainers", href: "/collections/creatine-monohydrate", icon: asset("ft-cat-gainers.png?v=116949896626945096531792738956") },
  { label: "Amino Acids", href: "/collections/creatine-monohydrate", icon: asset("ft-cat-amino.png?v=159878847805877667521792738956") },
  { label: "Pre Workout", href: "/collections/creatine-monohydrate", icon: asset("ft-cat-preworkout.png?v=142600183334911659661792738956") },
  { label: "Wellness", href: "/collections/creatine-monohydrate", icon: asset("ft-cat-wellness.png?v=104650073380090200411792738956") },
];

export const popularCats = [
  ["Creatine", asset("ft-popular-cat-creatine.jpg?v=35025531914106819531792740317")],
  ["Strength", asset("ft-popular-cat-strength.jpg?v=105550906696176789111792740324")],
  ["Body Building", asset("ft-popular-cat-bodybuilding.jpg?v=146242336554310237911792740332")],
  ["Lean Muscle", asset("ft-popular-cat-lean.jpg?v=1368293254974029231792740340")],
  ["Recovery", asset("ft-popular-cat-recovery.jpg?v=143893964328271178221792740348")],
];

export const goals = [
  ["Body Building", asset("shop-goal-bodybuilding.jpg?v=136288086886001694961792650480")],
  ["Lean Muscle Mass", asset("shop-goal-lean-muscle.jpg?v=48892067055987092491792650480")],
  ["Bulking Up", asset("shop-goal-bulking.jpg?v=110056645454676682901792650480")],
];

export const saleCards = [
  ["Unflavoured", asset("flytek-sale-01.jpg?v=165649676741661993851792666609")],
  ["83 Servings", asset("flytek-sale-02.jpg?v=27318613103613385871792666617")],
  ["Lab Tested", asset("flytek-sale-03.jpg?v=138396994946961533341792649311")],
];

export const arrivalsPromo = asset("corepulse-arrivals-promo.jpg?v=12296431779066953491792734717");

export const features = [
  ["Super Micronized Powder", "Ultra-fine creatine monohydrate mixes fast and absorbs quickly so you can fuel every set without grit."],
  ["Boosts Atp Energy", "Helps regenerate ATP — your body's main training fuel — so you can lift heavier and squeeze out more reps."],
  ["Nabl Lab Tested", "Premium unflavoured creatine tested for purity and safety. Zero junk, zero fillers, vegan formula."],
  ["83 Daily Servings", "249g tub with 3g scoops. Mix in water, juice or a smoothie — any time of day, no loading required."],
];

export const reviews = [
  ["Mixes instantly in my shaker. After two weeks of 3g daily, I was hitting extra reps on squats without changing anything else.", "Ananya, 26"],
  ["Unflavoured so I stack it with whey. Bench went up and recovery between sets feels cleaner than the tub I used before.", "Rohan, 29"],
  ["No grit at the bottom of the bottle. One scoop after training, every day, even on rest days. Energy in the gym is just more consistent.", "Meera, 31"],
  ["Switched because it is NABL lab tested. Fuller pumps by week two and I am not bloated the way cheap creatine used to make me.", "Kabir, 34"],
];

export function savePercent(price, compareAt) {
  if (!compareAt || compareAt <= price) return 0;
  return Math.round((1 - price / compareAt) * 100);
}

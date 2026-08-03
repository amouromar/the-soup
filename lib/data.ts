export interface TimelineStep {
  hour: string;
  title: string;
  tempC: number;
  tempF: number;
  colorHex: string;
  colorName: string;
  subtitle: string;
  description: string;
  ingredients: string[];
  chefNote: string;
}

export interface MenuItem {
  id: string;
  category: "broths" | "plates" | "breads" | "digestifs";
  name: string;
  price: string;
  simmerHours: string;
  description: string;
  tastingNotes: string[];
  pairing: string;
  origin: string;
  dietary: ("gf" | "df" | "veg" | "specialty")[];
  featured?: boolean;
}

export interface Hotspot {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  x: number; // percentage X on bowl
  y: number; // percentage Y on bowl
  notes: string;
  profile: {
    umami: number;
    clarity: number;
    aroma: number;
    warmth: number;
    finish: number;
  };
}

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    hour: "00:00",
    title: "The Char & Bone",
    tempC: 180,
    tempF: 356,
    colorHex: "#3D2418",
    colorName: "Deep Roasted Umber",
    subtitle: "High-temperature oven roasting of pasture-raised marrow bones",
    description:
      "Before a single drop of water is introduced, Hudson Valley beef marrow bones and hen carcasses are roasted on heavy cast iron sheets until deep mahogany caramelization occurs.",
    ingredients: [
      "Hudson Valley Beef Marrow Bones",
      "Pasture-Raised Hen Carcasses",
      "Charred Yellow Onion Halves",
      "Organic Garlic Heads",
    ],
    chefNote:
      "Maillard reaction is the foundation of our depth. We never rush the roasting; the caramel aroma must fill the kitchen before the pot comes out.",
  },
  {
    hour: "01:00",
    title: "Cold Spring Water Infusion",
    tempC: 18,
    tempF: 64,
    colorHex: "#5C3D28",
    colorName: "Raw Amber",
    subtitle: "Gentle cold-water submersion without agitation",
    description:
      "We submerge the roasted bones in Catskills artesian spring water at 12°C, raising the heat over 60 minutes. Starting cold extracts soluble proteins without clouding the broth.",
    ingredients: [
      "Catskills Artesian Spring Water",
      "Roasted Marrow Bones",
      "Charred Alliums",
      "Coarse Atlantic Sea Salt",
    ],
    chefNote:
      "Boiling water destroys clarity. We bring the pot to a bare whisper of vapor—never a rolling boil.",
  },
  {
    hour: "03:00",
    title: "The First Skim & Clarity",
    tempC: 92,
    tempF: 197,
    colorHex: "#8B5A2B",
    colorName: "Chestnut Gold",
    subtitle: "Hand-skimming impurities every 15 minutes with fine silk mesh",
    description:
      "As proteins coagulate and rise to the surface, our kitchen team skims the rim continuously. This labor-intensive discipline is why our broth pours crystal clear.",
    ingredients: [
      "Simmering Bone Stock",
      "Cold Water Drops (to settle emulsion)",
      "Continuous Hand-Skimming",
    ],
    chefNote:
      "You cannot automate clarity. An experienced hand with a skimmer is the difference between a rustic stock and an editorial consommé.",
  },
  {
    hour: "04:00",
    title: "The Aromatic Bundle",
    tempC: 88,
    tempF: 190,
    colorHex: "#A67138",
    colorName: "Warm Topaz",
    subtitle: "Introduction of wild mushrooms, kombu, and winter savory",
    description:
      "At hour four, we introduce our aromatic herb bundle and dried forest mushrooms. Added too early, aromatics turn bitter; added at hour four, they sing with clean brightness.",
    ingredients: [
      "Wild Catskill Porcini & Chanterelles",
      "Hokkaido Hidaka Kombu",
      "Winter Savory & Thyme Sprigs",
      "Cracked White Peppercorns",
    ],
    chefNote:
      "Kombu adds natural glutamates that bridge the beef marrow and the spring water into a single, seamless note.",
  },
  {
    hour: "05:00",
    title: "The Velvet Reduction",
    tempC: 86,
    tempF: 186,
    colorHex: "#B8860B",
    colorName: "Golden Honey",
    subtitle: "Collagen balance and natural viscosity development",
    description:
      "During the fifth hour, collagen converts to silk-textured gelatin. We never use starch or flour; the velvet mouthfeel comes entirely from patience and bone proportion.",
    ingredients: [
      "Natural Beef & Hen Gelatin",
      "Concentrated Aromatic Broth",
      "Zero Thickeners or Additives",
    ],
    chefNote:
      "When you taste the broth off a silver spoon, it should leave a delicate, luminous sheen on the lip without heaviness.",
  },
  {
    hour: "06:00",
    title: "The Golden Pour",
    tempC: 84,
    tempF: 183,
    colorHex: "#C6932F",
    colorName: "Signature Greene St Copper",
    subtitle: "Triple linen filtration and finish seasoning",
    description:
      "At exactly 360 minutes, the broth is strained through triple-layered unbleached linen and seasoned drop-by-drop with 3-year barrel-aged shoyu and sea salt flake.",
    ingredients: [
      "360-Minute Clarified Consommé",
      "3-Year Barrel-Aged Shoyu",
      "Maldon Sea Salt Flake",
      "Aged Black Garlic Drops",
    ],
    chefNote:
      "Six hours to make. Six minutes to disappear. Serve at precisely 84°C in warmed handmade ceramic bowls.",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "broth-01",
    category: "broths",
    name: "The Greene Street Consommé",
    price: "$32",
    simmerHours: "6 HRS",
    description:
      "Our signature crystal-clear marrow and hen broth, scented with aged kombu, wild Catskill porcini, and heritage black garlic oil.",
    tastingNotes: [
      "Clean Umami",
      "Luminous Warmth",
      "Subtle Woodsmoke",
      "Velvet Mouthfeel",
    ],
    pairing: "2019 Domaine de de l'Horizon Blanc, Côtes Catalanes",
    origin: "Hudson Valley Beef Bones & Catskills Spring Water",
    dietary: ["gf", "df", "specialty"],
    featured: true,
  },
  {
    id: "broth-02",
    category: "broths",
    name: "Golden Guinea Fowl & Saffron Broth",
    price: "$34",
    simmerHours: "5 HRS",
    description:
      "Pasture-raised guinea fowl simmered slow with Spanish saffron threads, baby leek hearts, and shaved winter truffle.",
    tastingNotes: [
      "Floral Gold",
      "Delicate Poultry Sweetness",
      "Earthy Truffle",
    ],
    pairing:
      "2021 Meursault 'Les Narvaux', Burgundy — or — Aged White Peony Tea",
    origin: "Lancaster County Heritage Fowl",
    dietary: ["gf", "df"],
  },
  {
    id: "broth-03",
    category: "broths",
    name: "Wild Mushroom & Smoked Kelp Nectar",
    price: "$28",
    simmerHours: "4 HRS",
    description:
      "An intensely savory plant-based consommé brewed from 12 varieties of wild and cultivated mushrooms, smoked Hokkaido kelp, and charred parsnip.",
    tastingNotes: [
      "Deep Forest Floor",
      "Ocean Mineral",
      "Sweet Parsnip Finish",
    ],
    pairing: "2020 Jura Savagnin Ouillé — or — Smoked Lapsang Souchong",
    origin: "Upstate New York Foraged Mycological Harvest",
    dietary: ["gf", "df", "veg"],
  },
  {
    id: "broth-04",
    category: "broths",
    name: "The Heritage Duck & Roasted Fig Consommé",
    price: "$36",
    simmerHours: "6 HRS",
    description:
      "Long Island Pekin duck carcass reduction finished with charred mission figs, star anise, and a single drop of 25-year balsamico.",
    tastingNotes: ["Rich Game", "Dark Fruit Acid", "Aromatic Spice"],
    pairing: "2017 Barolo 'Bussia', Piedmont — or — Pu-erh Vintage 2008",
    origin: "Long Island Heritage Duck Farms",
    dietary: ["gf", "df", "specialty"],
  },
  {
    id: "plate-01",
    category: "plates",
    name: "Hand-Cut Steak Tartare on Bone Marrow Toast",
    price: "$24",
    simmerHours: "A LA MINUTE",
    description:
      "Grass-fed Hudson Valley beef tenderloin, cured egg yolk, shallot confit, served on sourdough brushed with 6-hour broth marrow.",
    tastingNotes: ["Rich Marrow", "Crisp Sourdough", "Bright Shallot Acid"],
    pairing: "NV Champagne Blanc de Noirs",
    origin: "Hudson Valley Farms",
    dietary: ["df"],
  },
  {
    id: "plate-02",
    category: "plates",
    name: "Poached Maine Halibut in Broth Emulsion",
    price: "$29",
    simmerHours: "GENTLE POACH",
    description:
      "Line-caught Maine halibut poached at 54°C in our signature consommé, served with sea bean crisp and lemon verbena oil.",
    tastingNotes: ["Flaky Sweet Sea", "Citrus Herb", "Mineral Salt"],
    pairing: "2020 Chablis Premier Cru",
    origin: "Gulf of Maine Sustainable Catch",
    dietary: ["gf", "df"],
  },
  {
    id: "plate-03",
    category: "plates",
    name: "Charred King Oyster Mushroom 'Marrow'",
    price: "$22",
    simmerHours: "ROASTED",
    description:
      "Thick-cut king oyster stems scored and roasted in thyme butter, mimicking the texture and umami of roasted bone marrow.",
    tastingNotes: ["Meat-like Bite", "Caramelized Thyme", "Rich Umami"],
    pairing: "2019 Pinot Noir, Sonoma Coast",
    origin: "Brooklyn Urban Mushroom Farms",
    dietary: ["gf", "veg"],
  },
  {
    id: "bread-01",
    category: "breads",
    name: "48-Hour Fermented Country Sourdough",
    price: "$12",
    simmerHours: "BAKED DAILY",
    description:
      "Baked fresh every afternoon with organic NY state heritage grains. Served warm with cultured cultured Normandy butter and Maldon salt.",
    tastingNotes: ["Deep Crust Char", "Tangy Crumb", "Sweet Cream Butter"],
    pairing: "Ideal companion for every broth bowl",
    origin: "Shepherd's Grain NY",
    dietary: ["veg"],
  },
  {
    id: "bread-02",
    category: "breads",
    name: "Broth-Glazed Brioche Pull-Apart Rolls",
    price: "$14",
    simmerHours: "BAKED DAILY",
    description:
      "Feather-light brioche rolls brushed during baking with our concentrated 6-hour beef glaze and sprinkled with toasted sesame.",
    tastingNotes: ["Savory Sweet Glaze", "Buttery Cloud Crumb", "Nutty Sesame"],
    pairing: "Pairs with The Greene Street Consommé",
    origin: "House Pastry Bakery",
    dietary: [],
  },
  {
    id: "digestif-01",
    category: "digestifs",
    name: "Greene Street Amaro Flight",
    price: "$26",
    simmerHours: "AGED",
    description:
      "A curated trio of alpine and herbal Italian amaros designed to settle the palate after rich bone broth.",
    tastingNotes: ["Gentian Root", "Orange Peel", "Alpine Herbs"],
    pairing: "Served with artisanal dark chocolate wafer",
    origin: "Piedmont & Lombardy, Italy",
    dietary: ["gf", "df", "veg"],
  },
  {
    id: "digestif-02",
    category: "digestifs",
    name: "Ceremonial Wuyi Rock Tea (Gongfu Service)",
    price: "$18",
    simmerHours: "45 SEC STEPPING",
    description:
      "Traditional roasted oolong from the mineral-rich cliffs of Wuyi. Multiple infusions reveal charcoal, honey, and orchid notes.",
    tastingNotes: ["Mineral Cliff", "Roasted Peach", "Warm Spice"],
    pairing: "A restorative digestif ritual",
    origin: "Wuyi Mountains, Harvest 2024",
    dietary: ["gf", "df", "veg"],
  },
];

export const FEATURED_HOTSPOTS: Hotspot[] = [
  {
    id: "hotspot-1",
    number: "01",
    title: "36-Month Dry-Aged Beef & Hen Consommé",
    subtitle: "The 360-Minute Foundation",
    description:
      "Our core broth combines Hudson Valley dry-aged beef marrow bones and pasture-raised hen carcasses. Simmered at 84°C and skimmed 24 times for absolute crystalline transparency.",
    x: 50,
    y: 42,
    notes: "Luminous amber depth with zero cloudiness or excess surface fat.",
    profile: { umami: 98, clarity: 100, aroma: 92, warmth: 95, finish: 96 },
  },
  {
    id: "hotspot-2",
    number: "02",
    title: "Heritage Black Garlic Oil",
    subtitle: "60-Day In-House Fermentation",
    description:
      "Organic garlic heads aged at controlled humidity for 60 days until sweet, balsamic-toned black garlic emerges. Gently pressed into cold-pressed grapeseed oil.",
    x: 32,
    y: 35,
    notes:
      "Adds a delicate mahogany aroma without overpowering the clean beef stock.",
    profile: { umami: 95, clarity: 90, aroma: 98, warmth: 88, finish: 94 },
  },
  {
    id: "hotspot-3",
    number: "03",
    title: "Wild Porcini & Chanterelle Duxelles",
    subtitle: "Foraged Catskills Harvest",
    description:
      "Fine-diced forest mushrooms sautéed slow in brown butter and thyme, rested at the base of the ceramic bowl to slowly infuse the broth as you sip.",
    x: 68,
    y: 52,
    notes: "Grounding earthy notes that unfold toward the bottom of the bowl.",
    profile: { umami: 92, clarity: 85, aroma: 94, warmth: 90, finish: 98 },
  },
  {
    id: "hotspot-4",
    number: "04",
    title: "Hand-Pulled Sourdough Crisp",
    subtitle: "48-Hour Fermented Crust",
    description:
      "Paper-thin slices of our country sourdough, brushed with bone marrow fat and toasted over Japanese Binchotan charcoal for textural contrast.",
    x: 38,
    y: 68,
    notes:
      "Designed for dipping; holds its crunch even after 60 seconds in the broth.",
    profile: { umami: 86, clarity: 95, aroma: 89, warmth: 92, finish: 90 },
  },
  {
    id: "hotspot-5",
    number: "05",
    title: "Shaved Alba White Truffle",
    subtitle: "Seasonal Aromatic Crown",
    description:
      "Shaved tableside with a silver mandoline. The rising 84°C steam lifts the truffle aroma directly toward the guest instantly upon serving.",
    x: 58,
    y: 30,
    notes: "Ephemeral luxury—the scent arrives before the first sip.",
    profile: { umami: 90, clarity: 100, aroma: 100, warmth: 96, finish: 95 },
  },
];

export const PRESS_QUOTES = [
  {
    quote:
      "In a city obsessed with speed, The Soup proves that six hours of quiet simmer can change your entire evening.",
    source: "The New York Times",
    author: "Pete Wells",
    badge: "CRITIC'S PICK 2025",
  },
  {
    quote:
      "A meditative temple of broth in SoHo. The Greene Street Consommé is one of the most memorable bowls in Manhattan.",
    source: "Michelin Guide NYC",
    author: "Inspector Notes",
    badge: "RECOMMENDED RESTAURANT",
  },
  {
    quote:
      "No gimmicks, no tasting menus that drag for four hours—just the purest, most luxurious bone broth ever served in a ceramic bowl.",
    source: "Eater NY",
    author: "Ryan Sutton",
    badge: "BEST NEW RESTAURANT",
  },
];

export const SOURCING_STORIES = [
  {
    title: "Hudson Valley Beef & Pasture Fowl",
    subtitle: "100% Grass-Fed & Ethical Harvest",
    description:
      "We partner directly with small-scale family farms within 90 miles of Manhattan. Every marrow bone comes from older pasture-raised cattle, prized for richer collagen and deeper mineral flavor.",
    distance: "78 Miles North",
    tag: "ETHICAL RANCHING",
  },
  {
    title: "Catskills Artesian Spring Water",
    subtitle: "Unfiltered Natural Aquifer",
    description:
      "Broth is 98% water. We reject municipal tap water in favor of pristine Catskill Mountain artesian spring water delivered in glass carboys twice weekly. Zero chlorine, natural pH 7.4.",
    distance: "112 Miles Upstate",
    tag: "PRISTINE WATER",
  },
  {
    title: "Hand-Thrown SoHo Stoneware",
    subtitle: "Ceramics by Elena Vance",
    description:
      "Every bowl is thrown by hand in Brooklyn using high-fire iron-rich clay. Thick walls retain the 84°C simmer temperature for the full duration of your meal.",
    distance: "6 Miles East",
    tag: "ARTISAN CRAFT",
  },
];

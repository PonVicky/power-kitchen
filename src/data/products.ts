export type ProductCategoryId =
  | 'all'
  | 'display-counters'
  | 'cooking-tandoors'
  | 'prep-machines'
  | 'carts-furniture';

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category: Exclude<ProductCategoryId, 'all'>;
  categoryLabel: string;
  price: string;
  sortPrice: number;
  badge: string;
  description: string;
  image: string;
  images: string[];
  specPrimary: { label: string; value: string };
  specSecondary: { label: string; value: string };
  highlights: { label: string; value: string; accent?: boolean }[];
  overview: string[];
  specs: { label: string; value: string }[];
  features: { title: string; description: string }[];
}

export const PRODUCT_CATEGORIES: { id: ProductCategoryId; label: string }[] = [
  { id: 'all', label: 'All Equipment' },
  { id: 'display-counters', label: 'Display & Bain Marie' },
  { id: 'cooking-tandoors', label: 'Ranges, Tandoors & Ovens' },
  { id: 'prep-machines', label: 'Prep & Automation' },
  { id: 'carts-furniture', label: 'Carts, Racks & Furniture' },
];

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: 'pid-2231728036',
    slug: 'stainless-steel-and-glass-hot-display-counter',
    name: 'Stainless Steel And Glass Hot Display Counter',
    category: 'display-counters',
    categoryLabel: 'Display Counter',
    price: '₹ 85.0 K / Unit',
    sortPrice: 85000,
    badge: 'SS 304 · Glass',
    description:
      'Commercial hot display counter built with Stainless Steel 304 and toughened glass featuring 3 adjustable glass shelves.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/stainless-steel-and-glass-hot-display-counter-8b492t6g.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/stainless-steel-and-glass-hot-display-counter-8b492t6g.jpg',
    ],
    specPrimary: { label: 'Material', value: 'SS 304 & Toughened Glass' },
    specSecondary: { label: 'Shelves', value: '3 Adjustable Glass' },
    highlights: [
      { label: 'Unit Price', value: '₹ 85.0 K / Unit', accent: true },
      { label: 'Material', value: 'SS 304 & Glass' },
      { label: 'Shelves', value: '3 Adjustable' },
      { label: 'Category', value: 'Display Counter' },
    ],
    overview: [
      'Engineered for bakeries, sweet shops, and commercial food courts, the Stainless Steel and Glass Hot Display Counter combines 304 food-grade stainless steel framing with clear toughened glass visibility.',
      'Equipped with three adjustable glass shelves to organize trays cleanly while maintaining uniform serving warmth.',
    ],
    specs: [
      { label: 'Category', value: 'Display Counter' },
      { label: 'Material', value: 'Stainless Steel 304 & Toughened Glass' },
      { label: 'Number Of Shelves', value: '3 Adjustable Glass Shelves' },
      { label: 'Price', value: '₹ 85.0 K / Unit' },
    ],
    features: [
      {
        title: '304 Stainless & Toughened Glass',
        description: 'Corrosion-resistant food-grade steel structure paired with durable toughened glass panels.',
      },
      {
        title: '3 Adjustable Glass Shelves',
        description: 'Flexible shelf spacing accommodates varied tray heights and serving platters.',
      },
    ],
  },
  {
    id: 'pid-2231727891',
    slug: 'rectangular-stainless-steel-display-counter-115-v',
    name: 'Rectangular Stainless Steel Display Counter (115 V)',
    category: 'display-counters',
    categoryLabel: 'Display Counter',
    price: '₹ 65.0 K / Unit',
    sortPrice: 65000,
    badge: '115 V · Glass',
    description:
      'Rectangular commercial display counter with Stainless Steel and toughened glass body and 3 adjustable glass shelves.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/rectangular-stainless-steel-display-counter-115-v-1fwrjtvb.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/rectangular-stainless-steel-display-counter-115-v-1fwrjtvb.jpg',
    ],
    specPrimary: { label: 'Material', value: 'SS & Toughened Glass' },
    specSecondary: { label: 'Shelves', value: '3 Adjustable Glass' },
    highlights: [
      { label: 'Unit Price', value: '₹ 65.0 K / Unit', accent: true },
      { label: 'Voltage', value: '115 V' },
      { label: 'Shelves', value: '3 Adjustable' },
      { label: 'Shape', value: 'Rectangular' },
    ],
    overview: [
      'Designed for neat front-of-house food presentation, this 115 V Rectangular Stainless Steel Display Counter maximizes counter visibility with straight toughened glass.',
      'Three adjustable glass shelves support quick restocking and hygienic cleaning across busy shifts.',
    ],
    specs: [
      { label: 'Category', value: 'Display Counter' },
      { label: 'Material', value: 'Stainless Steel & Toughened Glass' },
      { label: 'Number Of Shelves', value: '3 Adjustable Glass Shelves' },
      { label: 'Price', value: '₹ 65.0 K / Unit' },
    ],
    features: [
      {
        title: 'Clean Rectangular Profile',
        description: 'Straight-edge showcase geometry maximizes interior display space.',
      },
      {
        title: 'Adjustable Interior Tiers',
        description: 'Three glass shelves reposition easily for pastries, snacks, or plated dishes.',
      },
    ],
  },
  {
    id: 'pid-2231727975',
    slug: 'polished-stainless-steel-chaat-display-counter-silver',
    name: 'Polished Stainless Steel Chaat Display Counter (Silver)',
    category: 'display-counters',
    categoryLabel: 'Display Counter',
    price: '₹ 55.0 K / Unit',
    sortPrice: 55000,
    badge: 'Food Grade SS',
    description:
      'Polished food-grade stainless steel chaat and fast food display counter built for live street-food and canteen service.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/polished-stainless-steel-chaat-display-counter-silver-bdupbkq3.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/polished-stainless-steel-chaat-display-counter-silver-bdupbkq3.jpg',
    ],
    specPrimary: { label: 'Material', value: 'Food Grade Stainless Steel' },
    specSecondary: { label: 'Model', value: 'Chaat / Fast Food Counter' },
    highlights: [
      { label: 'Unit Price', value: '₹ 55.0 K / Unit', accent: true },
      { label: 'Material', value: 'Food Grade SS' },
      { label: 'Finish', value: 'Polished Silver' },
      { label: 'Application', value: 'Chaat & Fast Food' },
    ],
    overview: [
      'Built from polished food-grade stainless steel, this Chaat Display Counter gives fast-food outlets, sweet stalls, and catering lines a dedicated prep and serving station.',
      'Smooth welded corners and easy-wipe surfaces support fast turnaround during peak evening crowds.',
    ],
    specs: [
      { label: 'Category', value: 'Display Counter' },
      { label: 'Material', value: 'Food Grade Stainless Steel' },
      { label: 'Product Model', value: 'Chat / Fast Food Display Counter' },
      { label: 'Price', value: '₹ 55.0 K / Unit' },
    ],
    features: [
      {
        title: 'Food-Grade Polished Body',
        description: 'Hygienic silver stainless steel finish built for direct food-service environments.',
      },
      {
        title: 'Live Service Layout',
        description: 'Purpose-built configuration for chaat, snacks, and fast-food counters.',
      },
    ],
  },
  {
    id: 'pid-2231727481',
    slug: 'stainless-steel-sweet-display-counter',
    name: 'Stainless Steel Sweet Display Counter',
    category: 'display-counters',
    categoryLabel: 'Display Counter',
    price: '₹ 11 K - ₹ 12 K / Pc',
    sortPrice: 11500,
    badge: 'Sweet Showcase',
    description:
      'Plain-pattern stainless steel sweet display counter designed for mithai shops, bakeries, and food stalls.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/stainless-steel-sweet-display-counter-t87uftud.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/stainless-steel-sweet-display-counter-t87uftud.jpg',
    ],
    specPrimary: { label: 'Material', value: 'Stainless Steel' },
    specSecondary: { label: 'Pattern', value: 'Plain' },
    highlights: [
      { label: 'Unit Price', value: '₹ 11 K - ₹ 12 K / Pc', accent: true },
      { label: 'Material', value: 'Stainless Steel' },
      { label: 'Pattern', value: 'Plain' },
      { label: 'Category', value: 'Display Counter' },
    ],
    overview: [
      'A practical and durable Stainless Steel Sweet Display Counter crafted for retail sweet shops, tea stalls, and commercial dining counters.',
    ],
    specs: [
      { label: 'Category', value: 'Display Counter' },
      { label: 'Material', value: 'Stainless Steel' },
      { label: 'Pattern', value: 'Plain' },
      { label: 'Price', value: '₹ 11 K - ₹ 12 K / Pc' },
    ],
    features: [
      {
        title: 'Clean Plain Finish',
        description: 'Minimal stainless steel styling fits seamlessly into retail and catering counters.',
      },
      {
        title: 'Compact Counter Footprint',
        description: 'Sized for efficient display without crowding service aisles.',
      },
    ],
  },
  {
    id: 'pid-2231727764',
    slug: 'stainless-steel-square-gas-tandoor-for-commercial',
    name: 'Stainless Steel Square Gas Tandoor For Commercial',
    category: 'cooking-tandoors',
    categoryLabel: 'Tandoor',
    price: '₹ 14.0 K / Pc',
    sortPrice: 14000,
    badge: 'Gas Powered',
    description:
      'Heavy-duty commercial square gas tandoor fabricated in stainless steel for restaurants, dhabas, and catering kitchens.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/stainless-steel-square-gas-tandoor-for-commercial-b6r2b9t2.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/stainless-steel-square-gas-tandoor-for-commercial-b6r2b9t2.jpg',
    ],
    specPrimary: { label: 'Power Source', value: 'Gas' },
    specSecondary: { label: 'Material', value: 'Stainless Steel' },
    highlights: [
      { label: 'Unit Price', value: '₹ 14.0 K / Pc', accent: true },
      { label: 'Power Source', value: 'Gas' },
      { label: 'Material', value: 'Stainless Steel' },
      { label: 'Form', value: 'Square Commercial' },
    ],
    overview: [
      'The Stainless Steel Square Gas Tandoor delivers consistent high-heat output for naan, roti, and tandoori skewers while fitting flush against commercial cooklines.',
    ],
    specs: [
      { label: 'Category', value: 'Tandoor' },
      { label: 'Power Source', value: 'Gas' },
      { label: 'Material', value: 'Stainless Steel' },
      { label: 'Price', value: '₹ 14.0 K / Pc' },
    ],
    features: [
      {
        title: 'Flush Square Body',
        description: 'Integrates neatly alongside commercial gas ranges and prep tables.',
      },
      {
        title: 'Gas-Fired Efficiency',
        description: 'Controlled gas heating reduces smoke and speeds up kitchen prep.',
      },
    ],
  },
  {
    id: 'pid-2231727686',
    slug: 'round-stainless-steel-gas-tandoor-for-commercial-silver',
    name: 'Round Stainless Steel Gas Tandoor For Commercial (Silver)',
    category: 'cooking-tandoors',
    categoryLabel: 'Tandoor',
    price: '₹ 12 K - ₹ 13 K / Pc',
    sortPrice: 12500,
    badge: 'Gas Powered',
    description:
      'Round commercial gas tandoor with silver stainless steel exterior for high-volume tandoori and flatbread cooking.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/round-stainless-steel-gas-tandoor-for-commercial-silver-3no6xqvt.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/round-stainless-steel-gas-tandoor-for-commercial-silver-3no6xqvt.jpg',
    ],
    specPrimary: { label: 'Power Source', value: 'Gas' },
    specSecondary: { label: 'Material', value: 'Stainless Steel' },
    highlights: [
      { label: 'Unit Price', value: '₹ 12 K - ₹ 13 K / Pc', accent: true },
      { label: 'Power Source', value: 'Gas' },
      { label: 'Material', value: 'Stainless Steel' },
      { label: 'Form', value: 'Round Silver' },
    ],
    overview: [
      'A classic cylindrical commercial gas tandoor encased in silver stainless steel for clean heat retention and easy exterior wipe-downs.',
    ],
    specs: [
      { label: 'Category', value: 'Tandoor' },
      { label: 'Power Source', value: 'Gas' },
      { label: 'Material', value: 'Stainless Steel' },
      { label: 'Price', value: '₹ 12 K - ₹ 13 K / Pc' },
    ],
    features: [
      {
        title: 'Cylindrical Heat Distribution',
        description: 'Round drum design promotes even radiant heat across the inner wall.',
      },
      {
        title: 'Stainless Outer Cladding',
        description: 'Rust-resistant silver stainless steel shell suited for outdoor and indoor kitchens.',
      },
    ],
  },
  {
    id: 'pid-2231727376',
    slug: 'manual-ignition-single-burner-gas-stove-silver',
    name: 'Manual Ignition Single Burner Gas Stove (Silver)',
    category: 'cooking-tandoors',
    categoryLabel: 'Gas Stove',
    price: '₹ 750 - ₹ 850 / Pc',
    sortPrice: 800,
    badge: 'Single Burner',
    description:
      'Compact stainless steel single-burner gas stove with manual ignition in silver finish for stalls and auxiliary prep.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/manual-ignition-single-burner-gas-stove-silver-6tibo7fa.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/manual-ignition-single-burner-gas-stove-silver-6tibo7fa.jpg',
    ],
    specPrimary: { label: 'Body Material', value: 'Stainless Steel' },
    specSecondary: { label: 'Color', value: 'Silver' },
    highlights: [
      { label: 'Unit Price', value: '₹ 750 - ₹ 850 / Pc', accent: true },
      { label: 'Body Material', value: 'Stainless Steel' },
      { label: 'Ignition', value: 'Manual' },
      { label: 'Color', value: 'Silver' },
    ],
    overview: [
      'Dependable single-burner stainless steel gas stove built for food stalls, catering setups, and everyday cooking stations.',
    ],
    specs: [
      { label: 'Category', value: 'Gas Stove' },
      { label: 'Body Material', value: 'Stainless Steel' },
      { label: 'Color', value: 'Silver' },
      { label: 'Price', value: '₹ 750 - ₹ 850 / Pc' },
    ],
    features: [
      {
        title: 'Stainless Steel Body',
        description: 'Durable silver frame resists spills and simplifies cleaning.',
      },
      {
        title: 'Portable Single Burner',
        description: 'Lightweight footprint ideal for auxiliary cooking and outdoor catering.',
      },
    ],
  },
  {
    id: 'pid-2231727423',
    slug: 'polished-two-burner-gas-stove-silver-and-black',
    name: 'Polished Two Burner Gas Stove (Silver And Black)',
    category: 'cooking-tandoors',
    categoryLabel: 'Gas Stove',
    price: '₹ 500 - ₹ 850 / Pc',
    sortPrice: 675,
    badge: 'Two Burner',
    description:
      'Polished stainless steel two-burner gas stove in silver and black finish for versatile dual-pot cooking.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/polished-two-burner-gas-stove-silver-and-black-v4g42pg1.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/polished-two-burner-gas-stove-silver-and-black-v4g42pg1.jpg',
    ],
    specPrimary: { label: 'Body Material', value: 'Stainless Steel' },
    specSecondary: { label: 'Color', value: 'Silver And Black' },
    highlights: [
      { label: 'Unit Price', value: '₹ 500 - ₹ 850 / Pc', accent: true },
      { label: 'Body Material', value: 'Stainless Steel' },
      { label: 'Burners', value: 'Two Burner' },
      { label: 'Color', value: 'Silver & Black' },
    ],
    overview: [
      'Compact two-burner gas stove with a polished stainless steel body and dual burner controls for fast prep.',
    ],
    specs: [
      { label: 'Category', value: 'Gas Stove' },
      { label: 'Body Material', value: 'Stainless Steel' },
      { label: 'Color', value: 'Silver And Black' },
      { label: 'Price', value: '₹ 500 - ₹ 850 / Pc' },
    ],
    features: [
      {
        title: 'Dual Burner Layout',
        description: 'Simultaneous simmer and boil operation on a compact countertop frame.',
      },
      {
        title: 'Polished Stainless Body',
        description: 'Easy-clean silver stainless top paired with sturdy black pan supports.',
      },
    ],
  },
  {
    id: 'pid-2231986929',
    slug: 'food-stalls',
    name: 'Food Stalls',
    category: 'carts-furniture',
    categoryLabel: 'Food Cart',
    price: '₹ 32.0 K / Unit',
    sortPrice: 32000,
    badge: 'Jindal SS (JSL)',
    description:
      'Custom-fabricated Jindal Stainless Steel (JSL) fast food stall with two upper display shelves, flat worktop, dual utility bowls, and enclosed base cabinets.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/mtc1odmxnjg4mq-1758316881-zi2vzyrc.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/mtc1odmxnjg4mq-1758316881-zi2vzyrc.jpg',
    ],
    specPrimary: { label: 'Material', value: 'Jindal Stainless Steel (JSL)' },
    specSecondary: { label: 'Power', value: 'Does Not Apply' },
    highlights: [
      { label: 'Unit Price', value: '₹ 32.0 K / Unit', accent: true },
      { label: 'Material', value: 'Jindal SS (JSL)' },
      { label: 'Category', value: 'Food Cart' },
      { label: 'Storage', value: 'Cabinets & Shelves' },
    ],
    overview: [
      'Power Kitchen Equipments fabricates custom Food Stalls using genuine Jindal Stainless Steel (JSL), featuring dual upper display shelves, a wide prep counter, two inset utility bowls, and enclosed lower storage doors with a drawer.',
      'Ideal for fast-food vendors, tea/coffee kiosks, chaat counters, and street-food outlets.',
    ],
    specs: [
      { label: 'Category', value: 'Food Cart' },
      { label: 'Material', value: 'Jindal Stainless Steel (JSL)' },
      { label: 'Power Consumption', value: 'Does Not Apply' },
      { label: 'Price', value: '₹ 32.0 K / Unit' },
    ],
    features: [
      {
        title: 'Jindal Stainless Steel Construction',
        description: 'Heavy-gauge JSL steel body stands up to outdoor and daily commercial service.',
      },
      {
        title: 'Shelves, Bowls & Base Storage',
        description: 'Two overhead tiers, side condiment bowls, drawer, and enclosed cabinets keep service organized.',
      },
    ],
  },
  {
    id: 'pid-2231727619',
    slug: '5-hp-stainless-steel-chapati-making-machine',
    name: '5 HP Stainless Steel Chapati Making Machine',
    category: 'prep-machines',
    categoryLabel: 'Chapati Making Machine',
    price: '₹ 2.85 L - ₹ 2.87 L / Unit',
    sortPrice: 286000,
    badge: 'Automatic · 5 HP',
    description:
      'Automatic 5 HP stainless steel chapati making machine engineered for high-volume canteens, hostels, and industrial kitchens.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/5-hp-stainless-steel-chapati-making-machine-n5ahl1fs.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/5-hp-stainless-steel-chapati-making-machine-n5ahl1fs.jpg',
    ],
    specPrimary: { label: 'Automation Grade', value: 'Automatic' },
    specSecondary: { label: 'LPG Usage', value: '0.5 Kg/hr' },
    highlights: [
      { label: 'Unit Price', value: '₹ 2.85 L - ₹ 2.87 L', accent: true },
      { label: 'Automation', value: 'Automatic' },
      { label: 'LPG Consumption', value: '0.5 Kg/hr' },
      { label: 'Drive', value: '5 HP Stainless' },
    ],
    overview: [
      'Built for institutions, hospitals, and large-scale catering commissaries, this Automatic 5 HP Chapati Making Machine automates pressing and roasting with minimal LPG consumption (0.5 Kg/hr).',
    ],
    specs: [
      { label: 'Category', value: 'Chapati Making Machine' },
      { label: 'Automation Grade', value: 'Automatic' },
      { label: 'LPG Consumption', value: '0.5 Kg/hr' },
      { label: 'Price', value: '₹ 2.85 L - ₹ 2.87 L / Unit' },
    ],
    features: [
      {
        title: 'Fully Automatic Operation',
        description: 'Consistent chapati thickness and roasting throughput with reduced manual labor.',
      },
      {
        title: 'Low Fuel Consumption',
        description: 'Efficient 0.5 Kg/hr LPG burn rate lowers daily operating expenses.',
      },
    ],
  },
  {
    id: 'pid-2231986925',
    slug: 'food-display',
    name: 'Food Display',
    category: 'display-counters',
    categoryLabel: 'Food Display Rack',
    price: '₹ 300 / Unit',
    sortPrice: 300,
    badge: 'Model FD-5000',
    description:
      'Stainless steel fast-food service & display counter (Model FD-5000) featuring 5 top pan slots, 5 round serving wells, and a gas-controlled fryer/tawa bay.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/mtc1odmxnju2mg-1758316562-6o4kv35p.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/mtc1odmxnju2mg-1758316562-6o4kv35p.jpg',
    ],
    specPrimary: { label: 'Material', value: 'Stainless Steel' },
    specSecondary: { label: 'Model', value: 'FD-5000' },
    highlights: [
      { label: 'Unit Price', value: '₹ 300 / Unit', accent: true },
      { label: 'Material', value: 'Stainless Steel' },
      { label: 'Product Model', value: 'FD-5000' },
      { label: 'Layout', value: '5 Pans + Burner Bay' },
    ],
    overview: [
      'Model FD-5000 stainless steel food display and fast-food service counter configured with an upper tray rack for 5 rectangular service pans, 5 round recessed container wells, and a dedicated cooking/frying pit with front gas valve control.',
    ],
    specs: [
      { label: 'Category', value: 'Food Display Rack' },
      { label: 'Material', value: 'Stainless Steel' },
      { label: 'Product Model', value: 'Fd-5000' },
      { label: 'Price', value: '₹ 300 / Unit' },
    ],
    features: [
      {
        title: 'Multi-Well Service Deck',
        description: 'Combines 5 upper GN-style tray slots with 5 recessed circular container cutouts.',
      },
      {
        title: 'Integrated Cooking Pit',
        description: 'Recessed rectangular heating bay with front gas control knob for live hot snacks.',
      },
    ],
  },
  {
    id: 'pid-2231728401',
    slug: 'acrylic-catering-display-counter-white',
    name: 'Acrylic Catering Display Counter (White)',
    category: 'display-counters',
    categoryLabel: 'Catering Counter',
    price: '₹ 32 K - ₹ 35 K / Pc',
    sortPrice: 33500,
    badge: 'White Acrylic',
    description:
      'Clean white acrylic catering display counter engineered for banquets, wedding buffets, and outdoor catering events.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/acrylic-catering-display-counter-white-mbm0cshi.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/acrylic-catering-display-counter-white-mbm0cshi.jpg',
    ],
    specPrimary: { label: 'Color', value: 'White' },
    specSecondary: { label: 'Material', value: 'Acrylic' },
    highlights: [
      { label: 'Unit Price', value: '₹ 32 K - ₹ 35 K / Pc', accent: true },
      { label: 'Color', value: 'White' },
      { label: 'Material', value: 'Acrylic' },
      { label: 'Category', value: 'Catering Counter' },
    ],
    overview: [
      'Designed for event caterers and banquet halls, this white acrylic catering counter presents food stations cleanly with lightweight portability.',
    ],
    specs: [
      { label: 'Category', value: 'Catering Counter' },
      { label: 'Color', value: 'White' },
      { label: 'Material', value: 'Acrylic' },
      { label: 'Price', value: '₹ 32 K - ₹ 35 K / Pc' },
    ],
    features: [
      {
        title: 'Modern White Acrylic Front',
        description: 'Elevates buffet and wedding catering presentation.',
      },
      {
        title: 'Event-Ready Construction',
        description: 'Built for repeated transport and quick setup at catering venues.',
      },
    ],
  },
  {
    id: 'pid-2231728059',
    slug: 'stainless-steel-four-shelves-storage-rack-for-kitchen',
    name: 'Stainless Steel Four Shelves Storage Rack For Kitchen',
    category: 'carts-furniture',
    categoryLabel: 'Storage Rack',
    price: '₹ 18.5 K / Unit',
    sortPrice: 18500,
    badge: 'SS 202 / 304',
    description:
      'Rectangular 4-tier commercial kitchen storage rack built from heavy-duty Stainless Steel 202/304.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/stainless-steel-four-shelves-storage-rack-for-kitchen-h0r63fkm.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/stainless-steel-four-shelves-storage-rack-for-kitchen-h0r63fkm.jpg',
    ],
    specPrimary: { label: 'Shape', value: 'Rectangular' },
    specSecondary: { label: 'Material', value: 'Heavy Duty SS 202/304' },
    highlights: [
      { label: 'Unit Price', value: '₹ 18.5 K / Unit', accent: true },
      { label: 'Shape', value: 'Rectangular' },
      { label: 'Material', value: 'SS 202 / 304' },
      { label: 'Tiers', value: '4 Shelves' },
    ],
    overview: [
      'Heavy-duty four-shelf kitchen rack for dry stores, utensils, and GN pan organization in commercial kitchens and cold rooms.',
    ],
    specs: [
      { label: 'Category', value: 'Storage Rack' },
      { label: 'Shape', value: 'Rectangular' },
      { label: 'Material', value: 'Heavy Duty Stainless Steel 202/304' },
      { label: 'Price', value: '₹ 18.5 K / Unit' },
    ],
    features: [
      {
        title: 'Four Heavy-Duty Tiers',
        description: 'Supports bulk ingredient containers, cookware, and commercial supplies.',
      },
      {
        title: '202/304 Stainless Steel',
        description: 'Corrosion-resistant frame suited for humid wash-up and pantry zones.',
      },
    ],
  },
  {
    id: 'pid-2231727842',
    slug: 'rectangle-stainless-steel-platform-trolley-for-commercial-silver',
    name: 'Rectangle Stainless Steel Platform Trolley For Commercial (Silver)',
    category: 'carts-furniture',
    categoryLabel: 'Platform Trolley',
    price: '₹ 7.2 K / Pc',
    sortPrice: 7200,
    badge: '300 Kg Load',
    description:
      'Silver rectangular stainless steel commercial platform trolley rated for 300 Kg heavy material transport.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/rectangle-stainless-steel-platform-trolley-for-commercial-silver-e7w7jz8j.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/rectangle-stainless-steel-platform-trolley-for-commercial-silver-e7w7jz8j.jpg',
    ],
    specPrimary: { label: 'Color', value: 'Silver' },
    specSecondary: { label: 'Load Capacity', value: '300 Kg' },
    highlights: [
      { label: 'Unit Price', value: '₹ 7.2 K / Pc', accent: true },
      { label: 'Load Capacity', value: '300 Kg' },
      { label: 'Color', value: 'Silver' },
      { label: 'Category', value: 'Platform Trolley' },
    ],
    overview: [
      'Built for transporting heavy rice sacks, gas cylinders, and bulk crates across commercial kitchens, hotels, and warehouses.',
    ],
    specs: [
      { label: 'Category', value: 'Platform Trolley' },
      { label: 'Color', value: 'Silver' },
      { label: 'Load Capacity', value: '300 Kg' },
      { label: 'Price', value: '₹ 7.2 K / Pc' },
    ],
    features: [
      {
        title: '300 Kg Rated Deck',
        description: 'Reinforced stainless platform handles heavy bulk kitchen deliveries.',
      },
      {
        title: 'Smooth Mobility',
        description: 'Ergonomic push handle and heavy-duty casters for tight corridors.',
      },
    ],
  },
  {
    id: 'pid-2231738908',
    slug: 'bakery-display',
    name: 'Bakery Display',
    category: 'display-counters',
    categoryLabel: 'Bakery Display Counter',
    price: '₹ 48.0 K / Pc',
    sortPrice: 48000,
    badge: 'SS 304 · 3-Tier Glass',
    description:
      '3-tier glass and Stainless Steel 304 bakery display counter with curved upper glass and louvered stainless base, shown in our showroom.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/mtc1ntyxnjmynq-1755616325-norn05t6.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/mtc1ntyxnjmynq-1755616325-norn05t6.jpg',
    ],
    specPrimary: { label: 'Material', value: 'Stainless Steel 304' },
    specSecondary: { label: 'Color', value: 'Silver, White, Dark Grey' },
    highlights: [
      { label: 'Unit Price', value: '₹ 48.0 K / Pc', accent: true },
      { label: 'Material', value: 'Stainless Steel 304' },
      { label: 'Finishes', value: 'Silver / White / Grey' },
      { label: 'Display', value: '3-Tier Glass' },
    ],
    overview: [
      'Crafted with Stainless Steel 304 and clear multi-tier glass panels, our Bakery Display counter features a curved glass top, three interior display shelves, and a ventilated stainless base.',
    ],
    specs: [
      { label: 'Category', value: 'Bakery Display Counter' },
      { label: 'Color', value: 'Silver, Transparent, White, Dark Grey' },
      { label: 'Material', value: 'Stainless Steel 304' },
      { label: 'Price', value: '₹ 48.0 K / Pc' },
    ],
    features: [
      {
        title: '3-Tier Glass & Curved Top',
        description: 'Maximizes cake, pastry, and snack visibility from customer eye level.',
      },
      {
        title: 'SS 304 Louvered Base',
        description: 'Ventilated stainless steel base panel built for long-term commercial bakery duty.',
      },
    ],
  },
  {
    id: 'pid-2231728487',
    slug: 'plain-transparent-glass-display-counter',
    name: 'Plain Transparent Glass Display Counter',
    category: 'display-counters',
    categoryLabel: 'Glass Display Counter',
    price: '₹ 20 K - ₹ 25 K / Pc',
    sortPrice: 22500,
    badge: 'Transparent Glass',
    description:
      'Transparent and white glass display counter offering unobstructed visibility for bakeries, snack bars, and shops.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/plain-transparent-glass-display-counter-e4jmit7k.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/plain-transparent-glass-display-counter-e4jmit7k.jpg',
    ],
    specPrimary: { label: 'Material', value: 'Glass' },
    specSecondary: { label: 'Color', value: 'Transparent And White' },
    highlights: [
      { label: 'Unit Price', value: '₹ 20 K - ₹ 25 K / Pc', accent: true },
      { label: 'Material', value: 'Glass' },
      { label: 'Color', value: 'Transparent & White' },
      { label: 'Category', value: 'Glass Display' },
    ],
    overview: [
      'Clean transparent glass display counter with white accents for crisp front-counter merchandising.',
    ],
    specs: [
      { label: 'Category', value: 'Glass Display Counter' },
      { label: 'Material', value: 'Glass' },
      { label: 'Color', value: 'Transparent And White' },
      { label: 'Price', value: '₹ 20 K - ₹ 25 K / Pc' },
    ],
    features: [
      {
        title: 'Full Front Visibility',
        description: 'Clear glass panels highlight displayed snacks and baked goods.',
      },
      {
        title: 'Clean White Trim',
        description: 'Neutral finish blends easily with retail interiors.',
      },
    ],
  },
  {
    id: 'pid-2231986927',
    slug: 'canteen-kitchen-equipments',
    name: 'Canteen Kitchen Equipments (4-Burner Gas Range)',
    category: 'cooking-tandoors',
    categoryLabel: 'Kitchen Equipment',
    price: '₹ 9.5 K / Unit',
    sortPrice: 9500,
    badge: '4-Burner Gas',
    description:
      'Heavy-duty 4-burner stainless steel commercial gas range with cast-iron pan grates and individual front burner controls for canteens and messes.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/mtc1odmxnjc4nq-1758316785-tpuzqm9r.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/mtc1odmxnjc4nq-1758316785-tpuzqm9r.jpg',
    ],
    specPrimary: { label: 'Net Weight', value: '18 Kg (approx)' },
    specSecondary: { label: 'Burners', value: '4 Open Cast Grates' },
    highlights: [
      { label: 'Unit Price', value: '₹ 9.5 K / Unit', accent: true },
      { label: 'Net Weight', value: '18 Kg (approx)' },
      { label: 'Configuration', value: '4-Burner Gas' },
      { label: 'Support', value: '24/7 Care' },
    ],
    overview: [
      'Compact 4-burner stainless steel commercial gas range fabricated in our Madurai workshop, equipped with four heavy cast-iron pan supports and individual front control knobs for high-volume canteen cooking.',
    ],
    specs: [
      { label: 'Category', value: 'Kitchen Equipment' },
      { label: 'Net Weight / Content', value: '18 Kg (approx)' },
      { label: 'Customer Care Support', value: '24/7' },
      { label: 'Price', value: '₹ 9.5 K / Unit' },
    ],
    features: [
      {
        title: '4 Heavy Cast-Iron Grates',
        description: 'Square stainless steel deck supports four full-size commercial pots simultaneously.',
      },
      {
        title: 'Dedicated Service Support',
        description: 'Backed by responsive customer care from our Pasumalai, Madurai workshop.',
      },
    ],
  },
  {
    id: 'pid-2231727591',
    slug: 'stainless-steel-vegetable-cutting-machine-for-commercial',
    name: 'Stainless Steel Vegetable Cutting Machine For Commercial',
    category: 'prep-machines',
    categoryLabel: 'Vegetable Cutting Machine',
    price: '₹ 25.5 K - ₹ 28.5 K / Unit',
    sortPrice: 27000,
    badge: 'High Prep Speed',
    description:
      'Commercial stainless steel vegetable cutting machine for rapid slicing, dicing, and prep in hotels and catering kitchens.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/stainless-steel-vegetable-cutting-machine-for-commercial-i6nub3m8.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/stainless-steel-vegetable-cutting-machine-for-commercial-i6nub3m8.jpg',
    ],
    specPrimary: { label: 'Material', value: 'Stainless Steel' },
    specSecondary: { label: 'Type', value: 'Vegetable Cutting Machine' },
    highlights: [
      { label: 'Unit Price', value: '₹ 25.5 K - ₹ 28.5 K', accent: true },
      { label: 'Material', value: 'Stainless Steel' },
      { label: 'Type', value: 'Vegetable Cutter' },
      { label: 'Use Case', value: 'Commercial Prep' },
    ],
    overview: [
      'Accelerates bulk vegetable preparation with consistent cut uniformity in restaurants, hostels, and catering commissaries.',
    ],
    specs: [
      { label: 'Category', value: 'Vegetable Cutting Machine' },
      { label: 'Material', value: 'Stainless Steel' },
      { label: 'Type', value: 'Vegetable Cutting Machine' },
      { label: 'Price', value: '₹ 25.5 K - ₹ 28.5 K / Unit' },
    ],
    features: [
      {
        title: 'Hygienic Stainless Housing',
        description: 'Food-contact stainless steel chamber cleans quickly between batches.',
      },
      {
        title: 'Commercial Output',
        description: 'Reduces manual prep hours during peak banquet and lunch prep.',
      },
    ],
  },
  {
    id: 'pid-2231727638',
    slug: 'stainless-steel-hand-mixer-for-kitchen',
    name: 'Stainless Steel Hand Mixer For Kitchen',
    category: 'prep-machines',
    categoryLabel: 'Blender',
    price: '₹ 260 - ₹ 300 / Pc',
    sortPrice: 280,
    badge: 'SS Blade',
    description:
      'Silver stainless steel kitchen hand mixer with durable stainless steel blades for whipping and blending.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/stainless-steel-hand-mixer-for-kitchen-4jm03o26.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/stainless-steel-hand-mixer-for-kitchen-4jm03o26.jpg',
    ],
    specPrimary: { label: 'Color', value: 'Silver' },
    specSecondary: { label: 'Blade Material', value: 'Stainless Steel' },
    highlights: [
      { label: 'Unit Price', value: '₹ 260 - ₹ 300 / Pc', accent: true },
      { label: 'Color', value: 'Silver' },
      { label: 'Blade Material', value: 'Stainless Steel' },
      { label: 'Category', value: 'Blender / Mixer' },
    ],
    overview: [
      'Lightweight stainless steel hand mixer with corrosion-resistant blades for everyday kitchen blending and whipping.',
    ],
    specs: [
      { label: 'Category', value: 'Blender' },
      { label: 'Color', value: 'Silver' },
      { label: 'Blade Material', value: 'Stainless Steel' },
      { label: 'Price', value: '₹ 260 - ₹ 300 / Pc' },
    ],
    features: [
      {
        title: 'Stainless Steel Blades',
        description: 'Long-wearing blades handle batters, lassi, and light emulsions.',
      },
      {
        title: 'Compact Silver Body',
        description: 'Easy to store and handle across prep stations.',
      },
    ],
  },
  {
    id: 'pid-2231727733',
    slug: 'rectangle-stainless-steel-commercial-bakery-oven-3-deck',
    name: 'Rectangle Stainless Steel Commercial Bakery Oven 3 Deck',
    category: 'cooking-tandoors',
    categoryLabel: 'Bakery Oven',
    price: '₹ 30 K - ₹ 60 K / Pc',
    sortPrice: 45000,
    badge: '3-Deck · Electric',
    description:
      '3-deck rectangular stainless steel electric commercial bakery oven for high-output bread, bun, and pastry baking.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/rectangle-stainless-steel-commercial-bakery-oven-3-deck-ppo4us9v.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/rectangle-stainless-steel-commercial-bakery-oven-3-deck-ppo4us9v.jpg',
    ],
    specPrimary: { label: 'Material', value: 'Stainless Steel' },
    specSecondary: { label: 'Power Source', value: 'Electric' },
    highlights: [
      { label: 'Unit Price', value: '₹ 30 K - ₹ 60 K / Pc', accent: true },
      { label: 'Material', value: 'Stainless Steel' },
      { label: 'Power Source', value: 'Electric' },
      { label: 'Configuration', value: '3 Deck' },
    ],
    overview: [
      'Three independent baking decks allow commercial bakeries to bake breads, cakes, and savories simultaneously with precise electric heat control.',
    ],
    specs: [
      { label: 'Category', value: 'Bakery Oven' },
      { label: 'Material', value: 'Stainless Steel' },
      { label: 'Power Source', value: 'Electric' },
      { label: 'Price', value: '₹ 30 K - ₹ 60 K / Pc' },
    ],
    features: [
      {
        title: 'Triple-Deck Capacity',
        description: 'Vertical 3-deck stack maximizes output per square foot of bakery floor space.',
      },
      {
        title: 'Electric Thermal Control',
        description: 'Even top and bottom heating for consistent golden crusts.',
      },
    ],
  },
  {
    id: 'pid-2231986926',
    slug: 'hotel-kitchen-equipments',
    name: 'Hotel Kitchen Equipments (2-Burner Range with Overshelf)',
    category: 'cooking-tandoors',
    categoryLabel: 'Cooking Equipment',
    price: '₹ 18.5 K / Unit',
    sortPrice: 18500,
    badge: 'Jindal SS (JSL)',
    description:
      '2-burner Jindal Stainless Steel (JSL) commercial cooking range featuring a double-tier overhead pot/plate rack and adjustable bullet feet.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/mtc1odmxnjy4mq-1758316681-94n6l31d.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/mtc1odmxnjy4mq-1758316681-94n6l31d.jpg',
    ],
    specPrimary: { label: 'Color', value: 'Silver' },
    specSecondary: { label: 'Material', value: 'Jindal Stainless Steel (JSL)' },
    highlights: [
      { label: 'Unit Price', value: '₹ 18.5 K / Unit', accent: true },
      { label: 'Material', value: 'Jindal SS (JSL)' },
      { label: 'Burners', value: '2 Burner + Overshelf' },
      { label: 'Color', value: 'Silver' },
    ],
    overview: [
      'Custom-fabricated in Jindal Stainless Steel (JSL) for commercial hotel cooklines, combining a 2-burner open cooking range with an integrated two-tier overhead storage rack and adjustable leveling feet.',
    ],
    specs: [
      { label: 'Category', value: 'Cooking Equipment' },
      { label: 'Color', value: 'Silver' },
      { label: 'Material', value: 'Jindal Stainless Steel (JSL)' },
      { label: 'Price', value: '₹ 18.5 K / Unit' },
    ],
    features: [
      {
        title: 'Integrated Double Overshelf',
        description: 'Keeps pans, plates, and prep bowls organized directly above the cookline.',
      },
      {
        title: 'Jindal Stainless Alloy',
        description: 'Genuine JSL stainless steel frame built for continuous restaurant service.',
      },
    ],
  },
  {
    id: 'pid-2231728191',
    slug: 'stainless-steel-dining-table-silver',
    name: 'Stainless Steel Dining Table (Silver)',
    category: 'carts-furniture',
    categoryLabel: 'Dining Table',
    price: '₹ 12.5 K / Unit',
    sortPrice: 12500,
    badge: 'Satin / Mirror Finish',
    description:
      'Silver commercial stainless steel dining table with satin/mirror finish for canteens, hostels, and quick-service dining.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/stainless-steel-dining-table-silver-ejxfe0a6.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/stainless-steel-dining-table-silver-ejxfe0a6.jpg',
    ],
    specPrimary: { label: 'Type', value: 'Dining Table' },
    specSecondary: { label: 'Finish', value: 'Satin / Mirror Finish' },
    highlights: [
      { label: 'Unit Price', value: '₹ 12.5 K / Unit', accent: true },
      { label: 'Type', value: 'Dining Table' },
      { label: 'Finish', value: 'Satin / Mirror' },
      { label: 'Color', value: 'Silver' },
    ],
    overview: [
      'Hygienic, heavy-duty stainless steel dining table designed for high-traffic corporate canteens, mess halls, and fast-food restaurants.',
    ],
    specs: [
      { label: 'Category', value: 'Dining Table' },
      { label: 'Type', value: 'Dining Table' },
      { label: 'Finish', value: 'Satin / Mirror Finish' },
      { label: 'Price', value: '₹ 12.5 K / Unit' },
    ],
    features: [
      {
        title: 'Satin / Mirror Finish',
        description: 'Smooth brushed or mirror-polished tabletop wipes clean in seconds.',
      },
      {
        title: 'Heavy-Traffic Canteen Build',
        description: 'Sturdy tubular stainless legs handle daily institutional dining use.',
      },
    ],
  },
  {
    id: 'pid-2231727716',
    slug: 'stainless-steel-2-burner-cooking-range',
    name: 'Stainless Steel 2 Burner Cooking Range',
    category: 'cooking-tandoors',
    categoryLabel: 'Cooking Range',
    price: '₹ 16.5 K / Pc',
    sortPrice: 16500,
    badge: '2-Burner Range',
    description:
      'Commercial stainless steel 2-burner cooking range with full stainless finish and heavy-duty pan supports.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/stainless-steel-2-burner-cooking-range-tw8qyzjl.png',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/stainless-steel-2-burner-cooking-range-tw8qyzjl.png',
    ],
    specPrimary: { label: 'Material', value: 'Stainless Steel' },
    specSecondary: { label: 'Finish', value: 'Stainless Steel' },
    highlights: [
      { label: 'Unit Price', value: '₹ 16.5 K / Pc', accent: true },
      { label: 'Material', value: 'Stainless Steel' },
      { label: 'Finish', value: 'Stainless Steel' },
      { label: 'Burners', value: '2 Burner' },
    ],
    overview: [
      'A workhorse 2-burner commercial cooking range constructed with stainless steel framing and lower undershelf storage for restaurant lines.',
    ],
    specs: [
      { label: 'Category', value: 'Cooking Range' },
      { label: 'Material', value: 'Stainless Steel' },
      { label: 'Finish', value: 'Stainless Steel' },
      { label: 'Price', value: '₹ 16.5 K / Pc' },
    ],
    features: [
      {
        title: 'Heavy Pan Support Grates',
        description: 'Rated for large stockpots, kadhais, and commercial cookware.',
      },
      {
        title: 'Undershelf Storage',
        description: 'Integrated lower stainless shelf keeps pots within immediate reach.',
      },
    ],
  },
  {
    id: 'pid-2231727466',
    slug: 'rectangle-stainless-steel-serving-tray',
    name: 'Rectangle Stainless Steel Serving Tray',
    category: 'carts-furniture',
    categoryLabel: 'Serving Tray',
    price: '₹ 1.2 K - ₹ 1.5 K / Pc',
    sortPrice: 1350,
    badge: 'Silver SS',
    description:
      'Rectangular silver stainless steel serving tray built for commercial catering, hotels, and counter service.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/rectangle-stainless-steel-serving-tray-s1iz7duo.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/rectangle-stainless-steel-serving-tray-s1iz7duo.jpg',
    ],
    specPrimary: { label: 'Color', value: 'Silver' },
    specSecondary: { label: 'Material', value: 'Stainless Steel' },
    highlights: [
      { label: 'Unit Price', value: '₹ 1.2 K - ₹ 1.5 K / Pc', accent: true },
      { label: 'Color', value: 'Silver' },
      { label: 'Material', value: 'Stainless Steel' },
      { label: 'Shape', value: 'Rectangle' },
    ],
    overview: [
      'Durable rectangular stainless steel serving tray designed for banquet service, sweet counters, and dining halls.',
    ],
    specs: [
      { label: 'Category', value: 'Serving Tray' },
      { label: 'Color', value: 'Silver' },
      { label: 'Material', value: 'Stainless Steel' },
      { label: 'Price', value: '₹ 1.2 K - ₹ 1.5 K / Pc' },
    ],
    features: [
      {
        title: 'Stackable Rectangular Form',
        description: 'Nests neatly on dish racks and catering trolleys.',
      },
      {
        title: 'Rust-Free Stainless Steel',
        description: 'Built for repeated commercial dishwashing cycles.',
      },
    ],
  },
  {
    id: 'pid-2231727501',
    slug: 'rectangle-multipurpose-storage-rack-for-home',
    name: 'Rectangle Multipurpose Storage Rack For Home',
    category: 'carts-furniture',
    categoryLabel: 'Home Storage Racks',
    price: '₹ 2.2 K - ₹ 2.5 K / Pc',
    sortPrice: 2350,
    badge: 'Mild Steel',
    description:
      'Rectangular multipurpose mild steel storage rack suitable for pantry, utility, and light commercial organization.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/rectangle-multipurpose-storage-rack-for-home-rvxnasex.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/rectangle-multipurpose-storage-rack-for-home-rvxnasex.jpg',
    ],
    specPrimary: { label: 'Shape', value: 'Rectangle' },
    specSecondary: { label: 'Material', value: 'Mild Steel' },
    highlights: [
      { label: 'Unit Price', value: '₹ 2.2 K - ₹ 2.5 K / Pc', accent: true },
      { label: 'Shape', value: 'Rectangle' },
      { label: 'Material', value: 'Mild Steel' },
      { label: 'Category', value: 'Storage Rack' },
    ],
    overview: [
      'Compact rectangular multipurpose rack constructed from mild steel for tidy storage in homes, offices, and small utility rooms.',
    ],
    specs: [
      { label: 'Category', value: 'Home Storage Racks' },
      { label: 'Shape', value: 'Rectangle' },
      { label: 'Material', value: 'Mild Steel' },
      { label: 'Price', value: '₹ 2.2 K - ₹ 2.5 K / Pc' },
    ],
    features: [
      {
        title: 'Space-Saving Footprint',
        description: 'Fits easily in corners, pantries, and utility areas.',
      },
      {
        title: 'Sturdy Mild Steel Frame',
        description: 'Reliable shelf stability for jars, boxes, and appliances.',
      },
    ],
  },
  {
    id: 'pid-2231727391',
    slug: 'rectangle-stainless-steel-bain-marie-for-canteen-kitchen',
    name: 'Rectangle Stainless Steel Bain Marie For Canteen Kitchen',
    category: 'display-counters',
    categoryLabel: 'Bain Marie',
    price: '₹ 12 K - ₹ 15 K / Pc',
    sortPrice: 13500,
    badge: 'Canteen Hot Line',
    description:
      'Rectangular silver stainless steel Bain Marie hot food serving counter engineered for canteens and buffet lines.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/rectangle-stainless-steel-bain-marie-for-canteen-kitchen-w9c67g5l.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/rectangle-stainless-steel-bain-marie-for-canteen-kitchen-w9c67g5l.jpg',
    ],
    specPrimary: { label: 'Color', value: 'Silver' },
    specSecondary: { label: 'Material', value: 'Stainless Steel' },
    highlights: [
      { label: 'Unit Price', value: '₹ 12 K - ₹ 15 K / Pc', accent: true },
      { label: 'Material', value: 'Stainless Steel' },
      { label: 'Color', value: 'Silver' },
      { label: 'Category', value: 'Bain Marie' },
    ],
    overview: [
      'Keeps curries, rice, and gravies at safe serving temperature across lunch and dinner service in corporate canteens and catering lines.',
    ],
    specs: [
      { label: 'Category', value: 'Bain Marie' },
      { label: 'Color', value: 'Silver' },
      { label: 'Material', value: 'Stainless Steel' },
      { label: 'Price', value: '₹ 12 K - ₹ 15 K / Pc' },
    ],
    features: [
      {
        title: 'Even Water-Bath Warming',
        description: 'Maintains gentle, uniform heat without scorching prepared dishes.',
      },
      {
        title: 'Stainless Canteen Body',
        description: 'Hygienic silver stainless steel with removable GN-style pan wells.',
      },
    ],
  },
  {
    id: 'pid-2231728142',
    slug: '3-shelves-stainless-steel-vegetable-rack-trolley',
    name: '3 Shelves Stainless Steel Vegetable Rack Trolley',
    category: 'carts-furniture',
    categoryLabel: 'Trolley',
    price: '₹ 4.8 K / Unit',
    sortPrice: 4800,
    badge: '60 Kg Capacity',
    description:
      '3-shelf stainless steel vegetable rack trolley (450 × 350 × 850 mm) supporting 60 Kg total load (20 Kg per shelf).',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/3-shelves-stainless-steel-vegetable-rack-trolley-apc5smsx.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/3-shelves-stainless-steel-vegetable-rack-trolley-apc5smsx.jpg',
    ],
    specPrimary: { label: 'Load Capacity', value: '60 Kg Total (20 Kg/Shelf)' },
    specSecondary: { label: 'Dimension', value: '450 × 350 × 850 mm' },
    highlights: [
      { label: 'Unit Price', value: '₹ 4.8 K / Unit', accent: true },
      { label: 'Load Capacity', value: '60 Kg Total' },
      { label: 'Per Shelf', value: '20 Kg / Shelf' },
      { label: 'Dimensions', value: '450×350×850 mm' },
    ],
    overview: [
      'Mobile 3-tier stainless steel vegetable rack trolley engineered to organize fresh produce and move smoothly between prep and wash stations.',
    ],
    specs: [
      { label: 'Category', value: 'Trolley' },
      { label: 'Load Capacity', value: '60 Kg Total (20 Kg Per Shelf)' },
      { label: 'Dimension', value: '450 X 350 X 850 Mm' },
      { label: 'Price', value: '₹ 4.8 K / Unit' },
    ],
    features: [
      {
        title: '3 Ventilated Shelves',
        description: 'Promotes airflow around stored vegetables and prep baskets.',
      },
      {
        title: 'Compact Rolling Frame',
        description: 'Fits easily under prep counters and rolls smoothly on caster wheels.',
      },
    ],
  },
  {
    id: 'pid-2231727811',
    slug: 'rectangle-polished-stainless-steel-roti-maker-silver',
    name: 'Rectangle Polished Stainless Steel Roti Maker (Silver)',
    category: 'prep-machines',
    categoryLabel: 'Roti Maker',
    price: '₹ 45.0 K / Unit',
    sortPrice: 45000,
    badge: 'SS 304 · Polished',
    description:
      'Polished SS 304 commercial rectangular roti maker in silver finish built for consistent high-volume flatbread service.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/-rectangle-polished-stainless-steel-roti-maker-silver-1koj38x2.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/-rectangle-polished-stainless-steel-roti-maker-silver-1koj38x2.jpg',
    ],
    specPrimary: { label: 'Material', value: 'Stainless Steel (SS 304)' },
    specSecondary: { label: 'Non Stick', value: 'No' },
    highlights: [
      { label: 'Unit Price', value: '₹ 45.0 K / Unit', accent: true },
      { label: 'Material', value: 'SS 304' },
      { label: 'Non Stick', value: 'No (Pure Steel)' },
      { label: 'Finish', value: 'Polished Silver' },
    ],
    overview: [
      'Heavy-duty SS 304 commercial roti maker designed for hotels, mess kitchens, and catering units seeking fast, uniform flatbread preparation.',
    ],
    specs: [
      { label: 'Category', value: 'Roti Maker' },
      { label: 'Non Stick', value: 'No' },
      { label: 'Material', value: 'Stainless Steel (ss 304)' },
      { label: 'Price', value: '₹ 45.0 K / Unit' },
    ],
    features: [
      {
        title: 'SS 304 Hygienic Construction',
        description: 'Built with food-grade 304 stainless steel without fragile coatings.',
      },
      {
        title: 'Commercial Throughput',
        description: 'Sustains rapid roti production during peak meal hours.',
      },
    ],
  },
  {
    id: 'pid-2231728084',
    slug: 'rectangle-polished-stainless-steel-kitchen-cabinet-silver',
    name: 'Rectangle Polished Stainless Steel Kitchen Cabinet (Silver)',
    category: 'carts-furniture',
    categoryLabel: 'SS Kitchen Cabinets',
    price: '₹ 38.0 K / Unit',
    sortPrice: 38000,
    badge: 'SS 304 Food Grade',
    description:
      'Polished rectangular base kitchen cabinet fabricated from Stainless Steel 304 food-grade alloy in silver finish.',
    image: 'https://images.jdmagicbox.com/quickquotes/images_main/rectangle-polished-stainless-steel-kitchen-cabinet-silver-ycmbypxx.jpg',
    images: [
      'https://images.jdmagicbox.com/quickquotes/images_main/rectangle-polished-stainless-steel-kitchen-cabinet-silver-ycmbypxx.jpg',
    ],
    specPrimary: { label: 'Form', value: 'Base Cabinet' },
    specSecondary: { label: 'Material Grade', value: 'SS 304 Food Grade' },
    highlights: [
      { label: 'Unit Price', value: '₹ 38.0 K / Unit', accent: true },
      { label: 'Form', value: 'Base Cabinet' },
      { label: 'Material Grade', value: 'SS 304 Food Grade' },
      { label: 'Finish', value: 'Polished Silver' },
    ],
    overview: [
      'Enclosed SS 304 food-grade base cabinet combining a heavy prep worktop with hygienic closed storage for commercial kitchens.',
    ],
    specs: [
      { label: 'Category', value: 'Stainless Steel Kitchen Cabinates' },
      { label: 'Form', value: 'Base Cabinet' },
      { label: 'Material Grade', value: 'Stainless Steel 304 Food Grade' },
      { label: 'Price', value: '₹ 38.0 K / Unit' },
    ],
    features: [
      {
        title: 'Enclosed Base Storage',
        description: 'Protects clean utensils, dry goods, and cookware from kitchen grease and dust.',
      },
      {
        title: 'SS 304 Food-Grade Top',
        description: 'Doubles as a sanitary prep counter along the kitchen wall.',
      },
    ],
  },
];

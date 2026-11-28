// Grundfos Domestic Building Service (DBS) catalogue: every product Ganga Electrical & Hardwares sells.
// Grouping and order follow the contents page of the Grundfos DBS product catalogue.
//
// Sources for specs:
//   [RANGE]  "Domestic Building Service – Range of Products" (4 pages, undated, newer layout)
//   [CAT]    "Domestic Building Service – Range of Products" catalogue (2 pages, © 2020)
//   [CMB]    "Grundfos CM Domestic Water Pressure Booster Pump" leaflet (© 2020)
//   [CMBE]   "Grundfos CMBE TWIN Booster" leaflet (© 2020)
//   [CMTWIN] "CM TWIN Booster" leaflet
//   [GBP]    Ganga's own Google Business Profile (prices)
//   [GENERAL] No brochure received yet: summary only, no numbers. `specsPending` is true.
//
// Rules:
// - Facts only, in our own words. Never invent numbers; products without a datasheet show "specifications on request".
// - Where brochures disagree, the published value is chosen deliberately and the conflict is noted in `verify`.
// - `slug` matches the existing /product/<slug> URLs already indexed by Google.

import { PRODUCT_PHOTOS } from './productImages';

export type CategoryId =
  | 'pressure-boosting'
  | 'water-transfer'
  | 'pressure-tank'
  | 'circulation'
  | 'drainer'
  | 'lifting-station'
  | 'control-panel';

export interface Category {
  id: CategoryId;
  name: string;
  /** One sentence: what this group of pumps is for */
  purpose: string;
}

export const CATEGORIES: Category[] = [
  { id: 'pressure-boosting', name: 'Pressure boosting', purpose: 'Stronger, steady water pressure at every tap and shower, from a single bathroom to a whole building.' },
  { id: 'water-transfer', name: 'Water transfer', purpose: 'Lift water from a borewell, open well or sump to your overhead tank, garden or fountain.' },
  { id: 'pressure-tank', name: 'Pressure tank', purpose: 'Stores water under pressure so booster pumps start and stop less often.' },
  { id: 'circulation', name: 'Circulation pumps', purpose: 'Instant hot water at the tap, and circulation for heat pumps, heating and cooling.' },
  { id: 'drainer', name: 'Drainer pumps', purpose: 'Drain basements, flooded areas, pools and tanks, and handle waste water.' },
  { id: 'lifting-station', name: 'Lifting stations', purpose: 'Pump waste water from toilets and bathrooms below sewer level up to the sewer line.' },
  { id: 'control-panel', name: 'Control panels', purpose: 'Run pumps automatically and protect them from dry running, overload and voltage problems.' },
];

export interface Spec {
  label: string;
  value: string;
}

export interface CmModel {
  model: string;
  kw: number;
  hp: number;
  /** [flow m³/h, head m] pairs from the performance table */
  curve: Array<[number, number]>;
  suctionMm: number;
  deliveryMm: number;
}

export type Source = 'RANGE' | 'CAT' | 'CMB' | 'CMBE' | 'CMTWIN' | 'GBP' | 'GENERAL';

export interface CatalogProduct {
  slug: string;
  name: string;
  /** Short name used on cards, e.g. "SCALA2" */
  shortName: string;
  brand: 'Grundfos';
  category: CategoryId;
  /** One line shown on cards */
  tagline: string;
  summary: string;
  bestFor: string[];
  features: string[];
  specs: Spec[];
  /** Product photo in /public (optional) */
  image?: { src: string; width: number; height: number };
  // Prices are never shown on the site (owner decision): every product is "price on call".
  models?: CmModel[];
  sources: Source[];
  /** true = no datasheet received yet; page shows "specifications on request" */
  specsPending?: boolean;
  verify?: string[];
}

// ---------------------------------------------------------------------------
// CM performance table (from [CMB]). Flow in m³/h (1 m³/h ≈ 16.67 lpm), head in metres.
// ---------------------------------------------------------------------------
const cm1Flows = [0, 0.4, 0.8, 1.2, 1.6, 2, 2.4];
const cm3Flows = [0, 0.8, 1.6, 2, 2.4, 3.2, 4];
const cm5Flows = [0, 1, 2, 3, 4, 5, 6];
const cm10Flows = [0, 3, 6, 8, 10, 12, 14];

const curve = (flows: number[], heads: number[]): Array<[number, number]> =>
  flows.map((q, i) => [q, heads[i]]);

export const CM_MODELS: CmModel[] = [
  { model: 'CM 1-18', kw: 0.3, hp: 0.4, curve: curve(cm1Flows, [20, 19, 18, 16, 15, 12, 10]), suctionMm: 25, deliveryMm: 25 },
  { model: 'CM 1-27', kw: 0.3, hp: 0.4, curve: curve(cm1Flows, [29, 28, 26, 24, 20, 17, 13]), suctionMm: 25, deliveryMm: 25 },
  { model: 'CM 1-36', kw: 0.5, hp: 0.7, curve: curve(cm1Flows, [38, 37, 35, 30, 27, 21, 16]), suctionMm: 25, deliveryMm: 25 },
  { model: 'CM 1-5', kw: 0.5, hp: 0.7, curve: curve(cm1Flows, [47, 45, 42, 38, 32, 26, 20]), suctionMm: 25, deliveryMm: 25 },
  { model: 'CM 1-6', kw: 0.5, hp: 0.7, curve: curve(cm1Flows, [56, 53, 49, 44, 38, 30, 22]), suctionMm: 25, deliveryMm: 25 },

  { model: 'CM 3-18', kw: 0.3, hp: 0.4, curve: curve(cm3Flows, [20, 19, 18.5, 18, 17, 15, 11]), suctionMm: 25, deliveryMm: 25 },
  { model: 'CM 3-27', kw: 0.5, hp: 0.7, curve: curve(cm3Flows, [30, 28, 27, 25, 24, 20, 16]), suctionMm: 25, deliveryMm: 25 },
  { model: 'CM 3-37', kw: 0.5, hp: 0.7, curve: curve(cm3Flows, [37, 35, 33, 31, 29, 25, 18]), suctionMm: 25, deliveryMm: 25 },
  { model: 'CM 3-46', kw: 0.5, hp: 0.7, curve: curve(cm3Flows, [49, 46, 44, 41, 40, 33, 25]), suctionMm: 25, deliveryMm: 25 },
  { model: 'CM 3-55', kw: 0.7, hp: 0.9, curve: curve(cm3Flows, [59, 55, 52, 50, 47, 40, 30]), suctionMm: 25, deliveryMm: 25 },

  { model: 'CM 5-2', kw: 0.5, hp: 0.7, curve: curve(cm5Flows, [20, 19, 18, 17.5, 16, 15, 12]), suctionMm: 32, deliveryMm: 25 },
  { model: 'CM 5-28', kw: 0.5, hp: 0.7, curve: curve(cm5Flows, [29, 28, 28, 26, 25, 21, 17]), suctionMm: 32, deliveryMm: 25 },
  { model: 'CM 5-37', kw: 0.7, hp: 0.9, curve: curve(cm5Flows, [38, 36, 35, 33, 30, 26, 20]), suctionMm: 32, deliveryMm: 25 },
  { model: 'CM 5-46', kw: 0.9, hp: 1.2, curve: curve(cm5Flows, [49, 47, 46, 45, 42, 37, 30]), suctionMm: 32, deliveryMm: 25 },
  { model: 'CM 5-6', kw: 1.3, hp: 1.7, curve: curve(cm5Flows, [58, 55, 55, 52, 49, 45, 35]), suctionMm: 32, deliveryMm: 25 },

  { model: 'CM 10-1', kw: 0.7, hp: 0.9, curve: curve(cm10Flows, [16, 15, 14, 13, 12, 10, 8]), suctionMm: 40, deliveryMm: 40 },
  { model: 'CM 10-2', kw: 1.3, hp: 1.7, curve: curve(cm10Flows, [31, 30, 29, 27, 25, 20, 15]), suctionMm: 40, deliveryMm: 40 },
  { model: 'CM 10-3', kw: 1.7, hp: 2.3, curve: curve(cm10Flows, [48, 47, 45, 43, 40, 34, 26]), suctionMm: 40, deliveryMm: 40 },
];

const AP_KP_SPECS: Spec[] = [
  { label: 'Head (AP/KP series)', value: 'Up to 16 m' },
  { label: 'Flow (AP/KP series)', value: 'Up to 30 m³/h' },
  { label: 'Power (AP/KP series)', value: 'Up to 1.5 hp' },
];

const AP_KP_FEATURES = [
  'Complete SS304 stainless steel pump with strainer',
  'Compact, with insulated carrying handle',
  'Watertight vulcanised plug',
  'Automatic operation with built-in float switch',
  'Hermetically sealed stator housing',
];

// ---------------------------------------------------------------------------
// Products, in catalogue order
// ---------------------------------------------------------------------------
const PRODUCT_LIST: CatalogProduct[] = [
  // ======================= PRESSURE BOOSTING =======================
  {
    slug: 'cm-domestic-pressure-booster',
    name: 'Grundfos CM Domestic Water Pressure Booster Pump',
    shortName: 'CM Booster',
    brand: 'Grundfos',
    category: 'pressure-boosting',
    tagline: 'Whole-house booster with pressure tank: apartments, bungalows, restaurants',
    summary:
      'Horizontal multistage booster pump with stainless steel wetted parts, sold with a pressure tank for constant pressure across a whole house or small building. Starts automatically when pressure drops and stops once it is restored.',
    bestFor: ['Apartments', 'Bungalows', 'Restaurants', 'Small resorts'],
    features: [
      'Corrosion and wear resistant stainless steel wetted parts',
      'Electro-coated cast iron parts',
      'Quiet operation',
      'Automatic start and stop with a pressure tank',
      'Built-in thermal protection in the motor',
      'Modular design with interchangeable stages',
      'Pressure tank options from 24 to 100 litres',
    ],
    specs: [
      { label: 'Head', value: 'Up to 58 m' },
      { label: 'Flow', value: 'Up to 15 m³/h' },
      { label: 'Power', value: 'Up to 2.5 hp' },
      { label: 'Pressure tank', value: '24 L to 100 L' },
      { label: 'Insulation class', value: 'F' },
      { label: 'Starts/stops per hour', value: 'Up to 80' },
    ],
    image: { src: '/grundfos-cm-booster-pressure-tank.jpg', width: 425, height: 500 },
    models: CM_MODELS,
    sources: ['RANGE', 'CAT', 'CMB'],
    verify: [
      'Start/stop rating conflicts: RANGE says 100/hour, CAT and the CM leaflet say 80/hour. Publishing 80.',
      'Leaflet says liquid temperature "from 20°C up to 120°C (pump only)"; the minus sign is probably missing (−20°C). Not published.',
      'Series headline says up to 2.5 hp / 15 m³/h; the largest model in the table is CM 10-3 (2.3 hp, 14 m³/h shown).',
      'Model codes "CM 1-5", "CM 1-6", "CM 5-2", "CM 5-6" look truncated in the leaflet. Confirm exact codes.',
    ],
  },
  {
    slug: 'cmb-with-pm1',
    name: 'Grundfos CMB with Pressure Manager (PM1)',
    shortName: 'CMB with PM1',
    brand: 'Grundfos',
    category: 'pressure-boosting',
    tagline: 'Constant pressure without a tank, for tight spaces near the overhead tank',
    summary:
      'CM booster pump fitted with a Pressure Manager controller instead of a pressure tank. It keeps pressure constant and stops the pump if there is no water, which makes it a good fit where there is little space near the overhead tank.',
    bestFor: ['Homes with limited space near the overhead tank', 'Constant pressure for showers and taps'],
    features: ['Constant pressure without a separate tank', 'Dry-running protection', 'Compact footprint'],
    specs: [{ label: 'Pump', value: 'CM series (see the CM model table)' }],
    image: { src: '/cmbop.webp', width: 500, height: 500 },
    sources: ['CMB'],
    verify: ['Confirm which CM models are paired with PM1.'],
  },
  {
    slug: 'cm-twin-booster',
    name: 'Grundfos CM Twin Booster Set',
    shortName: 'CM Twin Booster',
    brand: 'Grundfos',
    category: 'pressure-boosting',
    tagline: 'Two-pump set with control cabinet: supply continues if one pump fails',
    summary:
      'Two identical CM pumps on a common frame with a control cabinet. The pumps alternate and cascade, so water supply continues even if one pump fails. Supplied pre-assembled and tested (pressure tank not included).',
    bestFor: ['Large houses', 'Apartment and domestic buildings', 'Cottages and villas', 'Hotels', 'Hospitals', 'Schools', 'Industrial plants'],
    features: [
      'Two pumps in parallel: supply continues if one fails',
      'Automatic cascade control and pump changeover at every start/stop cycle',
      'Dry-running protection (with an additional pressure switch or level switch)',
      'Short-circuit protection by fuses; motor overload protection (single phase)',
      'Start/stop delays so both pumps never start together (three phase)',
      'Includes manifolds, isolating valves, non-return valves, pressure gauge, pressure switch and base frame',
    ],
    specs: [
      { label: 'Controller', value: 'Grundfos CS 201 (single phase) or Multi S (three phase)' },
      { label: 'Enclosure', value: 'IP54' },
      { label: 'Insulation class', value: 'F' },
      { label: 'Starts/stops per hour', value: 'Up to 100' },
      { label: 'Shaft, chamber, impeller', value: 'AISI 304 stainless steel' },
      { label: 'Manifold', value: 'MS galvanised (AISI 304 on request)' },
      { label: 'Pump options', value: 'CM 3 and CM 5' },
      { label: 'Pressure tank', value: 'Not included' },
    ],
    sources: ['CMTWIN'],
    verify: ['Leaflet curves reach ~140 m (CM 3) and ~130 m (CM 5) at zero flow; confirm stocked stage counts before quoting a head range.'],
  },
  {
    slug: 'scala1',
    name: 'Grundfos SCALA1',
    shortName: 'SCALA1',
    brand: 'Grundfos',
    category: 'pressure-boosting',
    tagline: 'Compact Bluetooth booster, controlled from your phone',
    summary:
      'Compact all-in-one booster with Bluetooth, monitored and controlled from a phone with the Grundfos GO app. Boosts pressure from city mains, a storage tank or a roof tank, and can also fill an overhead tank.',
    bestFor: ['Boosting from city water mains', 'Boosting from a sump or storage tank', 'Boosting from a roof tank', 'Filling an overhead tank'],
    features: ['Bluetooth with Grundfos GO app control and monitoring', 'Dry-run protection', 'Compact, easy installation', 'Multi-application'],
    specs: [],
    sources: ['RANGE', 'CAT'],
    verify: ['No head/flow/power in these brochures; get the SCALA1 datasheet.'],
  },
  {
    slug: 'scala2',
    name: 'Grundfos SCALA2',
    shortName: 'SCALA2',
    brand: 'Grundfos',
    category: 'pressure-boosting',
    tagline: 'Intelligent home booster with IE5 motor for steady pressure at every tap',
    summary:
      'Compact, intelligent booster pump with an IE5 motor and dry-run protection, built to give steady pressure at every tap. Boosts from city mains, storage tanks or a roof tank, and can be installed outdoors under a canopy.',
    bestFor: ['Boosting from city water mains', 'Boosting from storage tanks', 'Boosting from a roof tank'],
    features: [
      'IE5 motor',
      'Intelligent pump control',
      'Dry-run protection',
      'Simple control panel',
      'Outdoor-ready (needs a canopy against direct sunlight)',
      'Compact, easy installation',
    ],
    specs: [{ label: 'Motor efficiency class', value: 'IE5' }],
    sources: ['RANGE', 'CAT', 'GBP'],
    verify: [
      'No head/flow/power in these brochures; use the SCALA2 datasheet.',
      'Site blog claims "built-in pressure tank" and "self-priming"; not in these brochures. Confirm.',
    ],
  },
  {
    slug: 'cme-booster',
    name: 'Grundfos CME Booster',
    shortName: 'CME Booster',
    brand: 'Grundfos',
    category: 'pressure-boosting',
    tagline: 'Variable-speed CM booster that holds a constant pressure',
    summary:
      'Speed-controlled version of the CM booster. Its built-in controller adjusts pump speed to keep pressure constant as demand changes, which also saves energy compared with on/off boosters.',
    bestFor: ['Houses and villas that want constant pressure', 'Small apartment buildings'],
    features: ['Integrated speed control for constant pressure'],
    specs: [],
    sources: ['GENERAL'],
    specsPending: true,
  },
  {
    slug: 'cmbe-twin-booster',
    name: 'Grundfos CMBE Twin Booster',
    shortName: 'CMBE Twin Booster',
    brand: 'Grundfos',
    category: 'pressure-boosting',
    tagline: 'Two variable-speed pumps for constant pressure in larger buildings',
    summary:
      'Two variable-speed CMBE pumps on one base plate. The built-in speed controller holds constant pressure, the pumps take turns to share running hours, and the second pump cuts in automatically when demand rises. Installs by connecting the pipes and plugging in.',
    bestFor: ['Large houses, villas and cluster homes', 'Mid-size apartment buildings', 'Schools and hospitals', 'Small hotels and offices', 'Small industrial plants'],
    features: [
      'Constant pressure via integrated speed controller (VFD)',
      'Cascade control: second pump switches on or off with demand',
      'Pump alternation spreads running hours evenly',
      'Dry-running protection',
      'IE5 permanent-magnet motors',
      'All wetted parts in SS304 stainless steel',
      'Optional inlet/outlet pipe kit with ball valves, unions and 1½" outlet',
    ],
    specs: [
      { label: 'Head', value: 'Up to 62 m' },
      { label: 'Flow', value: 'Up to 2 × 7 m³/h' },
      { label: 'Power', value: '2 × 2 hp' },
      { label: 'Wetted parts', value: 'SS304 stainless steel' },
    ],
    sources: ['RANGE', 'CAT', 'CMBE'],
    verify: ['CMBE leaflet chart shows a 3-93 variant reaching ~100 m, above the 62 m in the range brochures. Confirm stocked variants.'],
  },
  {
    slug: 'upa',
    name: 'Grundfos UPA Single Shower Booster Pump',
    shortName: 'UPA',
    brand: 'Grundfos',
    category: 'pressure-boosting',
    tagline: 'Small inline booster for one weak shower or tap',
    summary: 'Small inline booster for a single shower or tap. It fits on the pipe, runs quietly and uses little power.',
    bestFor: ['A single bathroom shower', 'Individual taps'],
    features: ['Quiet operation', 'Energy saving', 'Easy installation', 'Space-saving compact design'],
    specs: [
      { label: 'Max head', value: '16 m' },
      { label: 'Max flow', value: '4,400 litres/hour' },
      { label: 'Power', value: '120 W to 250 W' },
    ],
    sources: ['RANGE', 'CAT'],
    verify: ['Flow switch: RANGE says standard, CAT says optional. Confirm per model before claiming automatic operation.'],
  },
  {
    slug: 'jp-3-42-pm-start',
    name: 'Grundfos JP 3-42 with PM Switch',
    shortName: 'JP 3-42 PM',
    brand: 'Grundfos',
    category: 'pressure-boosting',
    tagline: 'Self-priming jet pump with automatic pressure control',
    summary:
      'Self-priming jet pump fitted with a Pressure Manager switch, so it starts and stops automatically with water demand. Suited to homes that draw water from a sump, tank or shallow well.',
    bestFor: ['Homes drawing from a sump or tank', 'Pressure boosting with automatic start/stop'],
    features: ['Self-priming', 'Automatic start/stop with PM switch'],
    specs: [{ label: 'Power', value: '0.6 hp' }],
    sources: ['GBP', 'GENERAL'],
    specsPending: true,
  },
  {
    slug: 'sqe-submersible-booster',
    name: 'Grundfos SQE Submersible Booster',
    shortName: 'SQE',
    brand: 'Grundfos',
    category: 'pressure-boosting',
    tagline: 'Submersible pump with constant-pressure control',
    summary:
      'Compact submersible pump with electronic control that keeps pressure constant. Placed in a borewell, sump or tank, it supplies water at steady pressure directly to the house.',
    bestFor: ['Constant pressure directly from a borewell or sump'],
    features: ['Electronic constant-pressure control'],
    specs: [],
    sources: ['GENERAL'],
    specsPending: true,
  },

  // ======================= WATER TRANSFER =======================
  {
    slug: 'smart-sub',
    name: 'Grundfos SmART SUB Openwell Submersible Pump',
    shortName: 'SmART SUB',
    brand: 'Grundfos',
    category: 'water-transfer',
    tagline: 'Openwell submersible for sump-to-overhead-tank filling and gardens',
    summary:
      'Horizontal openwell submersible for moving water from a sump or open well to an overhead tank, and for gardens, fountains and landscaping. Rewindable motor and low running cost.',
    bestFor: ['Sump to overhead tank filling', 'Water transfer', 'Gardening and landscaping', 'Fountains'],
    features: [
      'Carbon radial bush bearing',
      'Stainless steel thrust pad on both sides',
      'Anti-corrosive coating',
      'Rewindable / repairable motor',
      'Starter box supplied with single-phase models',
      'Continuous duty S1 rating (three-phase models)',
      'Low power consumption',
    ],
    specs: [
      { label: 'Head', value: 'Up to 55 m' },
      { label: 'Flow', value: 'Up to 70 m³/h' },
      { label: 'Power', value: 'Up to 10 hp' },
    ],
    sources: ['RANGE', 'CAT'],
    verify: ['Head/flow/power only in the 2020 catalogue (CAT). Confirm still current.'],
  },
  {
    slug: 'sp',
    name: 'Grundfos SP Submersible Borewell Pump',
    shortName: 'SP',
    brand: 'Grundfos',
    category: 'water-transfer',
    tagline: 'All-stainless-steel borewell submersible',
    summary:
      'All-stainless-steel submersible pump for borewells and open wells, also used for pressure boosting and water transfer. Modular, with a rewindable motor.',
    bestFor: ['Borewells', 'Sumps and open wells', 'Pressure boosting', 'Water transfer', 'Fountains'],
    features: [
      'Complete stainless steel pump with tamper-proof strainer',
      'Modular design with NEMA connection',
      'Rewindable motor',
      'Robust thrust pad design',
      'Anti-corrosive coated cast iron parts',
      'Motor fitted with mechanical seal',
    ],
    specs: [
      { label: 'Head (full range)', value: 'Up to 600 m' },
      { label: 'Flow (full range)', value: 'Up to 300 m³/h' },
      { label: 'Power (full range)', value: 'Up to 220 kW' },
    ],
    sources: ['CAT'],
    verify: ['Full-range maximums from the 2020 catalogue; list the borewell models actually stocked.'],
  },

  // ======================= PRESSURE TANK =======================
  {
    slug: 'pressure-tank-gt',
    name: 'Grundfos Pressure Tank (GT)',
    shortName: 'Pressure Tank GT',
    brand: 'Grundfos',
    category: 'pressure-tank',
    tagline: 'Diaphragm tank that reduces booster pump starts',
    summary:
      'Diaphragm pressure tank fitted with a booster pump. It stores a small volume of water under pressure, so small draws are supplied from the tank and the pump starts less often.',
    bestFor: ['CM booster systems', 'Replacing an old pressure tank'],
    features: ['Fewer pump starts and smoother pressure'],
    specs: [{ label: 'Sizes used with CM boosters', value: '24 L to 100 L' }],
    sources: ['CMB', 'GENERAL'],
    specsPending: true,
  },

  // ======================= CIRCULATION =======================
  {
    slug: 'comfort-up',
    name: 'Grundfos Comfort UP',
    shortName: 'Comfort UP',
    brand: 'Grundfos',
    category: 'circulation',
    tagline: 'Small hot-water recirculation pump for instant hot water',
    summary:
      'Small circulator for domestic hot-water lines. It keeps hot water moving through the pipes, so hot water reaches the tap quickly instead of after running cold water to waste.',
    bestFor: ['Homes with long hot-water pipe runs'],
    features: ['Instant hot water at the tap'],
    specs: [],
    sources: ['GENERAL'],
    specsPending: true,
  },
  {
    slug: 'magna3',
    name: 'Grundfos MAGNA3 Hot Water Recirculation Pump',
    shortName: 'MAGNA3',
    brand: 'Grundfos',
    category: 'circulation',
    tagline: 'Smart circulator for hot water, heat pumps, heating and cooling',
    summary:
      'Smart circulator that keeps hot water moving so it reaches the tap instantly. Built-in temperature sensor and very low power draw. Also used in heating, cooling and domestic heat-pump systems.',
    bestFor: ['Domestic hot-water recirculation', 'Domestic heat pumps', 'Heating', 'Cooling'],
    features: ['Instant hot water through recirculation', 'Built-in temperature sensor', 'Low energy use', 'Plug and play installation'],
    specs: [
      { label: 'Liquid temperature', value: '−10 °C to 110 °C' },
      { label: 'Power consumption', value: '10 W to 116 W' },
    ],
    sources: ['CAT'],
    verify: ['Only in the 2020 catalogue; confirm still offered.'],
  },
  {
    slug: 'cm',
    name: 'Grundfos CM (Circulation)',
    shortName: 'CM',
    brand: 'Grundfos',
    category: 'circulation',
    tagline: 'Multistage CM pump for hot and cold water circulation',
    summary:
      'The CM multistage pump used for circulating hot and cold water in domestic buildings. The pump itself is rated for hot liquids, which makes it suitable for circulation duties.',
    bestFor: ['Hot and cold water circulation in buildings'],
    features: ['Stainless steel wetted parts', 'Quiet operation'],
    specs: [],
    sources: ['CMB', 'GENERAL'],
    specsPending: true,
  },
  {
    slug: 'ups',
    name: 'Grundfos UPS Circulation Pump (3-speed)',
    shortName: 'UPS',
    brand: 'Grundfos',
    category: 'circulation',
    tagline: '3-speed circulator for hot water, heat pumps and AC circuits',
    summary:
      'Three-speed circulator for domestic hot-water recirculation, heat pumps, villa and apartment hot-water systems, and heating or air-conditioning circuits.',
    bestFor: ['Domestic hot-water recirculation', 'Heat pump circuits', 'Villas and apartments', 'Heating, condenser and AC systems'],
    features: ['3-speed control', 'For thin, clean, non-corrosive liquids without solids or fibres'],
    specs: [
      { label: 'Liquid temperature', value: '0 °C to 90 °C' },
      { label: 'Max ambient temperature', value: '45 °C' },
      { label: 'Pressure rating', value: 'Up to 10 bar' },
    ],
    sources: ['RANGE'],
  },

  // ======================= DRAINER PUMPS =======================
  {
    slug: 'unilift-cc',
    name: 'Grundfos Unilift CC',
    shortName: 'Unilift CC',
    brand: 'Grundfos',
    category: 'drainer',
    tagline: 'Compact drainage pump for clear water',
    summary:
      'Compact submersible drainage pump for clear water. Used to empty flooded floors, tanks, pools and cellars.',
    bestFor: ['Flooded floors and cellars', 'Emptying tanks and pools'],
    features: ['Portable submersible design'],
    specs: [],
    sources: ['GENERAL'],
    specsPending: true,
  },
  {
    slug: 'unilift-kp',
    name: 'Grundfos Unilift KP Drainer Pump',
    shortName: 'Unilift KP',
    brand: 'Grundfos',
    category: 'drainer',
    tagline: 'Stainless steel drainer with float switch',
    summary:
      'Portable stainless steel drainage pump with a built-in float switch. Empties cellars, flooded areas, pools and tanks, and handles domestic waste water without toilet discharge.',
    bestFor: ['Draining cellars and basements', 'Places prone to flooding', 'Emptying pools and tanks', 'Groundwater lowering'],
    features: AP_KP_FEATURES,
    specs: AP_KP_SPECS,
    sources: ['RANGE', 'CAT'],
    verify: ['Brochures give one spec block for the AP/KP series; confirm KP-specific figures.'],
  },
  {
    slug: 'unilift-ap',
    name: 'Grundfos Unilift AP Drainer Pump',
    shortName: 'Unilift AP',
    brand: 'Grundfos',
    category: 'drainer',
    tagline: 'Stainless steel drainer for waste water and dewatering',
    summary:
      'Stainless steel drainage pump for domestic waste water (without toilet discharge), dewatering construction sites and emptying flooded areas. Built-in float switch for automatic operation.',
    bestFor: ['Domestic waste water without toilet discharge', 'Construction site dewatering', 'Flooded areas'],
    features: AP_KP_FEATURES,
    specs: AP_KP_SPECS,
    sources: ['RANGE', 'CAT'],
    verify: ['Brochures give one spec block for the AP/KP series; confirm AP-specific figures.'],
  },
  {
    slug: 'unilift-apg-grinder',
    name: 'Grundfos Unilift APG Grinder Pump',
    shortName: 'Unilift APG',
    brand: 'Grundfos',
    category: 'drainer',
    tagline: 'Grinder pump for sewage',
    summary:
      'Submersible grinder pump that cuts up solids in sewage so it can be pumped through small-diameter pipes.',
    bestFor: ['Sewage pumping', 'Pressurised sewer lines'],
    features: ['Grinder cutting system'],
    specs: [],
    sources: ['GENERAL'],
    specsPending: true,
  },

  // ======================= LIFTING STATIONS =======================
  {
    slug: 'sololift2',
    name: 'Grundfos Sololift2 Basement Toilet Pump',
    shortName: 'Sololift2',
    brand: 'Grundfos',
    category: 'lifting-station',
    tagline: 'Compact lifting station for basement toilets and bathrooms',
    summary:
      'Compact lifting station that pumps waste water from toilets, showers and appliances below sewer level up to the sewer pipe. Cutting blade, automatic level switch and carbon filter against odour.',
    bestFor: ['Basement toilets and bathrooms', 'Office and building renovation', 'Appliances below sewer level'],
    features: [
      'Stainless steel cutting blade and strainer basket',
      'Level switch for automatic start/stop',
      'Models with up to 3 inlets',
      'Active carbon filter removes odour',
    ],
    specs: [
      { label: 'Head', value: 'Up to 8.8 m' },
      { label: 'Flow', value: 'Up to 185 lpm' },
      { label: 'Power', value: 'Up to 640 W' },
      { label: 'Max inlets', value: '1 WC + 1 washbasin + 1 cabinet shower + 1 bidet/urinal' },
    ],
    sources: ['RANGE', 'CAT'],
  },
  {
    slug: 'multilift-mss',
    name: 'Grundfos Multilift MSS',
    shortName: 'Multilift MSS',
    brand: 'Grundfos',
    category: 'lifting-station',
    tagline: 'Lifting station for a whole house below sewer level',
    summary:
      'Lifting station that collects waste water, including toilet waste, from a house or building below sewer level and pumps it up to the sewer.',
    bestFor: ['Houses and basements below sewer level'],
    features: ['Collects and lifts toilet and grey water'],
    specs: [],
    sources: ['GENERAL'],
    specsPending: true,
  },
  {
    slug: 'duolift-apg-seg',
    name: 'Grundfos Duolift APG/SEG',
    shortName: 'Duolift APG/SEG',
    brand: 'Grundfos',
    category: 'lifting-station',
    tagline: 'Twin grinder-pump lifting station',
    summary:
      'Lifting station with two grinder pumps (APG or SEG) for sewage from buildings below sewer level. The second pump provides backup and extra capacity.',
    bestFor: ['Buildings that need backup on sewage lifting'],
    features: ['Two grinder pumps for backup and capacity'],
    specs: [],
    sources: ['GENERAL'],
    specsPending: true,
  },
  {
    slug: 'duolift-270',
    name: 'Grundfos Duolift 270',
    shortName: 'Duolift 270',
    brand: 'Grundfos',
    category: 'lifting-station',
    tagline: 'Twin-pump lifting station',
    summary: 'Twin-pump lifting station for collecting and lifting waste water from buildings below sewer level.',
    bestFor: ['Waste water lifting with pump backup'],
    features: ['Two pumps for backup and capacity'],
    specs: [],
    sources: ['GENERAL'],
    specsPending: true,
  },

  // ======================= CONTROL PANELS =======================
  {
    slug: 'gidpc-dot',
    name: 'Grundfos GIDPC DOT Pump Controller',
    shortName: 'GIDPC DOT',
    brand: 'Grundfos',
    category: 'control-panel',
    tagline: 'Digital controller with dry-run protection, no float switch needed',
    summary:
      'Digital pump controller for household water: tank filling, transfer, emptying, drainage and pressure boosting. Protects the pump from dry running, overload, stalling and voltage swings without a float switch.',
    bestFor: ['Tank filling and water transfer', 'Tank emptying and drainage', 'Pressure boosting', 'Hot-water recirculation (timer/temperature version)'],
    features: [
      'LCD display of pump running information',
      'Push-button calibration',
      'Overload protection',
      'Motor stalled protection',
      'Dry-run protection without a float switch',
      'High and low voltage protection',
      'Version with timer and temperature sensor for hot-water recirculation',
    ],
    specs: [],
    sources: ['RANGE'],
  },
  {
    slug: 'gidpc-single-phase',
    name: 'Grundfos GIDPC Single Phase Controller',
    shortName: 'GIDPC 1-Phase',
    brand: 'Grundfos',
    category: 'control-panel',
    tagline: 'Digital pump controller for single-phase pumps',
    summary: 'Digital pump controller and protection panel for single-phase domestic pumps.',
    bestFor: ['Single-phase domestic pumps'],
    features: ['Automatic pump control and protection'],
    specs: [],
    sources: ['GENERAL'],
    specsPending: true,
  },
  {
    slug: 'gidpc-three-phase',
    name: 'Grundfos GIDPC Three Phase Controller',
    shortName: 'GIDPC 3-Phase',
    brand: 'Grundfos',
    category: 'control-panel',
    tagline: 'Digital pump controller for three-phase pumps',
    summary: 'Digital pump controller and protection panel for three-phase pumps.',
    bestFor: ['Three-phase pumps'],
    features: ['Automatic pump control and protection'],
    specs: [],
    sources: ['GENERAL'],
    specsPending: true,
  },
  {
    slug: 'gidpc-pro',
    name: 'Grundfos GIDPC Pro Controller',
    shortName: 'GIDPC Pro',
    brand: 'Grundfos',
    category: 'control-panel',
    tagline: 'Advanced digital pump controller',
    summary: 'Advanced version of the Grundfos digital pump controller range.',
    bestFor: ['Pumps that need advanced control and protection'],
    features: ['Automatic pump control and protection'],
    specs: [],
    sources: ['GENERAL'],
    specsPending: true,
  },
  {
    slug: 'dpc-aio',
    name: 'Grundfos DPC AIO Controller',
    shortName: 'DPC AIO',
    brand: 'Grundfos',
    category: 'control-panel',
    tagline: 'All-in-one digital pump controller',
    summary: 'All-in-one digital pump controller combining pump control and protection in one unit.',
    bestFor: ['Domestic pumps that need control and protection in one unit'],
    features: ['Automatic pump control and protection'],
    specs: [],
    sources: ['GENERAL'],
    specsPending: true,
  },
];

// Every product gets a photo: an explicit one above, otherwise the restored photo in public/products/.
export const GRUNDFOS_PRODUCTS: CatalogProduct[] = PRODUCT_LIST.map((p) => ({
  ...p,
  image: p.image ?? PRODUCT_PHOTOS[p.slug],
}));

export const productsByCategory = (id: CategoryId) => GRUNDFOS_PRODUCTS.filter((p) => p.category === id);
export const findProduct = (slug?: string) => GRUNDFOS_PRODUCTS.find((p) => p.slug === slug);
export const categoryName = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)?.name ?? id;

/** Max head (m) and max flow (m³/h) for a CM model, from its performance curve */
export const cmModelRange = (m: CmModel) => ({
  maxHead: m.curve[0][1],
  maxFlow: m.curve[m.curve.length - 1][0],
});


/** "Which pump do I need?" – problem to product mapping shown on the homepage */
export const APPLICATION_GUIDE: Array<{ need: string; slugs: string[] }> = [
  { need: 'One weak shower or tap', slugs: ['upa'] },
  { need: 'Low pressure in the whole house', slugs: ['scala2', 'scala1', 'cm-domestic-pressure-booster', 'cmb-with-pm1'] },
  { need: 'Steady pressure that saves power', slugs: ['cme-booster', 'scala2'] },
  { need: 'Apartment, hotel or large building', slugs: ['cm-twin-booster', 'cmbe-twin-booster'] },
  { need: 'Rain showers, body jets, shower panels', slugs: ['cm-domestic-pressure-booster', 'cmbe-twin-booster'] },
  { need: 'Water from a borewell', slugs: ['sp', 'sqe-submersible-booster'] },
  { need: 'Filling the overhead tank from a sump', slugs: ['smart-sub', 'jp-3-42-pm-start'] },
  { need: 'Hot water at the tap without waiting', slugs: ['comfort-up', 'ups', 'magna3'] },
  { need: 'Flooded basement or emptying a tank', slugs: ['unilift-kp', 'unilift-ap', 'unilift-cc'] },
  { need: 'Toilet or bathroom below sewer level', slugs: ['sololift2', 'multilift-mss'] },
  { need: 'Stopping a pump from running dry', slugs: ['gidpc-dot', 'gidpc-single-phase', 'dpc-aio'] },
];

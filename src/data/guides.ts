// Content for guide, hub and blog pages rendered by src/components/GuidePage.tsx.
// Rules: answer first; H2s are real questions; the first paragraph under each H2 answers it directly;
// product facts only from src/data/catalog/grundfos.ts; sizing figures are labelled as typical.
import { CM_MODELS, cmModelRange, productsByCategory } from './catalog/grundfos';

export interface GuideSection {
  q: string;
  a: string;
  more?: string[];
  points?: string[];
  table?: { caption?: string; head: string[]; rows: string[][] };
  links?: Array<{ to: string; label: string }>;
}

export interface Guide {
  path: string;
  /** ≤ 60 characters */
  title: string;
  /** 120–160 characters */
  description: string;
  h1: string;
  breadcrumb: string;
  kicker?: string;
  intro: string[];
  sections: GuideSection[];
  products?: string[];
  productsHeading?: string;
  howTo?: boolean;
  localBusiness?: boolean;
  faqs: Array<{ q: string; a: string }>;
  related: Array<{ to: string; label: string }>;
  image?: string;
  /** Set for blog posts */
  article?: { published: string; modified: string };
  /** Last content update for non-blog pages (YYYY-MM-DD) */
  updated?: string;
  /** One- or two-sentence answer shown in the "Quick answer" box at the top */
  quickAnswer?: string;
  /** Comparison pages: the closing recommendation shown in the "Our verdict" box */
  verdict?: string;
  /** Guides listed under "Pump guides" (/blogs) get that page as their breadcrumb parent */
  hub?: 'compare' | 'help' | 'support';
}

const UPDATED = '2026-11-28';

// ---------- shared, reusable facts ----------
const FIXTURE_FLOWS: GuideSection['table'] = {
  caption: 'Typical flow per fitting. Your actual fittings decide the final figure.',
  head: ['Fitting', 'Typical flow', 'Notes'],
  rows: [
    ['Wash basin or kitchen tap', '6–8 litres/min', 'Rarely limits pump size'],
    ['Standard shower (hand or wall)', '9–12 litres/min', 'Most common load in homes'],
    ['Ceiling / rain shower (10–12 inch)', '15–25 litres/min', 'Larger heads need more flow and pressure'],
    ['Body jet (each)', '4–6 litres/min', 'Panels with 4–6 jets add up quickly'],
    ['Shower panel (all outlets on)', '20–35 litres/min', 'Check the panel’s rated pressure'],
    ['Washing machine', '8–12 litres/min', 'Short bursts'],
  ],
};

const HEAD_EXAMPLES: GuideSection['table'] = {
  caption:
    'Typical pump head when pumping from a ground-level sump to the top floor: height of top outlet + 15–20 m pressure at the outlet + about 10% for pipe friction. 1 bar ≈ 10 m head.',
  head: ['Building', 'Height of top outlet', 'Typical head needed'],
  rows: [
    ['Ground + 1 (G+1)', 'about 4–5 m', '22–28 m'],
    ['G+2', 'about 7–8 m', '25–32 m'],
    ['G+3', 'about 10–11 m', '28–35 m'],
    ['G+4', 'about 13–14 m', '32–40 m'],
    ['G+6', 'about 19–20 m', '40–48 m'],
  ],
};

const CM_TABLE: GuideSection['table'] = {
  caption: 'Grundfos CM booster models: maximum head and flow from the Grundfos performance table.',
  head: ['Model', 'Power', 'Max head', 'Max flow', 'Pipe (in/out)'],
  rows: CM_MODELS.map((m) => {
    const r = cmModelRange(m);
    return [m.model, `${m.kw} kW (${m.hp} hp)`, `${r.maxHead} m`, `${r.maxFlow} m³/h`, `${m.suctionMm}/${m.deliveryMm} mm`];
  }),
};

const BOOSTER_TABLE: GuideSection['table'] = {
  head: ['Grundfos model', 'Best for', 'Key figures'],
  rows: productsByCategory('pressure-boosting').map((p) => [
    p.shortName,
    p.bestFor.slice(0, 2).join(', '),
    p.specs.filter((s) => /head|flow|power|motor/i.test(s.label)).map((s) => `${s.label}: ${s.value}`).join('; ') || 'Specifications on request',
  ]),
};

const BLR_AREAS =
  'Whitefield, Marathahalli, HSR Layout, BTM Layout, Electronic City, Koramangala, Indiranagar, Jayanagar, JP Nagar, Banashankari, Rajajinagar, Vijayanagar, Nagarbhavi, Magadi Road, Kengeri, Yeshwanthpur, Malleshwaram, Hebbal, Yelahanka, Sarjapur Road, Bellandur and Hennur';
const KA_CITIES =
  'Mysuru, Tumakuru, Mandya, Hassan, Ramanagara, Kolar, Chikkaballapur, Shivamogga, Davanagere, Chitradurga, Hubballi-Dharwad, Belagavi, Mangaluru, Udupi, Ballari, Kalaburagi and Vijayapura';

const FAQ_DELIVERY = {
  q: 'Do you deliver Grundfos pumps outside Bangalore?',
  a: 'Yes. In Bengaluru we deliver the same day. After pump selection and payment we also deliver to any address in Karnataka. Delivery charges depend on the location and are confirmed before dispatch.',
};
const FAQ_COMMISSION = {
  q: 'Is pressure setting (commissioning) free?',
  a: 'Yes. Grundfos commissions every Grundfos pressure booster we supply free of charge. A Grundfos service engineer sets and checks the pump pressure at your site after your plumber installs it.',
};
const FAQ_INSTALL = {
  q: 'Do you install the pump?',
  a: 'No. Ganga Electrical & Hardwares selects and delivers the pump. Your plumber or electrician installs it, Grundfos commissions pressure boosters free, and warranty service is handled by Grundfos.',
};
const FAQ_PRICE = {
  q: 'What is the price of a Grundfos pressure pump?',
  a: 'It depends on the model your building needs. As an authorised Grundfos distributor we give distributor pricing: call +91 98455 53322 or WhatsApp +91 99860 82495 with your floors, bathrooms and fittings for our best current price.',
};

// ---------- hub and landing pages ----------
export const GUIDES: Guide[] = [
  {
    path: '/pressure-pumps-bangalore',
    title: 'Pressure Pumps in Bangalore | Grundfos Distributor | Ganga',
    description:
      'Grundfos pressure pumps in Bangalore from an authorised distributor. Pump selection by phone, delivery across Karnataka and free commissioning.',
    h1: 'Pressure pumps in Bangalore: choose the right Grundfos booster',
    breadcrumb: 'Pressure pumps in Bangalore',
    kicker: 'Bengaluru · Karnataka',
    updated: UPDATED,
    intro: [
      'A pressure pump (booster pump) raises the water pressure at your taps and showers when the overhead tank or city supply alone is not enough. In Bangalore homes the usual problem is weak flow on the top floor, just below the overhead tank, and in rain showers and body jets.',
      'Ganga Electrical & Hardwares, on Magadi Road, Bengaluru, has been an authorised Grundfos distributor since 2006. We size the pump with you over the phone, give you distributor pricing, deliver it anywhere in Karnataka, and Grundfos commissions every pressure booster free of charge.',
    ],
    sections: [
      {
        q: 'Which pressure pump do I need for my building?',
        a: 'Match the pump to the job. One weak shower needs only a small inline booster such as the Grundfos UPA. A whole house is best served by a SCALA2 or a CM booster with pressure tank. Apartment buildings and hotels need a twin booster set so water keeps flowing if one pump stops.',
        table: {
          head: ['Your situation', 'Grundfos pumps to consider'],
          rows: [
            ['One weak shower or tap', 'UPA'],
            ['Low pressure in the whole house', 'SCALA2, SCALA1, CM Booster, CMB with PM1'],
            ['Constant pressure with energy saving', 'CME Booster, SCALA2'],
            ['Rain showers, body jets, shower panels', 'CM Booster, CMBE Twin Booster'],
            ['Apartment, hotel or large building', 'CM Twin Booster, CMBE Twin Booster'],
            ['Constant pressure straight from a borewell or sump', 'SQE'],
          ],
        },
        links: [{ to: '/products#pressure-boosting', label: 'See all Grundfos pressure boosters' }],
      },
      {
        q: 'Why is water pressure low in Bangalore homes?',
        a: 'Most Bangalore homes are fed by gravity from an overhead tank. Every 10 metres of height gives only about 1 bar of pressure, so the floor right below the tank may get just 0.2–0.4 bar. That is enough for a tap, but not for a good shower, a rain shower or a body-jet panel.',
        more: [
          'Other common causes are long or narrow pipe runs (half-inch pipes to upper floors), partly closed valves, clogged aerators and shower heads, airlocks after the tank runs dry, and many bathrooms drawing water at the same time in the morning.',
        ],
        links: [{ to: '/blogs/how-to-increase-water-pressure-apartment', label: 'Checks to do before buying a pump' }],
      },
      {
        q: 'How is a pressure pump sized?',
        a: 'A pump is sized on two numbers: flow (how much water all fittings use at the same time) and head (the pressure it must produce, in metres). We work both out from your floors, building dimensions, number of bathrooms, pipe size and bath fittings, then pick the Grundfos model whose curve covers both.',
        table: FIXTURE_FLOWS,
        more: [
          'Example: two bathrooms used together, each with a standard shower (10 L/min) and one with a 12-inch rain shower (20 L/min), need about 30 litres per minute, or 1.8 m³/h. Pumping from a ground sump to a G+2 top floor typically needs 25–32 m of head. A CM 3 or CM 5 model covers that comfortably.',
        ],
      },
      {
        q: 'How much head does my building need?',
        a: 'For a pump that lifts water from a ground-level sump to the top floor, add the height of the highest outlet, 15–20 m of pressure at the outlet, and about 10% for pipe friction. Boosters fitted after an overhead tank need less, because the tank already provides some height.',
        table: HEAD_EXAMPLES,
      },
      {
        q: 'Which areas of Bangalore do you deliver to?',
        a: `We deliver Grundfos pumps the same day to every part of Bengaluru, including ${BLR_AREAS}. Delivery charges depend on the distance from our Magadi Road shop.`,
      },
      {
        q: 'Do you deliver pressure pumps across Karnataka?',
        a: `Yes. We deliver to any address in Karnataka, including ${KA_CITIES}. Pump selection is done by phone or WhatsApp, so you do not need to visit the shop.`,
      },
    ],
    products: ['scala2', 'cm-domestic-pressure-booster', 'upa', 'cme-booster', 'cm-twin-booster', 'cmbe-twin-booster'],
    howTo: true,
    localBusiness: true,
    faqs: [
      FAQ_PRICE,
      {
        q: 'Which is the best pressure pump for a house in Bangalore?',
        a: 'For most houses a Grundfos SCALA2 or a CM booster with a pressure tank. For a single weak shower, a UPA inline booster is enough. We confirm the model after asking about your floors, bathrooms, pipe size and bath fittings.',
      },
      FAQ_COMMISSION,
      FAQ_INSTALL,
      FAQ_DELIVERY,
    ],
    related: [
      { to: '/pressure-pump-for-home', label: 'Pressure pump for a house' },
      { to: '/pressure-pump-for-apartment', label: 'Pressure pump for an apartment building' },
      { to: '/booster-pump-for-building', label: 'Booster pump sizing for buildings' },
      { to: '/grundfos-pressure-pumps', label: 'Grundfos pressure pump range' },
    ],
  },

  {
    path: '/pressure-pump-for-home',
    title: 'Pressure Pump for Home | Grundfos Booster Guide | Ganga',
    description:
      'Choose the right pressure pump for your house: SCALA2, CM booster or UPA, sized by bathrooms and fittings. Grundfos distributor pricing, Karnataka delivery.',
    h1: 'Pressure pump for a home: which Grundfos booster fits your house?',
    breadcrumb: 'Pressure pump for home',
    updated: UPDATED,
    intro: [
      'Most independent houses need a whole-house booster such as the Grundfos SCALA2 or a CM booster with pressure tank, fitted after the overhead tank or sump. If only one shower is weak, a small Grundfos UPA inline booster on that line is enough.',
      'The right model depends on the number of bathrooms, the type of showers and the pipe size. Send us those details and we recommend the exact Grundfos model with our distributor price.',
    ],
    sections: [
      {
        q: 'Do I need a pressure pump for my house?',
        a: 'You need one if showers on the upper floors are weak, a rain shower or body jets do not work properly, or the flow drops when two bathrooms are used together. If only one tap is weak, first check its aerator, valve and pipe for blockages.',
      },
      {
        q: 'SCALA2, CM booster or UPA: which is right for my home?',
        a: 'UPA is for one shower or tap. SCALA2 is a compact all-in-one booster for the whole house, with an IE5 motor and dry-run protection. The CM booster with pressure tank suits bigger houses and heavy fittings such as rain showers and body jets, with head up to 58 m and flow up to 15 m³/h.',
        table: {
          head: ['', 'Grundfos UPA', 'Grundfos SCALA2', 'Grundfos CM booster + tank'],
          rows: [
            ['Serves', 'One shower or tap', 'Whole house', 'Whole house or small building'],
            ['Key figures', 'Max head 16 m, max flow 4,400 L/h, 120–250 W', 'IE5 motor, dry-run protection', 'Head up to 58 m, flow up to 15 m³/h, up to 2.5 hp'],
            ['Pressure tank', 'Not needed', 'Not needed', '24 L to 100 L tank'],
            ['Typical use', 'Bathroom below the tank', '2–4 bathrooms, standard showers', 'Rain showers, body jets, villas'],
          ],
        },
      },
      {
        q: 'How do I size a booster pump for my bathrooms?',
        a: 'Add up the fittings that run at the same time. A standard shower uses about 9–12 litres a minute, a rain shower 15–25, and each body jet 4–6. The total sets the flow; the height of the top bathroom plus 15–20 m of outlet pressure sets the head.',
        table: FIXTURE_FLOWS,
      },
      {
        q: 'Where is a home pressure pump fitted?',
        a: 'Usually on the outlet line of the overhead tank on the terrace, so it boosts the water going down to every bathroom. It can also draw from a sump or the city supply. SCALA2 can be fitted outdoors under a canopy that keeps direct sunlight off it.',
      },
    ],
    products: ['scala2', 'scala1', 'cm-domestic-pressure-booster', 'cmb-with-pm1', 'upa', 'cme-booster'],
    howTo: true,
    faqs: [
      FAQ_PRICE,
      {
        q: 'Can one pump boost all the bathrooms in my house?',
        a: 'Yes. A whole-house booster such as SCALA2 or a CM booster is fitted on the main line from the overhead tank, so every bathroom gets the boosted pressure.',
      },
      {
        q: 'Do I need a pressure tank with my booster?',
        a: 'A CM booster is supplied with a 24 L to 100 L pressure tank so it starts and stops less often. SCALA2 and CMB with Pressure Manager work without a separate tank.',
      },
      FAQ_COMMISSION,
      FAQ_INSTALL,
    ],
    related: [
      { to: '/blogs/best-booster-pump-home', label: 'SCALA2 vs CM vs UPA compared' },
      { to: '/pressure-pumps-bangalore', label: 'Pressure pumps in Bangalore' },
      { to: '/blogs/grundfos-scala2-review', label: 'Grundfos SCALA2 review' },
      { to: '/pump-selection', label: 'Send your house details' },
    ],
  },

  {
    path: '/pressure-pump-for-apartment',
    title: 'Pressure Pump for Apartment Buildings | Grundfos | Ganga',
    description:
      'Pressure pumps for apartment buildings: Grundfos CM Twin and CMBE Twin booster sets with backup pumps. Sizing help, distributor pricing, Karnataka delivery.',
    h1: 'Pressure pump for an apartment building',
    breadcrumb: 'Pressure pump for apartments',
    updated: UPDATED,
    intro: [
      'An apartment building needs a booster system that keeps water flowing to every flat even at peak hours and even if one pump stops. For most buildings that means a Grundfos twin booster set: a CM Twin Booster, or a CMBE Twin Booster when the association wants constant pressure and lower power use.',
      'We size the set from the number of floors, flats and bathrooms, and the pipe size of the riser. Apartment associations get distributor pricing and delivery anywhere in Karnataka.',
    ],
    sections: [
      {
        q: 'Should the building or each flat buy a booster?',
        a: 'A central booster for the building is the better fix when many flats complain, because it treats the cause at the riser. A small booster inside one flat (UPA or SCALA2) suits a single owner whose flat sits just below the overhead tank when the rest of the building is fine.',
        links: [{ to: '/blogs/best-water-pressure-pump-apartment-bangalore', label: 'Booster for a single flat' }],
      },
      {
        q: 'Why do apartments use twin booster pumps?',
        a: 'Two pumps in parallel mean water supply continues if one pump fails or is being serviced. The Grundfos CM Twin Booster alternates the pumps at every start, cascades the second pump in at high demand, and comes pre-assembled with manifolds, valves, gauge, pressure switch and base frame.',
      },
      {
        q: 'CM Twin or CMBE Twin: which should our association choose?',
        a: 'CM Twin is the fixed-speed workhorse with a control cabinet. CMBE Twin has two variable-speed pumps with IE5 motors that hold a constant pressure, share running hours and add the second pump only when needed: head up to 62 m and flow up to 2 × 7 m³/h.',
        table: {
          head: ['', 'Grundfos CM Twin Booster', 'Grundfos CMBE Twin Booster'],
          rows: [
            ['Pumps', 'Two fixed-speed CM pumps', 'Two variable-speed CMBE pumps'],
            ['Pressure', 'Pressure-switch control, cascade', 'Constant pressure via built-in speed control'],
            ['Backup', 'Supply continues if one pump fails', 'Supply continues; second pump cuts in with demand'],
            ['Typical buildings', 'Apartments, hotels, hospitals, schools', 'Mid-size apartments, villas, offices'],
          ],
        },
      },
      {
        q: 'What details do you need to size an apartment booster?',
        a: 'Number of floors and flats, bathrooms per flat, the riser and branch pipe sizes, where the sump and overhead tank are, and whether flats have rain showers or body jets. With these we calculate peak flow and head and recommend the twin set.',
        table: HEAD_EXAMPLES,
      },
    ],
    products: ['cm-twin-booster', 'cmbe-twin-booster', 'cm-domestic-pressure-booster', 'pressure-tank-gt'],
    howTo: true,
    faqs: [
      FAQ_PRICE,
      {
        q: 'Can a booster pump fix low pressure on the top floors of an apartment?',
        a: 'Yes. Top floors sit closest to the overhead tank and get the least gravity pressure. A booster on the tank outlet or riser raises pressure for those floors; a twin set does it for the whole building with a backup pump.',
      },
      FAQ_COMMISSION,
      FAQ_INSTALL,
      FAQ_DELIVERY,
    ],
    related: [
      { to: '/booster-pump-for-building', label: 'Booster pump sizing for buildings' },
      { to: '/blogs/how-to-increase-water-pressure-apartment', label: 'How to increase pressure in an apartment' },
      { to: '/product/cm-twin-booster', label: 'Grundfos CM Twin Booster' },
      { to: '/product/cmbe-twin-booster', label: 'Grundfos CMBE Twin Booster' },
    ],
  },

  {
    path: '/booster-pump-for-building',
    title: 'Booster Pump for Buildings | Grundfos CM Sizing | Ganga',
    description:
      'Size a booster pump for a building with the Grundfos CM model table: head, flow and power for 18 models. Authorised distributor, delivery across Karnataka.',
    h1: 'Booster pump for a building: sizing with the Grundfos CM range',
    breadcrumb: 'Booster pump for buildings',
    updated: UPDATED,
    intro: [
      'A building booster must deliver the peak flow of all fittings used together, at enough head to reach the top floor with good pressure. The Grundfos CM range covers 18 models from 0.3 kW to 1.7 kW, with maximum head from 16 m to 59 m and flow up to 14 m³/h.',
      'Use the tables below to see what your building needs, then send us the details and we confirm the model and our distributor price.',
    ],
    sections: [
      {
        q: 'How do I work out the head my building needs?',
        a: 'Head = height of the highest outlet above the pump + the pressure you want at that outlet (15–20 m for good showers) + friction in the pipes (roughly 10%). A G+3 building pumping from a ground sump typically needs 28–35 m.',
        table: HEAD_EXAMPLES,
      },
      {
        q: 'How do I work out the flow my building needs?',
        a: 'Add the flow of the fittings likely to run at the same time at peak hour. Not every bathroom runs at once, so multi-flat buildings use a diversity factor; we apply it when sizing. Rain showers and body-jet panels raise the peak sharply.',
        table: FIXTURE_FLOWS,
      },
      {
        q: 'Which Grundfos CM model gives the head and flow I need?',
        a: 'Pick the smallest model whose maximum head is above your required head and whose curve still gives enough head at your peak flow. CM 1 models suit low flows, CM 3 and CM 5 most houses and small buildings, and CM 10 higher flows.',
        table: CM_TABLE,
        links: [{ to: '/product/cm-domestic-pressure-booster', label: 'Full CM performance curves' }],
      },
      {
        q: 'When should a building use a twin booster instead of one pump?',
        a: 'When a pump stoppage would leave many people without water: apartments, hotels, hospitals and schools. A twin set alternates two pumps and keeps supply going if one fails.',
      },
      {
        q: 'Why fit a pressure tank with a booster?',
        a: 'A diaphragm pressure tank stores a little water under pressure, so small draws such as a tap or a flush are supplied from the tank and the pump starts far less often. CM boosters are used with 24 L to 100 L tanks.',
      },
    ],
    products: ['cm-domestic-pressure-booster', 'cm-twin-booster', 'cmbe-twin-booster', 'cme-booster', 'pressure-tank-gt'],
    howTo: true,
    faqs: [
      FAQ_PRICE,
      {
        q: 'What size booster pump does a G+3 building need?',
        a: 'Pumping from a ground sump, a G+3 building typically needs 28–35 m of head. The flow depends on the number of flats, bathrooms and showers used together. Share those details and we confirm the CM or twin model.',
      },
      FAQ_COMMISSION,
      FAQ_INSTALL,
      FAQ_DELIVERY,
    ],
    related: [
      { to: '/pressure-pump-for-apartment', label: 'Pressure pump for apartment buildings' },
      { to: '/grundfos-pressure-pumps', label: 'Grundfos pressure pump range' },
      { to: '/pressure-pumps-bangalore', label: 'Pressure pumps in Bangalore' },
      { to: '/pump-selection', label: 'Send your building details' },
    ],
  },

  {
    path: '/grundfos-pressure-pumps',
    title: 'Grundfos Pressure Pumps & Boosters | Authorised Distributor',
    description:
      'The full Grundfos pressure booster range: SCALA, CM, CME, CMB, twin boosters, UPA and JP. Buy from an authorised Grundfos distributor in Bengaluru.',
    h1: 'Grundfos pressure pumps: the complete booster range',
    breadcrumb: 'Grundfos pressure pumps',
    updated: UPDATED,
    intro: [
      'Grundfos makes pressure boosters for every home and building size, from the small UPA inline booster to CMBE twin sets for apartment blocks. All of them are available from Ganga Electrical & Hardwares, an authorised Grundfos distributor in Bengaluru since 2006.',
      'Buying from an authorised distributor means genuine stock, the full Grundfos manufacturer warranty, distributor pricing, and free commissioning (pressure setting) of every Grundfos pressure booster by Grundfos.',
    ],
    sections: [
      {
        q: 'Which Grundfos pressure pumps are available?',
        a: 'Ten pressure-boosting products: SCALA1, SCALA2, CM Booster, CMB with Pressure Manager, CME, CM Twin, CMBE Twin, UPA, JP 3-42 with PM switch, and the SQE submersible booster.',
        table: BOOSTER_TABLE,
      },
      {
        q: 'What is the difference between SCALA2 and a CM booster?',
        a: 'SCALA2 is a compact all-in-one home booster with an IE5 motor, intelligent control and dry-run protection, and needs no separate tank. A CM booster is a horizontal multistage pump with stainless steel wetted parts, sold with a 24–100 L pressure tank, for bigger houses and heavier fittings (head up to 58 m).',
        links: [{ to: '/blogs/best-booster-pump-home', label: 'Full comparison' }],
      },
      {
        q: 'What does CME or CMBE mean?',
        a: 'The E stands for electronic speed control. A CME or CMBE pump changes its speed to hold a constant pressure as demand changes, instead of switching on and off, which also saves energy.',
      },
      {
        q: 'How do I know a Grundfos pump is genuine?',
        a: 'Buy from a distributor listed by Grundfos. Ganga Electrical & Hardwares appears on Grundfos India’s DBS southern distributors list, and every pump we supply carries the Grundfos manufacturer warranty.',
        links: [{ to: '/grundfos-distributor-bangalore', label: 'Grundfos distributor in Bangalore' }],
      },
    ],
    products: productsByCategory('pressure-boosting').map((p) => p.slug),
    productsHeading: 'Grundfos pressure boosters',
    howTo: true,
    faqs: [
      FAQ_PRICE,
      FAQ_COMMISSION,
      {
        q: 'Is the Grundfos SCALA2 good for home use?',
        a: 'Yes. SCALA2 is built for homes: it boosts from city mains, storage tanks or a roof tank, has an IE5 motor and dry-run protection, and can be fitted outdoors under a canopy.',
      },
      FAQ_INSTALL,
      FAQ_DELIVERY,
    ],
    related: [
      { to: '/products', label: 'All 30 Grundfos products' },
      { to: '/pressure-pump-for-home', label: 'Pressure pump for a house' },
      { to: '/booster-pump-for-building', label: 'Booster pump sizing for buildings' },
      { to: '/grundfos-distributor-bangalore', label: 'Authorised Grundfos distributor' },
    ],
  },

  {
    path: '/submersible-pumps-bangalore',
    title: 'Grundfos Submersible & Borewell Pumps Bangalore | Ganga',
    description:
      'Grundfos SP borewell, SmART SUB openwell and SQE constant-pressure submersible pumps. Authorised distributor in Bengaluru, delivery across Karnataka.',
    h1: 'Grundfos submersible and borewell pumps in Bangalore',
    breadcrumb: 'Submersible pumps',
    updated: UPDATED,
    intro: [
      'For a borewell, the Grundfos SP is an all-stainless-steel submersible with a rewindable motor. For a sump or open well filling an overhead tank, the SmART SUB openwell submersible is the usual choice. If you want constant pressure straight from a borewell or sump to the house, the SQE does that with built-in electronic control.',
      'Ganga Electrical & Hardwares is an authorised Grundfos distributor. We select the model from your borewell details and deliver anywhere in Karnataka.',
    ],
    sections: [
      {
        q: 'Which submersible pump is right for a borewell?',
        a: 'The Grundfos SP: a complete stainless steel pump with a tamper-proof strainer, modular design and rewindable motor. The model depends on borewell depth, water level, yield and how far and high the water must go.',
        points: [
          'Borewell depth and casing diameter',
          'Static and pumping water level (from your borewell report)',
          'Yield of the borewell (litres per hour)',
          'Distance and height from the borewell to the tank',
          'Single-phase or three-phase power supply',
        ],
      },
      {
        q: 'Which pump fills an overhead tank from a sump?',
        a: 'The Grundfos SmART SUB openwell submersible: head up to 55 m, flow up to 70 m³/h and up to 10 hp, with a rewindable motor and a starter box supplied with single-phase models. A self-priming JP jet pump is the alternative when the pump must sit outside the sump.',
      },
      {
        q: 'Can I get constant pressure directly from a borewell?',
        a: 'Yes. The Grundfos SQE is a submersible with electronic constant-pressure control: placed in the borewell, sump or tank, it supplies water at steady pressure directly to the house without an overhead tank.',
      },
      {
        q: 'How long does a submersible pump last?',
        a: 'Life depends on water quality, sand content, voltage stability and correct sizing. Stainless steel construction and dry-run protection with a Grundfos pump controller (GIDPC or DPC) help protect it from the most common failures.',
        links: [{ to: '/products#control-panel', label: 'Grundfos pump controllers' }],
      },
    ],
    products: ['sp', 'smart-sub', 'sqe-submersible-booster', 'jp-3-42-pm-start', 'gidpc-dot', 'dpc-aio'],
    productsHeading: 'Grundfos submersible pumps and controllers',
    howTo: true,
    faqs: [
      {
        q: 'What is the price of a Grundfos borewell pump?',
        a: 'It depends on the borewell depth, water level and yield. Share those details on call (+91 98455 53322) or WhatsApp (+91 99860 82495) and we give our distributor price for the right SP model.',
      },
      {
        q: 'Do you install borewell pumps?',
        a: 'No. We select and deliver the pump; a borewell technician lowers and connects it. Warranty service is handled by Grundfos.',
      },
      FAQ_DELIVERY,
      {
        q: 'What protects a submersible pump from dry running?',
        a: 'A pump controller such as the Grundfos GIDPC or DPC AIO stops the pump when water runs out and protects it from overload and voltage problems.',
      },
    ],
    related: [
      { to: '/product/sp', label: 'Grundfos SP borewell pump' },
      { to: '/product/smart-sub', label: 'Grundfos SmART SUB' },
      { to: '/product/sqe-submersible-booster', label: 'Grundfos SQE' },
      { to: '/products#water-transfer', label: 'All water transfer pumps' },
    ],
  },
];

// ---------- blog posts ----------
const POST_DATE = { published: '2026-11-28', modified: '2026-11-28' };

export const POSTS: Guide[] = [
  {
    path: '/blogs/pressure-pumps-in-bangalore',
    title: 'Pressure Pump Buying Checklist: 7 Things to Check',
    description:
      'Seven checks before you buy a pressure pump: flow, head, fittings, pipe size, tank, dry-run protection and genuine warranty. A Grundfos distributor’s guide.',
    h1: 'Pressure pump buying checklist: 7 things to check before you buy',
    breadcrumb: 'Pressure pump buying checklist',
    article: POST_DATE,
    intro: [
      'Most pressure pump problems come from buying the wrong size: too small and showers stay weak, too large and the pump cycles, wastes power and wears out. These seven checks, the same ones we use when selecting Grundfos pumps for customers, make sure you buy the right one.',
    ],
    sections: [
      { q: '1. How much flow do your fittings need?', a: 'Add the fittings that run together: standard showers 9–12 L/min, rain showers 15–25 L/min, body jets 4–6 L/min each. The total is the flow the pump must deliver.', table: FIXTURE_FLOWS },
      { q: '2. How much head (pressure) is needed?', a: 'Height of the top outlet above the pump, plus 15–20 m of pressure at the outlet, plus about 10% friction. 1 bar is about 10 m of head.', table: HEAD_EXAMPLES },
      { q: '3. What pipe size feeds the bathrooms?', a: 'A half-inch line limits flow no matter how strong the pump is. Rain showers and body-jet panels usually need three-quarter-inch or larger feeds. Tell us your pipe sizes so the pump matches them.' },
      { q: '4. Where will the pump draw water from?', a: 'From the overhead tank outlet, a sump, a borewell or the city supply. This decides between a booster such as SCALA2 or CM, a jet pump, or a submersible like SQE.' },
      { q: '5. Do you need a pressure tank or constant pressure?', a: 'CM boosters work with a 24–100 L pressure tank to cut pump starts. SCALA2, CMB with Pressure Manager and CME/CMBE hold pressure without a separate tank.' },
      { q: '6. Is it protected against dry running?', a: 'Tanks run dry. Choose a pump with dry-run protection (SCALA1, SCALA2, CMB with PM1, CMBE Twin) or add a Grundfos pump controller.' },
      { q: '7. Is it genuine, with a manufacturer warranty?', a: 'Buy from an authorised Grundfos distributor so you get genuine stock, the Grundfos warranty and free Grundfos commissioning for pressure boosters.' },
    ],
    products: ['scala2', 'cm-domestic-pressure-booster', 'upa'],
    howTo: true,
    faqs: [FAQ_PRICE, FAQ_COMMISSION, FAQ_INSTALL],
    related: [
      { to: '/pressure-pumps-bangalore', label: 'Pressure pumps in Bangalore' },
      { to: '/pressure-pump-for-home', label: 'Pressure pump for a house' },
      { to: '/booster-pump-for-building', label: 'Booster pump sizing for buildings' },
    ],
  },
  {
    path: '/blogs/best-water-pressure-pump-apartment-bangalore',
    title: 'Best Pressure Pump for an Apartment Flat | Ganga Pumps',
    description:
      'Weak shower in your flat? How flat owners choose between a Grundfos UPA and SCALA2, when the building needs a central booster, and what to check first.',
    h1: 'Best water pressure pump for an apartment flat',
    breadcrumb: 'Pressure pump for a flat',
    article: POST_DATE,
    intro: [
      'For a single flat, the best pressure pump is usually a Grundfos UPA if only one shower is weak, or a Grundfos SCALA2 if the whole flat lacks pressure. Flats on the top floors, just below the overhead tank, are the most affected because they get the least gravity pressure.',
    ],
    sections: [
      { q: 'Why is pressure weak in top-floor flats?', a: 'Water reaches the flats by gravity from the overhead tank. The top floor may be only 2–4 m below the tank, which gives roughly 0.2–0.4 bar: fine for a tap, too weak for a shower.' },
      { q: 'UPA or SCALA2 for my flat?', a: 'UPA is a small inline booster for one shower or tap: max head 16 m, max flow 4,400 L/h, 120–250 W. SCALA2 boosts the whole flat with an IE5 motor and dry-run protection.' },
      { q: 'Do I need the association’s permission?', a: 'A booster inside your flat on your own line usually does not affect neighbours, but check your association’s rules. If many flats are affected, a central twin booster for the building is the better fix.', links: [{ to: '/pressure-pump-for-apartment', label: 'Central boosters for apartment buildings' }] },
      { q: 'What should I check before buying?', a: 'Clean aerators and shower heads, open all valves fully, and check for airlocks after the tank ran dry. If the weak flow stays, note your bathroom count and fittings and send them to us for a recommendation.' },
    ],
    products: ['upa', 'scala2', 'scala1'],
    howTo: true,
    faqs: [FAQ_PRICE, FAQ_INSTALL, FAQ_DELIVERY],
    related: [
      { to: '/blogs/how-to-increase-water-pressure-apartment', label: 'How to increase water pressure in an apartment' },
      { to: '/pressure-pump-for-apartment', label: 'Pressure pump for apartment buildings' },
      { to: '/product/upa', label: 'Grundfos UPA' },
    ],
  },
  {
    path: '/blogs/how-to-increase-water-pressure-apartment',
    title: 'How to Increase Water Pressure in an Apartment',
    description:
      'Step-by-step fixes for low water pressure in an apartment: aerators, valves, airlocks, pipe size, then the right Grundfos booster pump if you still need one.',
    h1: 'How to increase water pressure in an apartment',
    breadcrumb: 'Increase water pressure',
    article: POST_DATE,
    intro: [
      'Start with the free fixes: clean aerators and shower heads, open every valve fully, clear airlocks, and check the overhead tank level. If pressure is still weak, especially on the top floors, a correctly sized booster pump is the reliable fix.',
    ],
    sections: [
      { q: 'Step 1: Are aerators or shower heads blocked?', a: 'Bangalore water often leaves scale. Unscrew aerators and shower heads, soak them in vinegar, rinse and refit. This alone can restore a lot of flow.' },
      { q: 'Step 2: Are all valves fully open?', a: 'Check the main valve at the tank outlet, the valve for your flat and the angle valves under basins and behind showers. One half-closed valve can halve the flow.' },
      { q: 'Step 3: Is there an airlock?', a: 'After a tank runs dry, air can stay trapped in pipes. Open the highest and lowest taps together for a minute to push it out.' },
      { q: 'Step 4: Is the pipe too small?', a: 'A half-inch line to an upper bathroom limits flow for rain showers and body jets. A plumber can tell you the pipe size; we size the pump to match it.' },
      { q: 'Step 5: Fit the right booster pump', a: 'If the flat or building is simply too close to the overhead tank, add a booster: UPA for one shower, SCALA2 for a whole flat, or a CM Twin or CMBE Twin for the whole building.' },
    ],
    products: ['upa', 'scala2', 'cm-twin-booster'],
    howTo: true,
    faqs: [
      { q: 'Will a bigger pipe increase water pressure?', a: 'A bigger pipe increases the flow you can get, but it does not create pressure. If the outlet is close below the tank, you still need a booster pump.' },
      FAQ_PRICE,
      FAQ_INSTALL,
    ],
    related: [
      { to: '/blogs/best-water-pressure-pump-apartment-bangalore', label: 'Best pressure pump for a flat' },
      { to: '/pressure-pump-for-apartment', label: 'Pressure pump for apartment buildings' },
      { to: '/pressure-pumps-bangalore', label: 'Pressure pumps in Bangalore' },
    ],
  },
  {
    path: '/blogs/best-booster-pump-home',
    title: 'SCALA2 vs CM vs UPA: Best Booster Pump for Home',
    description:
      'Grundfos SCALA2, CM booster or UPA? A side-by-side comparison of the three most popular home booster pumps, with figures from the Grundfos catalogue.',
    h1: 'SCALA2 vs CM vs UPA: which Grundfos booster is best for your home?',
    breadcrumb: 'SCALA2 vs CM vs UPA',
    article: POST_DATE,
    intro: [
      'Choose UPA for one weak shower, SCALA2 for a typical house that wants a compact all-in-one booster, and a CM booster with pressure tank for larger houses or heavy fittings like rain showers and body jets.',
    ],
    sections: [
      {
        q: 'How do the three compare?',
        a: 'They are built for different loads, from one shower (UPA) to a whole villa (CM).',
        table: {
          head: ['', 'UPA', 'SCALA2', 'CM booster + tank'],
          rows: [
            ['Serves', 'One shower or tap', 'Whole house', 'Whole house / small building'],
            ['Head', 'Max 16 m', 'See datasheet', 'Up to 58 m'],
            ['Flow', 'Max 4,400 L/h', 'See datasheet', 'Up to 15 m³/h'],
            ['Power', '120–250 W', 'IE5 motor', 'Up to 2.5 hp'],
            ['Protection', 'Compact inline', 'Dry-run protection', 'Thermal protection in motor'],
            ['Tank', 'None', 'None', '24–100 L'],
          ],
        },
      },
      { q: 'When is SCALA2 the best choice?', a: 'For most houses with standard showers. It is compact, controls itself, protects itself against dry running and boosts from mains, storage or a roof tank.', links: [{ to: '/blogs/grundfos-scala2-review', label: 'SCALA2 review' }] },
      { q: 'When is a CM booster the better choice?', a: 'When the house has rain showers, body jets or shower panels, many bathrooms, or needs more head. The CM range has 18 models up to 58 m head.', links: [{ to: '/product/cm-domestic-pressure-booster', label: 'CM model table' }] },
      { q: 'When is UPA enough?', a: 'When only one shower or tap is weak. It fits on that pipe and uses 120–250 W.' },
    ],
    products: ['upa', 'scala2', 'cm-domestic-pressure-booster'],
    howTo: true,
    faqs: [FAQ_PRICE, FAQ_COMMISSION, FAQ_INSTALL],
    related: [
      { to: '/pressure-pump-for-home', label: 'Pressure pump for a house' },
      { to: '/grundfos-pressure-pumps', label: 'All Grundfos pressure pumps' },
    ],
  },
  {
    path: '/blogs/grundfos-scala2-review',
    title: 'Grundfos SCALA2 Review: Features, Uses and Who It Suits',
    description:
      'Grundfos SCALA2 review from an authorised distributor: IE5 motor, dry-run protection, outdoor use, where it fits best, and when to choose a CM booster.',
    h1: 'Grundfos SCALA2 review: is it the right home booster?',
    breadcrumb: 'Grundfos SCALA2 review',
    article: POST_DATE,
    image: '/products/scala2.webp',
    intro: [
      'The Grundfos SCALA2 is a compact, intelligent home booster pump with an IE5 motor, dry-run protection and a simple control panel. It suits most houses with standard showers. Homes with rain showers, body-jet panels or many bathrooms are often better served by a CM booster.',
    ],
    sections: [
      { q: 'What are the SCALA2’s main features?', a: 'IE5 motor, intelligent pump control, dry-run protection, a simple control panel, compact size and easy installation.', points: ['IE5 motor', 'Intelligent pump control', 'Dry-run protection', 'Simple control panel', 'Outdoor-ready under a canopy', 'Compact, easy installation'] },
      { q: 'Where can the SCALA2 be used?', a: 'It boosts pressure from city water mains, from storage tanks such as a sump, or from a roof tank. It can be fitted outdoors if a canopy keeps direct sunlight off it.' },
      { q: 'What is the difference between SCALA1 and SCALA2?', a: 'SCALA1 adds Bluetooth control and monitoring from a phone with the Grundfos GO app and can also fill an overhead tank. SCALA2 is the intelligent booster with an IE5 motor.' },
      { q: 'When should you choose something else?', a: 'For one weak shower a UPA is enough. For rain showers, body jets or many bathrooms, a CM booster with pressure tank gives more head and flow.' },
    ],
    products: ['scala2', 'scala1', 'cm-domestic-pressure-booster'],
    howTo: true,
    faqs: [
      { q: 'What is the price of the Grundfos SCALA2?', a: 'Call +91 98455 53322 or WhatsApp +91 99860 82495 for our current distributor price. We confirm SCALA2 is right for your house first.' },
      FAQ_COMMISSION,
      FAQ_INSTALL,
    ],
    related: [
      { to: '/product/scala2', label: 'Grundfos SCALA2 product page' },
      { to: '/blogs/best-booster-pump-home', label: 'SCALA2 vs CM vs UPA' },
    ],
  },
  {
    path: '/blogs/water-pressure-pump-installation-bangalore',
    title: 'Pressure Pump Installation: What Your Plumber Needs',
    description:
      'Getting a pressure pump fitted: what your plumber needs, where the pump goes, electrical points, and how free Grundfos commissioning works after installation.',
    h1: 'Installing a pressure pump: what your plumber needs to know',
    breadcrumb: 'Pressure pump installation',
    article: POST_DATE,
    intro: [
      'Ganga Electrical & Hardwares supplies and delivers Grundfos pumps; your own plumber and electrician install them. Then Grundfos’s service team commissions (sets the pressure on) every Grundfos pressure booster free of charge. This checklist helps the installation go right the first time.',
    ],
    sections: [
      { q: 'Where should the pump be fitted?', a: 'On the outlet line of the overhead tank, or next to the sump it draws from, on a level base with space around it for service. Keep it out of direct sunlight; SCALA2 needs a canopy outdoors.' },
      { q: 'What plumbing does the installation need?', a: 'Isolation valves on both sides, a non-return valve, unions for easy removal, pipe sizes that match the pump connections, and a bypass if you want gravity supply during a power cut.' },
      { q: 'What electrical work is needed?', a: 'A dedicated, earthed power point with a suitable MCB, and stable voltage. Three-phase twin sets need a three-phase supply to the control cabinet.' },
      { q: 'How does free Grundfos commissioning work?', a: 'Once the pump is installed and connected, Grundfos’s service engineer visits to set and check the pressure, free of charge for every Grundfos pressure booster. We help you arrange it.' },
    ],
    products: ['scala2', 'cm-domestic-pressure-booster', 'cm-twin-booster'],
    howTo: true,
    faqs: [
      FAQ_INSTALL,
      FAQ_COMMISSION,
      { q: 'Who handles warranty service?', a: 'Grundfos. Every pump we supply is genuine and carries the Grundfos manufacturer warranty, serviced by Grundfos’s service network.' },
    ],
    related: [
      { to: '/pressure-pumps-bangalore', label: 'Pressure pumps in Bangalore' },
      { to: '/pump-selection', label: 'Pump selection form' },
    ],
  },
];

export const findGuide = (path: string) => [...GUIDES, ...POSTS].find((g) => g.path === path);

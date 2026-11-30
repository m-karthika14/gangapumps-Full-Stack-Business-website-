// Phase 1 content: model comparisons, problem guides and support pages, rendered by GuidePage.
// Rules (owner): simple English; product facts only from src/data/catalog/grundfos.ts or the owner;
// general engineering figures are labelled "typical"; no invented details about the business.
import type { Guide, GuideSection } from './guides';

const UPDATED = '2026-11-29';

const PHONE = '+91 98455 53322';
const WHATSAPP = '+91 99860 82495';

const FAQ_BUY = {
  q: 'Where can I buy it in Bangalore?',
  a: `From Ganga Electrical & Hardwares, an authorised Grundfos distributor on Magadi Road, Bengaluru. Call ${PHONE} or WhatsApp ${WHATSAPP}. We deliver the same day in Bengaluru and anywhere in Karnataka.`,
};
const FAQ_WARRANTY = {
  q: 'Does it come with a warranty?',
  a: 'Yes. Every Grundfos pump we supply comes with a 2-year warranty, and Grundfos handles warranty service.',
};
const FAQ_PRESSURE_SETTING = {
  q: 'Is pressure setting included?',
  a: 'Yes. After your plumber fits the pump, Grundfos sets the pressure on every Grundfos pressure booster for free.',
};

const FIXTURE_FLOWS: GuideSection['table'] = {
  caption: 'Typical flow per fitting. Your actual fittings decide the final figure.',
  head: ['Fitting', 'Typical flow'],
  rows: [
    ['Wash basin or kitchen tap', '6–8 litres/min'],
    ['Standard shower', '9–12 litres/min'],
    ['Ceiling / rain shower (10–12 inch)', '15–25 litres/min'],
    ['Body jet (each)', '4–6 litres/min'],
    ['Shower panel (all outlets on)', '20–35 litres/min'],
  ],
};

// ======================= MODEL COMPARISONS =======================
export const COMPARISONS: Guide[] = [
  {
    hub: 'compare',
    path: '/compare/scala1-vs-scala2',
    title: 'Grundfos SCALA1 vs SCALA2: Which Should You Buy?',
    description:
      'Grundfos SCALA1 or SCALA2? Compare Bluetooth control, IE5 motor, dry-run protection and uses, and see which home booster suits your house.',
    h1: 'Grundfos SCALA1 vs SCALA2: which home booster should you buy?',
    breadcrumb: 'SCALA1 vs SCALA2',
    updated: UPDATED,
    quickAnswer:
      'Choose SCALA2 for a simple, energy-efficient whole-house booster with an IE5 motor. Choose SCALA1 if you want to control and check the pump from your phone over Bluetooth.',
    intro: [
      'SCALA1 and SCALA2 are both compact, all-in-one Grundfos boosters for homes, and both protect themselves against dry running. The main differences are phone control (SCALA1) and the IE5 motor with intelligent control (SCALA2).',
    ],
    sections: [
      {
        q: 'How do SCALA1 and SCALA2 compare?',
        a: 'Both boost water pressure from city mains, a sump or storage tank, or a roof tank. Here are the differences listed in the Grundfos catalogue.',
        table: {
          head: ['', 'SCALA1', 'SCALA2'],
          rows: [
            ['Control', 'Bluetooth, with the Grundfos GO app', 'Intelligent pump control, simple control panel'],
            ['Motor', 'Not stated in the catalogue', 'IE5 motor'],
            ['Dry-run protection', 'Yes', 'Yes'],
            ['Boosts from', 'City mains, sump or storage tank, roof tank', 'City mains, storage tanks, roof tank'],
            ['Also listed for', 'Filling an overhead tank', 'Outdoor use under a canopy'],
          ],
        },
      },
      {
        q: 'When is SCALA2 the better choice?',
        a: 'When you want a quiet, efficient booster that runs itself for the whole house. IE5 is the highest efficiency class for electric motors, and the simple control panel means there is nothing to set up on a phone.',
      },
      {
        q: 'When is SCALA1 the better choice?',
        a: 'When you want to see and change the pump’s settings from your phone with the Grundfos GO app, or when you also want to use the pump to fill an overhead tank.',
      },
      {
        q: 'Is either one enough for rain showers or body jets?',
        a: 'For heavy fittings such as large rain showers, body jets or shower panels, a CM booster or a CMBE Twin Booster is often the better fit. We confirm this after we know your fittings and pipe size.',
        links: [{ to: '/help/weak-rain-shower-body-jets', label: 'Weak rain shower or body jets' }],
      },
    ],
    verdict:
      'For most houses with standard showers, buy the SCALA2. Pick the SCALA1 if phone control matters to you or you also need overhead-tank filling. For heavy bath fittings, ask us about a CM booster instead.',
    products: ['scala2', 'scala1', 'cm-domestic-pressure-booster'],
    howTo: true,
    faqs: [FAQ_BUY, FAQ_WARRANTY, FAQ_PRESSURE_SETTING],
    related: [
      { to: '/product/scala2', label: 'Grundfos SCALA2' },
      { to: '/product/scala1', label: 'Grundfos SCALA1' },
      { to: '/blogs/grundfos-scala2-review', label: 'Grundfos SCALA2 review' },
      { to: '/compare/upa-vs-scala2', label: 'UPA vs SCALA2' },
    ],
  },

  {
    hub: 'compare',
    path: '/compare/cm-vs-cme-vs-cmbe',
    title: 'Grundfos CM vs CME vs CMBE: Booster Pumps Compared',
    description:
      'Fixed-speed CM booster, speed-controlled CME, or the twin CMBE? Compare pressure control, tanks, backup and best uses for Grundfos CM boosters.',
    h1: 'Grundfos CM vs CME vs CMBE: which CM booster do you need?',
    breadcrumb: 'CM vs CME vs CMBE',
    updated: UPDATED,
    quickAnswer:
      'CM is the fixed-speed booster that works with a pressure tank. CME changes its speed to keep the pressure steady and save power. CMBE Twin has two speed-controlled pumps for bigger buildings that need a backup pump.',
    intro: [
      'All three use the same Grundfos CM multistage pump. The difference is how they control pressure: on/off with a tank (CM), variable speed (CME), or two variable-speed pumps working together (CMBE Twin). The letter E means electronic speed control.',
    ],
    sections: [
      {
        q: 'How are CM, CMB with PM1, CME and CMBE Twin different?',
        a: 'Here are the four CM-based boosters side by side, using figures from the Grundfos catalogue.',
        table: {
          head: ['', 'CM booster', 'CMB with PM1', 'CME', 'CMBE Twin'],
          rows: [
            ['Pressure control', 'On/off with pressure switch and tank', 'Pressure Manager, no tank', 'Variable speed, constant pressure', 'Two variable-speed pumps, constant pressure'],
            ['Pressure tank', '24 L to 100 L', 'Not needed', 'See datasheet', 'Not needed for control'],
            ['Backup pump', 'No', 'No', 'No', 'Yes'],
            ['Key figures', 'Head up to 58 m, flow up to 15 m³/h, up to 2.5 hp', 'See CM model table', 'Specifications on request', 'Head up to 62 m, flow up to 2 × 7 m³/h, 2 × 2 hp'],
            ['Best for', 'Apartments, bungalows, restaurants', 'Little space near the overhead tank', 'Houses and villas wanting constant pressure', 'Large houses, mid-size apartments, hotels'],
          ],
        },
      },
      {
        q: 'What does "variable speed" give me?',
        a: 'A variable-speed pump slows down when only one tap is open and speeds up when many are open. Pressure stays steady, and the pump uses less power than one that always runs at full speed.',
      },
      {
        q: 'When do I need the twin version?',
        a: 'When many people depend on the water supply, such as in an apartment building, hotel or school. With two pumps, water keeps flowing if one pump stops, and the pumps share the running hours.',
        links: [{ to: '/compare/cm-twin-vs-cmbe-twin', label: 'CM Twin vs CMBE Twin' }],
      },
    ],
    verdict:
      'For a house or small building on a budget, the CM booster with a pressure tank is the proven choice. If steady pressure and lower power use matter more, choose CME. For buildings that cannot be without water, choose the CMBE Twin Booster.',
    products: ['cm-domestic-pressure-booster', 'cmb-with-pm1', 'cme-booster', 'cmbe-twin-booster'],
    howTo: true,
    faqs: [
      { q: 'What does the E in CME and CMBE mean?', a: 'Electronic speed control. The pump changes its speed to keep the pressure constant as water use changes.' },
      FAQ_BUY,
      FAQ_PRESSURE_SETTING,
    ],
    related: [
      { to: '/booster-pump-for-building', label: 'CM model table and sizing' },
      { to: '/product/cm-domestic-pressure-booster', label: 'Grundfos CM booster' },
      { to: '/product/cmbe-twin-booster', label: 'Grundfos CMBE Twin Booster' },
    ],
  },

  {
    hub: 'compare',
    path: '/compare/cm-twin-vs-cmbe-twin',
    title: 'Grundfos CM Twin vs CMBE Twin Booster Compared',
    description:
      'Compare the Grundfos CM Twin and CMBE Twin booster sets for apartments and buildings: control, backup, motors, what is included and which to choose.',
    h1: 'Grundfos CM Twin vs CMBE Twin: which twin booster for your building?',
    breadcrumb: 'CM Twin vs CMBE Twin',
    updated: UPDATED,
    quickAnswer:
      'Both keep water flowing if one pump fails. CM Twin uses two fixed-speed pumps with a control cabinet. CMBE Twin uses two variable-speed IE5 pumps that hold a constant pressure and add the second pump only when needed.',
    intro: [
      'Twin booster sets are the usual choice for apartment buildings, hotels, hospitals and schools, where a pump stoppage would leave many people without water.',
    ],
    sections: [
      {
        q: 'How do CM Twin and CMBE Twin compare?',
        a: 'Figures and features below are from the Grundfos catalogue.',
        table: {
          head: ['', 'CM Twin Booster', 'CMBE Twin Booster'],
          rows: [
            ['Pumps', 'Two fixed-speed CM pumps', 'Two variable-speed CMBE pumps'],
            ['Control', 'Grundfos CS 201 (single phase) or Multi S (three phase)', 'Built-in speed controller (VFD)'],
            ['Pressure', 'Pressure switch, cascade control', 'Constant pressure'],
            ['Motors', 'Insulation class F, IP54 enclosure', 'IE5 permanent-magnet motors'],
            ['Key figures', 'Up to 100 starts/stops per hour', 'Head up to 62 m, flow up to 2 × 7 m³/h, 2 × 2 hp'],
            ['Included', 'Manifolds, isolating and non-return valves, gauge, pressure switch, base frame', 'Optional pipe kit with ball valves, unions and 1½" outlet'],
          ],
        },
      },
      {
        q: 'Which one costs less to run?',
        a: 'The CMBE Twin, in most buildings. Its pumps slow down when demand is low instead of running at full speed, and its IE5 motors are very efficient. The CM Twin is the simpler fixed-speed option.',
      },
      {
        q: 'Do both include a pressure tank?',
        a: 'No. The CM Twin is supplied without a pressure tank. Tell us your building details and we will tell you whether your set needs one.',
      },
    ],
    verdict:
      'Choose the CMBE Twin for the steadiest pressure and lower power use in mid-size buildings and villas. Choose the CM Twin for a robust fixed-speed set with a control cabinet. Both give you a backup pump.',
    products: ['cm-twin-booster', 'cmbe-twin-booster', 'pressure-tank-gt'],
    howTo: true,
    faqs: [FAQ_BUY, FAQ_WARRANTY, FAQ_PRESSURE_SETTING],
    related: [
      { to: '/pressure-pump-for-apartment', label: 'Pressure pump for apartment buildings' },
      { to: '/compare/cm-vs-cme-vs-cmbe', label: 'CM vs CME vs CMBE' },
    ],
  },

  {
    hub: 'compare',
    path: '/compare/upa-vs-scala2',
    title: 'Grundfos UPA vs SCALA2: One Shower or Whole House?',
    description:
      'Grundfos UPA or SCALA2? The UPA boosts one shower or tap; the SCALA2 boosts the whole house. Compare head, flow, power and where each one fits.',
    h1: 'Grundfos UPA vs SCALA2: one shower or the whole house?',
    breadcrumb: 'UPA vs SCALA2',
    updated: UPDATED,
    quickAnswer:
      'Buy a UPA if only one shower or tap is weak. Buy a SCALA2 if pressure is low all over the house.',
    intro: [
      'The UPA is a small inline booster that fits on one pipe. The SCALA2 is a compact whole-house booster fitted on the main line from the tank.',
    ],
    sections: [
      {
        q: 'How do UPA and SCALA2 compare?',
        a: 'Figures below are from the Grundfos catalogue.',
        table: {
          head: ['', 'UPA', 'SCALA2'],
          rows: [
            ['Serves', 'One shower or tap', 'The whole house'],
            ['Where it fits', 'On the pipe to that outlet', 'On the main line from the tank or mains'],
            ['Key figures', 'Max head 16 m, max flow 4,400 L/h, 120–250 W', 'IE5 motor, dry-run protection'],
          ],
        },
      },
      {
        q: 'Can a UPA fix low pressure in the whole house?',
        a: 'No. A UPA only boosts the line it is fitted on. If more than one bathroom is weak, a whole-house booster such as the SCALA2 is the right fix.',
      },
    ],
    verdict: 'One weak shower: UPA. Weak pressure everywhere: SCALA2.',
    products: ['upa', 'scala2'],
    howTo: true,
    faqs: [FAQ_BUY, FAQ_WARRANTY],
    related: [
      { to: '/blogs/best-booster-pump-home', label: 'SCALA2 vs CM vs UPA' },
      { to: '/help/low-water-pressure-top-floor', label: 'Low pressure on the top floor' },
    ],
  },

  {
    hub: 'compare',
    path: '/compare/smart-sub-vs-jp-pump',
    title: 'Grundfos SmART SUB vs JP Pump: Sump to Overhead Tank',
    description:
      'Grundfos SmART SUB openwell submersible or JP self-priming jet pump? Compare where each sits, what each does best, and which suits your sump and tank.',
    h1: 'Grundfos SmART SUB vs JP pump for your sump',
    breadcrumb: 'SmART SUB vs JP',
    updated: UPDATED,
    quickAnswer:
      'The SmART SUB sits inside the sump and is made for filling the overhead tank. The JP 3-42 sits outside the sump and, with its Pressure Manager switch, starts and stops by itself to give pressure at the taps.',
    intro: [
      'Both move water out of a sump, but they are built for different jobs. Choose by where the pump will sit and whether you want to fill a tank or supply taps directly.',
    ],
    sections: [
      {
        q: 'How do SmART SUB and JP 3-42 compare?',
        a: 'Figures below are from the Grundfos catalogue.',
        table: {
          head: ['', 'SmART SUB', 'JP 3-42 with PM switch'],
          rows: [
            ['Where it sits', 'Inside the sump or open well (submersible)', 'Outside the sump (self-priming)'],
            ['Main job', 'Filling the overhead tank, gardens, fountains', 'Pressure boosting with automatic start/stop'],
            ['Key figures', 'Head up to 55 m, flow up to 70 m³/h, up to 10 hp', '0.6 hp'],
            ['Motor', 'Rewindable; starter box with single-phase models', 'See datasheet'],
          ],
        },
      },
      {
        q: 'How do I stop the pump running dry when the sump is empty?',
        a: 'Add a Grundfos pump controller such as the GIDPC DOT. It protects the pump from dry running without a float switch.',
        links: [{ to: '/help/pump-dry-running-protection', label: 'Dry-run protection' }],
      },
    ],
    verdict:
      'To fill the overhead tank from a sump, choose the SmART SUB. To get automatic pressure at the taps straight from a sump, choose the JP 3-42 with PM switch. Add a GIDPC controller to either for dry-run protection.',
    products: ['smart-sub', 'jp-3-42-pm-start', 'gidpc-dot'],
    howTo: true,
    faqs: [FAQ_BUY, FAQ_WARRANTY],
    related: [
      { to: '/submersible-pumps-bangalore', label: 'Submersible and borewell pumps' },
      { to: '/help/choose-borewell-pump', label: 'How to choose a borewell pump' },
    ],
  },
];

// ======================= PROBLEM GUIDES =======================
export const HELP_GUIDES: Guide[] = [
  {
    hub: 'help',
    path: '/help/low-water-pressure-top-floor',
    title: 'Low Water Pressure on the Top Floor? Causes and Fixes',
    description:
      'Why the top floor gets weak water pressure in Bangalore homes, five free checks to try first, and which Grundfos booster pump fixes it for good.',
    h1: 'Low water pressure on the top floor: causes and fixes',
    breadcrumb: 'Low pressure on the top floor',
    updated: UPDATED,
    quickAnswer:
      'The top floor sits closest to the overhead tank, so gravity gives it very little pressure. Clean aerators and check valves first; if it is still weak, fit a booster pump on the tank outlet.',
    intro: [
      'Water from an overhead tank gets about 1 bar of pressure for every 10 metres it falls. A bathroom just 2–4 metres below the tank gets only about 0.2–0.4 bar: enough for a tap, not for a good shower.',
    ],
    sections: [
      {
        q: 'What should I check before buying a pump?',
        a: 'These free checks often help:',
        points: [
          'Clean the aerators and shower heads (scale blocks them).',
          'Open every valve fully, including the tank outlet valve.',
          'Clear airlocks by opening the highest and lowest taps together for a minute.',
          'Check the overhead tank is full and its outlet is not blocked.',
          'Ask your plumber about the pipe size to the top floor.',
        ],
      },
      {
        q: 'Which pump fixes low pressure on the top floor?',
        a: 'For one weak shower, a Grundfos UPA. For the whole floor or house, a SCALA2 or a CM booster on the tank outlet. For an apartment building, a CM Twin or CMBE Twin booster set.',
      },
    ],
    products: ['upa', 'scala2', 'cm-domestic-pressure-booster', 'cmbe-twin-booster'],
    howTo: true,
    faqs: [
      { q: 'Will a bigger pipe fix it?', a: 'A bigger pipe lets more water through, but it does not create pressure. If the outlet is close below the tank, you still need a booster pump.' },
      FAQ_PRESSURE_SETTING,
      FAQ_BUY,
    ],
    related: [
      { to: '/pressure-pumps-bangalore', label: 'Pressure pumps in Bangalore' },
      { to: '/compare/upa-vs-scala2', label: 'UPA vs SCALA2' },
    ],
  },

  {
    hub: 'help',
    path: '/help/pump-keeps-starting-and-stopping',
    title: 'Pressure Pump Keeps Starting and Stopping? Here Is Why',
    description:
      'A booster pump that switches on and off again and again is short-cycling. Learn the usual causes, from pressure tanks to leaks, and how to fix them.',
    h1: 'Why does my pressure pump keep starting and stopping?',
    breadcrumb: 'Pump keeps starting and stopping',
    updated: UPDATED,
    quickAnswer:
      'This is called short-cycling. The usual causes are a missing, too-small or wrongly charged pressure tank, a small leak, or wrong pressure-switch settings.',
    intro: [
      'Frequent starts wear out the pump and the pressure switch, and make the pressure jump up and down. Most causes are simple to find.',
    ],
    sections: [
      {
        q: 'What causes short-cycling?',
        a: 'The common causes are:',
        points: [
          'No pressure tank, or one that is too small for the pump.',
          'A pressure tank with the wrong air pre-charge, or a failed diaphragm.',
          'A leaking tap, flush tank or pipe that slowly drops the pressure.',
          'Pressure-switch settings too close together.',
        ],
      },
      {
        q: 'How do I fix it?',
        a: 'Fix any leaks first. Then check the pressure tank: Grundfos CM boosters use 24 L to 100 L tanks, and the tank’s air pre-charge must suit the pump’s pressure settings. A pump with constant-pressure control, such as SCALA2, CMB with Pressure Manager or CME, avoids the problem in a different way.',
      },
    ],
    products: ['pressure-tank-gt', 'scala2', 'cmb-with-pm1', 'cme-booster'],
    faqs: [
      { q: 'Is short-cycling bad for the pump?', a: 'Yes. Each start puts strain on the motor and switch, so frequent starts shorten the pump’s life.' },
      FAQ_WARRANTY,
      FAQ_BUY,
    ],
    related: [
      { to: '/help/pressure-tank-size', label: 'What size pressure tank do I need?' },
      { to: '/compare/cm-vs-cme-vs-cmbe', label: 'CM vs CME vs CMBE' },
    ],
  },

  {
    hub: 'help',
    path: '/help/weak-rain-shower-body-jets',
    title: 'Weak Rain Shower or Body Jets? Pick the Right Pump',
    description:
      'Rain showers, body jets and shower panels need more water and pressure than a normal shower. See typical flows and which Grundfos pump to choose.',
    h1: 'Weak rain shower or body jets: how to get full pressure',
    breadcrumb: 'Weak rain shower or body jets',
    updated: UPDATED,
    quickAnswer:
      'A large rain shower can use 15–25 litres a minute and a body-jet panel even more. You need a booster sized for that flow, and pipes big enough to carry it.',
    intro: [
      'Luxury fittings are the most common reason a new bathroom disappoints. The fix is a pump sized for the fittings, not just for the number of bathrooms.',
    ],
    sections: [
      { q: 'How much water do these fittings use?', a: 'Typical figures:', table: FIXTURE_FLOWS },
      {
        q: 'Which Grundfos pump suits luxury fittings?',
        a: 'A CM booster with pressure tank for most houses, or a CMBE Twin Booster for large villas and buildings. We size it from your exact fittings: body jets, number of shower panels, shower size and ceiling showers.',
      },
      {
        q: 'Does pipe size matter?',
        a: 'Yes. A half-inch line limits flow however strong the pump is. Tell us your pipe sizes so the pump matches them.',
      },
    ],
    products: ['cm-domestic-pressure-booster', 'cmbe-twin-booster', 'scala2'],
    howTo: true,
    faqs: [FAQ_PRESSURE_SETTING, FAQ_BUY, FAQ_WARRANTY],
    related: [
      { to: '/pressure-pump-for-home', label: 'Pressure pump for a house' },
      { to: '/booster-pump-for-building', label: 'Booster pump sizing' },
    ],
  },

  {
    hub: 'help',
    path: '/help/waiting-for-hot-water',
    title: 'Waiting Too Long for Hot Water? Use a Circulation Pump',
    description:
      'Running cold water before the hot water arrives? A Grundfos hot-water circulation pump such as Comfort UP, UPS or MAGNA3 keeps hot water ready at the tap.',
    h1: 'Waiting too long for hot water at the tap?',
    breadcrumb: 'Waiting for hot water',
    updated: UPDATED,
    quickAnswer:
      'A hot-water circulation pump keeps hot water moving through the pipes, so it reaches the tap quickly instead of after a long run of cold water.',
    intro: [
      'In homes with long pipes from the geyser, heat pump or solar heater, the water in the pipe cools between uses. A small circulation pump fixes this and also saves the water you would otherwise run to waste.',
    ],
    sections: [
      {
        q: 'Which Grundfos circulation pump should I choose?',
        a: 'Comfort UP is a small circulator for home hot-water lines. UPS is a 3-speed circulator that is also used in heat-pump and AC circuits. MAGNA3 is a smart circulator with a built-in temperature sensor and very low power use (10 W to 116 W).',
      },
      {
        q: 'Can it run only when needed?',
        a: 'Yes. The Grundfos GIDPC DOT has a version with a timer and temperature sensor for hot-water recirculation.',
      },
    ],
    products: ['comfort-up', 'ups', 'magna3', 'gidpc-dot'],
    faqs: [FAQ_BUY, FAQ_WARRANTY],
    related: [
      { to: '/help/circulation-pump-for-heat-pump', label: 'Circulation pump for a heat pump' },
      { to: '/products#circulation', label: 'All circulation pumps' },
    ],
  },

  {
    hub: 'help',
    path: '/help/toilet-below-sewer-level',
    title: 'Toilet or Bathroom Below Sewer Level? Use Sololift2',
    description:
      'Adding a basement toilet or bathroom below the sewer line? A Grundfos Sololift2 or Multilift lifting station pumps the waste water up to the sewer.',
    h1: 'Toilet or bathroom below sewer level: what you need',
    breadcrumb: 'Toilet below sewer level',
    updated: UPDATED,
    quickAnswer:
      'Waste water cannot flow uphill, so a basement toilet needs a lifting station. Sololift2 suits a single bathroom; Multilift and Duolift suit a whole house or building.',
    intro: [
      'A lifting station collects waste water from toilets, showers and appliances below the sewer line and pumps it up to the sewer pipe.',
    ],
    sections: [
      {
        q: 'What can the Sololift2 handle?',
        a: 'From the Grundfos catalogue: head up to 8.8 m, flow up to 185 litres per minute, up to 640 W. It has a stainless steel cutting blade, an automatic level switch and an active carbon filter against odour, and models take up to 1 WC, 1 washbasin, 1 cabinet shower and 1 bidet or urinal.',
      },
      {
        q: 'What about a whole house or building?',
        a: 'Multilift MSS collects waste water, including toilet waste, from a house below sewer level. Duolift stations have two pumps, so one acts as a backup.',
      },
    ],
    products: ['sololift2', 'multilift-mss', 'duolift-apg-seg', 'duolift-270'],
    faqs: [FAQ_BUY, FAQ_WARRANTY],
    related: [
      { to: '/products#lifting-station', label: 'All lifting stations' },
      { to: '/help/flooded-basement-pump', label: 'Pump for a flooded basement' },
    ],
  },

  {
    hub: 'help',
    path: '/help/flooded-basement-pump',
    title: 'Pump for a Flooded Basement or Emptying a Tank',
    description:
      'Choose a Grundfos drainage pump for flooded basements, sumps, pools and tanks: Unilift CC for clear water, KP and AP with float switch, APG for sewage.',
    h1: 'Which pump for a flooded basement or emptying a tank?',
    breadcrumb: 'Flooded basement pump',
    updated: UPDATED,
    quickAnswer:
      'Use a Grundfos Unilift drainage pump. Unilift KP and AP have a built-in float switch, so they start and stop by themselves.',
    intro: [
      'Drainage pumps are portable submersible pumps. You lower them into the water, connect a hose and they empty the space.',
    ],
    sections: [
      {
        q: 'Which Unilift pump should I choose?',
        a: 'Choose by the kind of water. Figures below are from the Grundfos catalogue.',
        table: {
          head: ['Pump', 'Best for', 'Key figures'],
          rows: [
            ['Unilift CC', 'Clear water: flooded floors, tanks, pools, cellars', 'See datasheet'],
            ['Unilift KP', 'Cellars and basements, places prone to flooding', 'Up to 16 m head, 30 m³/h, 1.5 hp (AP/KP series)'],
            ['Unilift AP', 'Domestic waste water without toilet discharge, site dewatering', 'Up to 16 m head, 30 m³/h, 1.5 hp (AP/KP series)'],
            ['Unilift APG', 'Sewage (grinder cuts up solids)', 'See datasheet'],
          ],
        },
      },
      {
        q: 'Can these pumps take toilet waste?',
        a: 'Unilift KP and AP are for waste water without toilet discharge. For sewage, use the APG grinder pump or a lifting station.',
        links: [{ to: '/help/toilet-below-sewer-level', label: 'Toilet below sewer level' }],
      },
    ],
    products: ['unilift-kp', 'unilift-ap', 'unilift-cc', 'unilift-apg-grinder'],
    faqs: [FAQ_BUY, FAQ_WARRANTY],
    related: [{ to: '/products#drainer', label: 'All drainer pumps' }],
  },

  {
    hub: 'help',
    path: '/help/pump-dry-running-protection',
    title: 'Stop Your Pump Running Dry: Grundfos Pump Controllers',
    description:
      'Dry running burns out pumps when the sump or tank empties. See which Grundfos pumps have built-in protection and which GIDPC or DPC controller to add.',
    h1: 'How to stop your pump from running dry',
    breadcrumb: 'Dry-run protection',
    updated: UPDATED,
    quickAnswer:
      'Add a Grundfos pump controller such as the GIDPC DOT, which protects against dry running without a float switch. Some Grundfos boosters already have dry-run protection built in.',
    intro: [
      'When a sump or tank runs empty, a pump without protection keeps running with no water and can be damaged. Irregular water supply makes this common.',
    ],
    sections: [
      {
        q: 'Which Grundfos pumps already have dry-run protection?',
        a: 'According to the Grundfos catalogue: SCALA1, SCALA2, CMB with Pressure Manager and the CMBE Twin Booster. The CM Twin Booster has it with an additional pressure or level switch.',
      },
      {
        q: 'What does the GIDPC DOT protect against?',
        a: 'Dry running (without a float switch), overload, a stalled motor, and high or low voltage. It shows pump information on an LCD display and is set up with push-button calibration.',
      },
      {
        q: 'Which controller fits my pump?',
        a: 'GIDPC single-phase for single-phase pumps, GIDPC three-phase for three-phase pumps, GIDPC Pro for advanced control, and DPC AIO for control and protection in one unit. Tell us your pump and we confirm the match.',
      },
    ],
    products: ['gidpc-dot', 'gidpc-single-phase', 'gidpc-three-phase', 'dpc-aio'],
    faqs: [FAQ_BUY, FAQ_WARRANTY],
    related: [
      { to: '/products#control-panel', label: 'All control panels' },
      { to: '/compare/smart-sub-vs-jp-pump', label: 'SmART SUB vs JP pump' },
    ],
  },

  {
    hub: 'help',
    path: '/help/choose-borewell-pump',
    title: 'How to Choose a Borewell Pump: SP, SQE and Sizing',
    description:
      'Choosing a Grundfos borewell pump? See the five details we need, how SP and SQE differ, and how to protect the pump from dry running and voltage swings.',
    h1: 'How to choose the right borewell pump',
    breadcrumb: 'Choose a borewell pump',
    updated: UPDATED,
    quickAnswer:
      'Share your borewell depth, casing size, water level, yield, and the distance and height to your tank. With these we select the right Grundfos SP model, or an SQE if you want constant pressure straight to the house.',
    intro: [
      'A borewell pump that is too small will not lift enough water; one that is too big can pull the water level down too far. The borewell report has most of the numbers we need.',
    ],
    sections: [
      {
        q: 'What details do you need?',
        a: 'Please share:',
        points: [
          'Borewell depth and casing diameter',
          'Static and pumping water level',
          'Yield of the borewell (litres per hour)',
          'Distance and height from the borewell to the tank',
          'Single-phase or three-phase power supply',
        ],
      },
      {
        q: 'What is the difference between SP and SQE?',
        a: 'SP is an all-stainless-steel submersible with a modular design and rewindable motor, used to lift water to a tank. SQE has electronic control that keeps pressure constant, so it can supply the house directly.',
      },
    ],
    products: ['sp', 'sqe-submersible-booster', 'gidpc-three-phase', 'gidpc-single-phase'],
    faqs: [
      { q: 'Do you install borewell pumps?', a: 'No. We select and deliver the pump; a borewell technician lowers and connects it. Grundfos handles warranty service.' },
      FAQ_BUY,
      FAQ_WARRANTY,
    ],
    related: [
      { to: '/submersible-pumps-bangalore', label: 'Submersible and borewell pumps' },
      { to: '/help/pump-dry-running-protection', label: 'Dry-run protection' },
    ],
  },

  {
    hub: 'help',
    path: '/help/pressure-tank-size',
    title: 'What Size Pressure Tank Do I Need for My Booster?',
    description:
      'What a pressure tank does, why size and air pre-charge matter, and which Grundfos tank sizes are used with CM booster pumps (24 L to 100 L).',
    h1: 'What size pressure tank do I need?',
    breadcrumb: 'Pressure tank size',
    updated: UPDATED,
    quickAnswer:
      'Grundfos CM boosters are used with 24 L to 100 L pressure tanks. The right size depends on the pump and how much water you use, and the tank’s air pre-charge must suit the pump’s pressure settings.',
    intro: [
      'A diaphragm pressure tank stores a little water under pressure. Small draws, like a tap or a flush, come from the tank, so the pump starts far less often.',
    ],
    sections: [
      {
        q: 'What happens if the tank is too small?',
        a: 'The pump starts and stops too often (short-cycling), which wears out the motor and switch and makes the pressure jump.',
        links: [{ to: '/help/pump-keeps-starting-and-stopping', label: 'Pump keeps starting and stopping' }],
      },
      {
        q: 'Do all boosters need a tank?',
        a: 'No. SCALA2 and CMB with Pressure Manager work without a separate tank. CM boosters and CM Twin sets are used with one.',
      },
    ],
    products: ['pressure-tank-gt', 'cm-domestic-pressure-booster', 'cmb-with-pm1'],
    faqs: [FAQ_BUY, FAQ_PRESSURE_SETTING],
    related: [{ to: '/compare/cm-vs-cme-vs-cmbe', label: 'CM vs CME vs CMBE' }],
  },

  {
    hub: 'help',
    path: '/help/circulation-pump-for-heat-pump',
    title: 'Circulation Pump for a Heat Pump or Heating Circuit',
    description:
      'Which Grundfos circulator suits a heat pump, heating or cooling circuit? Compare the 3-speed UPS and the smart MAGNA3, with figures from Grundfos.',
    h1: 'Which circulation pump for a heat pump or heating circuit?',
    breadcrumb: 'Circulation pump for a heat pump',
    updated: UPDATED,
    quickAnswer:
      'The Grundfos UPS (3-speed) and MAGNA3 (smart, very low power) are both used in heat-pump, heating and cooling circuits. MAGNA3 adjusts itself and uses as little as 10 W.',
    intro: ['Heat pumps and heating or cooling systems need a circulator to keep water moving through the circuit.'],
    sections: [
      {
        q: 'How do UPS and MAGNA3 compare?',
        a: 'Figures below are from the Grundfos catalogue.',
        table: {
          head: ['', 'UPS (3-speed)', 'MAGNA3'],
          rows: [
            ['Control', '3 fixed speeds', 'Smart, built-in temperature sensor'],
            ['Liquid temperature', '0 °C to 90 °C', '−10 °C to 110 °C'],
            ['Power', 'See datasheet', '10 W to 116 W'],
            ['Other figures', 'Up to 10 bar; max ambient 45 °C', 'Plug-and-play installation'],
          ],
        },
      },
    ],
    verdict:
      'For a simple circuit, the UPS does the job. For the lowest running cost and automatic adjustment, choose the MAGNA3.',
    products: ['ups', 'magna3', 'cm'],
    faqs: [FAQ_BUY, FAQ_WARRANTY],
    related: [{ to: '/help/waiting-for-hot-water', label: 'Waiting for hot water' }],
  },
];

// ======================= SUPPORT PAGES =======================
export const SUPPORT_PAGES: Guide[] = [
  {
    hub: 'support',
    path: '/grundfos-warranty-service-bangalore',
    title: 'Grundfos Warranty and Service in Bangalore | Ganga',
    description:
      'How Grundfos warranty and service work for pumps bought in Bangalore: the 2-year warranty, free pressure setting, who to call and what to keep ready.',
    h1: 'Grundfos warranty and service in Bangalore',
    breadcrumb: 'Warranty and service',
    updated: UPDATED,
    quickAnswer:
      'Every Grundfos pump we supply has a 2-year warranty. Grundfos’s own service team handles pressure setting and warranty service. Call us first and we will help you reach them.',
    intro: [
      'Ganga Electrical & Hardwares is an authorised Grundfos distributor. We select and deliver pumps; Grundfos provides the service.',
    ],
    sections: [
      {
        q: 'How long is the warranty?',
        a: 'Two years on every pump we supply.',
      },
      {
        q: 'Who does the pressure setting?',
        a: 'Grundfos’s service team sets the pressure on every Grundfos pressure booster for free, after your plumber installs it. This is also called commissioning.',
      },
      {
        q: 'What should I do if my pump has a problem?',
        a: `Call us on ${PHONE} or WhatsApp ${WHATSAPP} with your invoice and the pump model. We will help you raise it with Grundfos. You can also call the Grundfos India toll-free number, 1800 102 2535, listed on the Grundfos India website.`,
        points: ['Keep your invoice', 'Note the pump model from its label', 'Describe what the pump is doing (noise, not starting, low pressure)'],
      },
      {
        q: 'Do you repair pumps?',
        a: 'No. We do not repair, install or service pumps. Grundfos handles warranty service, and your plumber or electrician handles installation.',
      },
    ],
    faqs: [FAQ_WARRANTY, FAQ_PRESSURE_SETTING, FAQ_BUY],
    related: [
      { to: '/grundfos-distributor-bangalore', label: 'Authorised Grundfos distributor in Bangalore' },
      { to: '/blogs/water-pressure-pump-installation-bangalore', label: 'What your plumber needs' },
    ],
  },

  {
    hub: 'support',
    path: '/check-authorised-grundfos-distributor',
    title: 'How to Check a Grundfos Distributor Is Authorised',
    description:
      'Buying Grundfos pumps? Check the seller is authorised using Grundfos India’s official distributor lists, and see why it matters for warranty and genuine stock.',
    h1: 'How to check that a Grundfos distributor is authorised',
    breadcrumb: 'Check an authorised distributor',
    updated: UPDATED,
    quickAnswer:
      'Grundfos India publishes official lists of its distributors on grundfos.com. If the seller is on the list, you are buying genuine Grundfos stock through the official channel.',
    intro: [
      'Buying from an authorised distributor gives you genuine pumps, the full warranty and access to Grundfos service.',
    ],
    sections: [
      {
        q: 'Where are the official lists?',
        a: 'Grundfos India publishes regional distributor lists on its website, including a list of Domestic Building Service (DBS) distributors for South India. Ganga Electrical & Hardwares, 57/6, Opp N.P.K, Sajjepalya, Magadi Road, Bengaluru, is on that DBS list.',
        points: [
          'DBS southern distributors: grundfos.com/in/contact/where-to-buy/DBS-regional-distributors-list/DBS-southern-distributors',
          'Regional distributors, South: grundfos.com/in/contact/where-to-buy/distributors-list/southern-distributors',
        ],
      },
      {
        q: 'What should I check on the list?',
        a: 'Match the company name, address and phone number with the seller you are talking to.',
      },
      {
        q: 'Why does it matter?',
        a: 'Authorised distributors get stock directly from Grundfos, so you get genuine pumps with the full warranty and Grundfos service.',
      },
    ],
    faqs: [
      { q: 'Is Ganga Electrical & Hardwares an authorised Grundfos distributor?', a: 'Yes. We have been an authorised Grundfos distributor since 2006 and are on Grundfos India’s DBS southern distributors list.' },
      FAQ_BUY,
    ],
    related: [
      { to: '/grundfos-distributor-bangalore', label: 'Authorised Grundfos distributor in Bangalore' },
      { to: '/awards', label: 'Our award from Grundfos' },
    ],
  },

  {
    hub: 'support',
    path: '/delivery-karnataka',
    title: 'Grundfos Pump Delivery Across Karnataka | Ganga Pumps',
    description:
      'Same-day delivery of Grundfos pumps in Bengaluru and delivery to any address in Karnataka. How ordering by phone or WhatsApp works, step by step.',
    h1: 'Grundfos pump delivery across Karnataka',
    breadcrumb: 'Delivery across Karnataka',
    updated: UPDATED,
    quickAnswer:
      'We deliver the same day in Bengaluru and to any address in Karnataka. You choose the pump with us on a call or on WhatsApp, pay, and we deliver. Delivery charges depend on your location.',
    intro: ['You do not need to visit our shop. Everything is done by phone or WhatsApp.'],
    sections: [
      {
        q: 'Which places do you deliver to?',
        a: 'Every part of Bengaluru, and any address in Karnataka, including Mysuru, Tumakuru, Mandya, Hassan, Ramanagara, Kolar, Chikkaballapur, Shivamogga, Davanagere, Chitradurga, Hubballi-Dharwad, Belagavi, Mangaluru, Udupi, Ballari, Kalaburagi and Vijayapura.',
      },
      {
        q: 'How much does delivery cost?',
        a: 'It depends on your location. We tell you the delivery charge after you confirm and pay for the pump.',
      },
      {
        q: 'How fast is delivery?',
        a: 'The same day in Bengaluru. For other places in Karnataka, we confirm the delivery time when you order.',
      },
    ],
    howTo: true,
    faqs: [FAQ_WARRANTY, FAQ_PRESSURE_SETTING, FAQ_BUY],
    related: [
      { to: '/pump-selection', label: 'Pump selection form' },
      { to: '/pressure-pumps-bangalore', label: 'Pressure pumps in Bangalore' },
    ],
  },
];

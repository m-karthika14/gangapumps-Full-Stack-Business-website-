// How buying a pump from Ganga works. Shared by the homepage and the pump selection page.
export const PROCESS_STEPS = [
  { title: 'Tell us about your building', text: 'Call, WhatsApp or send the pump selection form with your floors, bathrooms, pipe size and bath fittings.' },
  { title: 'We select the pump', text: 'We work out the flow and pressure you need and recommend the right Grundfos model, then give you our distributor price for it.' },
  { title: 'Confirm and pay', text: 'Once you confirm the pump and pay, we quote the delivery charge for your location.' },
  { title: 'Delivery to your site', text: 'We deliver to your address anywhere in Karnataka. Delivery charges apply.' },
  { title: 'Free commissioning by Grundfos', text: "After your plumber installs it, Grundfos's service team sets the pressure on every Grundfos pressure booster free of charge." },
];

/** HowTo JSON-LD for the buying process (read by AI answer engines). */
export const howToBuySchema = (siteUrl: string) => ({
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to buy a Grundfos pump from Ganga Electrical & Hardwares',
  description:
    'Pump selection by phone, payment, delivery anywhere in Karnataka, and free commissioning of pressure boosters by Grundfos.',
  totalTime: 'P3D',
  step: PROCESS_STEPS.map((s, i) => ({
    '@type': 'HowToStep',
    position: i + 1,
    name: s.title,
    text: s.text,
    url: `${siteUrl}/pump-selection`,
  })),
});

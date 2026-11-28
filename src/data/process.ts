// How buying a pump from Ganga works. Shared by the homepage and the pump selection page.
export const PROCESS_STEPS = [
  { title: 'Tell us about your building', text: 'Call us, send a WhatsApp message or fill in the pump selection form. Tell us your floors, bathrooms, pipe size and bath fittings.' },
  { title: 'We choose the pump', text: 'We work out how much water and pressure you need. Then we suggest the right Grundfos model and give you our best price.' },
  { title: 'Confirm and pay', text: 'You confirm the pump and pay for it. We then tell you the delivery charge for your location.' },
  { title: 'We deliver to your site', text: 'We deliver the pump the same day in Bengaluru, or to any address in Karnataka. Delivery charges apply.' },
  { title: 'Free pressure setting by Grundfos', text: 'After your plumber fits the pump, the Grundfos service team sets the pressure on every Grundfos pressure booster for free.' },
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

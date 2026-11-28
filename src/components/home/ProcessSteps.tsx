import { Link } from 'react-router-dom';
import { Phone, ClipboardList, CreditCard, Truck, CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../../data/process';

const ICONS = [Phone, ClipboardList, CreditCard, Truck, CheckCircle2];

const ProcessSteps = () => (
  <section aria-labelledby="process-heading" className="bg-dark py-16 sm:py-20 text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 id="process-heading" className="font-playfair text-3xl sm:text-4xl font-bold">
        How buying a pump from us works
      </h2>
      <p className="font-inter text-[#D9E3F0] mt-3 max-w-3xl">
        Five steps from your first call to a commissioned pump. Pressure setting (commissioning) of every Grundfos
        pressure booster is done by Grundfos free of charge.
      </p>

      <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {PROCESS_STEPS.map((s, i) => {
          const Icon = ICONS[i];
          return (
            <li key={s.title} className="rounded-xl bg-white/5 border border-white/10 p-5">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-accent text-dark w-10 h-10 flex items-center justify-center shrink-0" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <span className="font-inter text-accent font-bold">Step {i + 1}</span>
              </div>
              <h3 className="font-inter font-semibold text-lg mt-4">{s.title}</h3>
              <p className="font-inter text-sm text-[#D9E3F0] mt-2 leading-relaxed">{s.text}</p>
            </li>
          );
        })}
      </ol>

      <Link
        to="/pump-selection"
        className="inline-flex mt-10 bg-accent text-dark font-inter font-bold px-6 py-3 rounded-lg hover:bg-[#e8b968] transition-colors"
      >
        Start pump selection
      </Link>
    </div>
  </section>
);

export default ProcessSteps;

import { Link } from 'react-router-dom';
import { CM_MODELS, cmModelRange } from '../../data/catalog/grundfos';

interface Props {
  /** Show the full flow/head curve columns (product page) or only the summary (homepage) */
  detailed?: boolean;
}

// Every CM booster model from the Grundfos CM leaflet.
const CmModelTable = ({ detailed = false }: Props) => (
  <section aria-labelledby="cm-models-heading" className="bg-cream py-16 sm:py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 id="cm-models-heading" className="font-playfair text-3xl sm:text-4xl font-bold text-dark">
        Grundfos CM booster: all {CM_MODELS.length} models
      </h2>
      <p className="font-inter text-gray-700 mt-3 max-w-3xl">
        Head is the height (in metres) the pump can push water. It falls as flow rises, so pick a model whose head at
        your peak flow covers your building height plus the pressure you want at the top outlet. We do this
        calculation for you during pump selection.
      </p>

      <div className="mt-8 overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <table className="min-w-full text-sm font-inter">
          <caption className="sr-only">Grundfos CM booster pump models with power, maximum head and maximum flow</caption>
          <thead className="bg-dark text-white">
            <tr>
              <th scope="col" className="px-4 py-3 text-left">Model</th>
              <th scope="col" className="px-4 py-3 text-right">Power (hp)</th>
              <th scope="col" className="px-4 py-3 text-right">Power (kW)</th>
              <th scope="col" className="px-4 py-3 text-right">Max head (m)</th>
              <th scope="col" className="px-4 py-3 text-right">Max flow (m³/h)</th>
              <th scope="col" className="px-4 py-3 text-right">Max flow (lpm)</th>
              <th scope="col" className="px-4 py-3 text-right">Suction / delivery (mm)</th>
              {detailed && <th scope="col" className="px-4 py-3 text-left">Head at each flow (m³/h → m)</th>}
            </tr>
          </thead>
          <tbody>
            {CM_MODELS.map((m, i) => {
              const { maxHead, maxFlow } = cmModelRange(m);
              return (
                <tr key={m.model} className={i % 2 ? 'bg-cream/40' : 'bg-white'}>
                  <th scope="row" className="px-4 py-2.5 text-left font-semibold text-dark whitespace-nowrap">
                    {m.model}
                  </th>
                  <td className="px-4 py-2.5 text-right">{m.hp}</td>
                  <td className="px-4 py-2.5 text-right">{m.kw}</td>
                  <td className="px-4 py-2.5 text-right">{maxHead}</td>
                  <td className="px-4 py-2.5 text-right">{maxFlow}</td>
                  <td className="px-4 py-2.5 text-right">{Math.round(maxFlow * 16.67)}</td>
                  <td className="px-4 py-2.5 text-right">
                    {m.suctionMm} / {m.deliveryMm}
                  </td>
                  {detailed && (
                    <td className="px-4 py-2.5 text-left whitespace-nowrap text-gray-600">
                      {m.curve.map(([q, h]) => `${q}→${h}`).join(' · ')}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="font-inter text-xs text-gray-500 mt-3">
        Source: Grundfos CM domestic water pressure booster leaflet. Max head is at zero flow; max flow is the highest
        flow point listed. Confirm the exact model with us before ordering.
      </p>
      {!detailed && (
        <p className="font-inter mt-4">
          <Link to="/product/cm-domestic-pressure-booster" className="text-primary font-semibold underline">
            See the full CM performance table
          </Link>
        </p>
      )}
    </div>
  </section>
);

export default CmModelTable;

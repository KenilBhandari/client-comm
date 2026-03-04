import Check from '../UI/check';
import { perks } from '../../data/catalog';

const Perks = () => {
  return (
    <section className="mt-12 rounded-[28px] border border-slate-200 bg-white p-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="badge-chip text-xs font-semibold uppercase text-blue-600">Service</p>
          <h3 className="section-title mt-4 text-2xl font-semibold text-slate-900">Care-first commerce.</h3>
          <p className="mt-2 text-sm text-slate-500">A concierge-style experience for every order.</p>
        </div>
        <div className="grid gap-3">
          {perks.map((perk) => (
            <div key={perk} className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-600">
              <span className="text-blue-600">
                <Check />
              </span>
              <span>{perk}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Perks;

import { stats } from '../../data/catalog';

const Hero = () => {
  return (
    <section className="relative overflow-hidden rounded-4xl border border-slate-200 bg-white p-8 fancy-card md:p-12">
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-100/80 blur-2xl" />
      <div className="absolute -left-24 bottom-0 h-56 w-56 rounded-full bg-slate-100 blur-2xl" />

      <div className="relative z-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-xs font-semibold uppercase text-blue-700">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            Studio drops, curated weekly
          </div>
          <h1 className="hero-title text-4xl font-semibold text-slate-900 md:text-5xl">
            Travel-ready essentials,
            <br />
            softened for everyday rituals.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
            Trippy Commerce blends refined materials with quiet utility. Discover limited-run
            pieces designed to move from workdays to weekend escapes.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
              Shop the drop
            </button>
            <button className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300">
              Build a kit
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">Trippy Select</p>
              <p className="mt-2 text-lg font-semibold text-slate-900">The Weekender Set</p>
              <p className="mt-1 text-sm text-slate-500">3 pieces · 15% bundle savings</p>
            </div>
            <div className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600">$299</div>
          </div>
          <div className="mt-6 grid gap-3">
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3">
              <span className="text-sm font-medium text-slate-700">Aero Weekender</span>
              <span className="text-xs text-slate-400">Included</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3">
              <span className="text-sm font-medium text-slate-700">Arc Bottle</span>
              <span className="text-xs text-slate-400">Included</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3">
              <span className="text-sm font-medium text-slate-700">Drift Overshirt</span>
              <span className="text-xs text-slate-400">Included</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-6 border-t border-slate-200 pt-8 md:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white/80 px-5 py-4">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">{stat.label}</span>
            <span className="text-xl font-semibold text-slate-900">{stat.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

// export default Hero;

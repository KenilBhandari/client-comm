const PromoPanel = () => {
  return (
    <section className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-[28px] border border-slate-200 bg-white p-8">
        <p className="badge-chip text-xs font-semibold uppercase text-blue-600">Studio kit</p>
        <h3 className="section-title mt-4 text-2xl font-semibold text-slate-900">
          Build a capsule set that travels as well as you do.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Pair two essentials and unlock tailored care, custom monograms, and free repairs for a year.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white">
            Start a capsule
          </button>
          <button className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700">
            View services
          </button>
        </div>
      </div>
      <div className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-500 p-8 text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-100">Trippy Lab</p>
        <h3 className="section-title mt-4 text-2xl font-semibold">Upcoming drops</h3>
        <p className="mt-3 text-sm text-blue-50">
          New arrivals land every Thursday. Be first in line and keep your wish list ahead of the curve.
        </p>
        <div className="mt-6 rounded-2xl bg-white/10 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold">Next release</span>
            <span className="text-sm font-semibold">Mar 21</span>
          </div>
          <div className="mt-3 h-2 rounded-full bg-white/20">
            <div className="h-2 w-2/3 rounded-full bg-white" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoPanel;

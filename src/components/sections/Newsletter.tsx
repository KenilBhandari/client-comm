const Newsletter = () => {
  return (
    <section className="mt-12 rounded-[28px] border border-slate-200 bg-white p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="badge-chip text-xs font-semibold uppercase text-blue-600">Studio note</p>
          <h3 className="section-title mt-4 text-2xl font-semibold text-slate-900">Get the drop digest.</h3>
          <p className="mt-2 text-sm text-slate-500">
            Weekly letters with styling notes, limited items, and early access links.
          </p>
        </div>
        <form className="flex w-full max-w-lg flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 rounded-full border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-300"
          />
          <button className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
            Join the list
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;

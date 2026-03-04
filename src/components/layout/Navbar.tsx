const Navbar = () => {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm">
            <span className="text-sm font-semibold tracking-[0.3em]">TR</span>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-blue-600">Trippy</p>
            <p className="text-lg font-semibold text-slate-900">Commerce Studio</p>
          </div>
        </div>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <button className="rounded-full border border-transparent px-3 py-1.5 transition hover:border-slate-200 hover:text-slate-900">New In</button>
          <button className="rounded-full border border-transparent px-3 py-1.5 transition hover:border-slate-200 hover:text-slate-900">Travel</button>
          <button className="rounded-full border border-transparent px-3 py-1.5 transition hover:border-slate-200 hover:text-slate-900">Studio</button>
          <button className="rounded-full border border-transparent px-3 py-1.5 transition hover:border-slate-200 hover:text-slate-900">Journal</button>
        </nav>

        <div className="flex items-center gap-3">
          <button className="hidden rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 md:inline-flex">
            Sign in
          </button>
          <button className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
            View cart (2)
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

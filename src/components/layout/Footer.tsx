const Footer = () => {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Trippy</p>
          <p className="mt-2 text-sm text-slate-500">
            Commerce studio for considered travel and daily essentials.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm font-medium text-slate-600">
          <button className="transition hover:text-slate-900">Shipping</button>
          <button className="transition hover:text-slate-900">Returns</button>
          <button className="transition hover:text-slate-900">Journal</button>
          <button className="transition hover:text-slate-900">Support</button>
        </div>
        <div className="text-sm text-slate-400">© 2026 Trippy Commerce</div>
      </div>
    </footer>
  );
};

export default Footer;

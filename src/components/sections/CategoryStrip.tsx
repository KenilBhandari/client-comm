import { categories } from '../../data/catalog';

const CategoryStrip = () => {
  return (
    <section className="mt-12">
      <div className="flex items-center justify-between">
        <h2 className="section-title text-2xl font-semibold text-slate-900">Curated edits</h2>
        <button className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          View all
        </button>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-4">
        {categories.map((category) => (
          <div
            key={category.id}
            className="group rounded-3xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-slate-300"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-sm font-semibold text-blue-600">
              {category.title.split(' ')[0].slice(0, 2)}
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900">{category.title}</h3>
            <p className="mt-1 text-sm text-slate-500">{category.count}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoryStrip;

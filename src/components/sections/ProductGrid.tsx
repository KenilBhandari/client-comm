import { products } from '../../data/catalog';
import ProductCard from '../products/ProductCard';

const ProductGrid = () => {
  return (
    <section className="mt-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="section-title text-2xl font-semibold text-slate-900">Signature pieces</h2>
          <p className="mt-2 text-sm text-slate-500">Limited quantities. Restocked weekly.</p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          <button className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-blue-600">All</button>
          <button className="rounded-full border border-slate-200 px-4 py-2">Bags</button>
          <button className="rounded-full border border-slate-200 px-4 py-2">Wear</button>
          <button className="rounded-full border border-slate-200 px-4 py-2">Objects</button>
        </div>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;

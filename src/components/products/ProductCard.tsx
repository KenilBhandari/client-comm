import { ShoppingCart, Eye } from 'lucide-react'; // Optional: Install lucide-react for icons
import type { Product } from '../../data/catalog';

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-black transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50">
      
      {/* Image Section */}
      <div className="relative aspect-[4/5] overflow-hidden bg-slate-50">
        <img
          src={product.id} // Changed from product.name to product.image
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Subtle Overlay Badge */}
        <div className="absolute top-3 left-3">
          <span className="rounded-md bg-white/90 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-900 backdrop-blur-sm shadow-sm border border-slate-100">
            New Arrival
          </span>
        </div>

        {/* Quick Actions (Appear on Hover) */}
        <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
           <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg transition hover:bg-blue-600 hover:text-white">
            <Eye size={18} />
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-1">
          <p className="text-[10px] font-bold uppercase tracking-widest text-blue-600/80">
            Premium Collection
          </p>
          <h4 className="text-base font-semibold text-slate-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h4>
        </div>
        
        <div className="mt-1 flex items-center gap-2">
          <span className="text-lg font-bold text-slate-900">${product.price}</span>
          <span className="text-xs text-slate-400 line-through">${(Number(product.price) * 1.2).toFixed(2)}</span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-500 line-clamp-2">
          {product.subtitle || "Expertly crafted with premium materials for lasting durability and style."}
        </p>

        {/* Professional Button */}
        <button className="mt-6 flex items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-slate-800 active:scale-[0.97]">
          <ShoppingCart size={16} />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

// export default ProductCard;
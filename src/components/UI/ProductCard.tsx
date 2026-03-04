import { ShoppingCart, Star } from "lucide-react";
import { useState } from "react";
import type { Product } from "../../types";
import useCart from "../../hooks/useCart";
import ProductModal from "./ProductModal";

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <>
      <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg">
        <div className="relative aspect-4/3 overflow-hidden bg-slate-50">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>

        <div className="flex flex-1 flex-col gap-3 p-3 sm:p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.16em] text-slate-400 sm:text-[11px] sm:tracking-[0.2em]">
                {product.category}
              </p>
              <h4 className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-slate-900 transition-colors duration-200 group-hover:text-blue-600">
                {product.title}
              </h4>
            </div>
            <div className="flex">
              <span className="text-md font-bold text-slate-900">
                ₹{product.price}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <div className="flex items-center gap-1">
              <Star size={12} className="text-amber-400" fill="currentColor" />
              <span className="font-semibold text-slate-700">
                {product.rating}
              </span>
            </div>
            <span className="text-[11px] text-slate-400">{product.brand}</span>
          </div>

          <div className="h-px w-full bg-slate-100" />

          <div className="mt-auto flex  gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex flex-1 items-center justify-center gap-2 rounded-md border hover:cursor-pointer border-slate-200 bg-white py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-600 transition hover:border-slate-300 hover:text-slate-900 sm:py-2.5 sm:text-[11px] sm:tracking-[0.18em]"
            >
              Details
            </button>
            <button
              type="button"
              onClick={() => {
                addToCart(product);
                setAdded(true);
                setTimeout(() => setAdded(false), 1500);
              }}
              className={`flex flex-1 items-center justify-center gap-2 rounded-md py-2 px-2 text-[10px] hover:cursor-pointer font-semibold uppercase tracking-[0.14em] text-white transition active:scale-[0.98] sm:py-2.5 sm:text-[11px] sm:tracking-[0.18em] ${
                added ? "bg-emerald-600 pointer-events-none" : "bg-slate-900 hover:bg-blue-600"
              }`}
            >
              <ShoppingCart size={13} />
              {added ? "Added" : "Add"}
            </button>
          </div>
        </div>
      </article>

      {open && (
        <ProductModal product={product} onClose={() => setOpen(false)} />
      )}
    </>
  );
};

export default ProductCard;

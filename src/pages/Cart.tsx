import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import type { CartProduct } from '../types';
import useCart from '../hooks/useCart';

const Cart = () => {
  const { products, increase, decrease, remove, subtotal, clear } = useCart();

  if (products.length === 0) {
    return (
      <div className="rounded-xl border border-slate-100 bg-white p-12 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-50 text-slate-400">
          <ShoppingBag size={22} />
        </div>
        <p className="text-sm font-semibold text-slate-900">Your cart is empty</p>
        <p className="mt-1 text-xs text-slate-500">Add products to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <section className="rounded-lg border border-slate-200 bg-white px-4 py-4 shadow-sm sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-600 sm:text-xs">
              Review Bag
            </span>
            <h3 className="mt-0.5 text-lg font-bold tracking-tight text-slate-900 sm:text-2xl">
              Your Selections
            </h3>
          </div>
          <button
            onClick={clear}
            className="group flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 transition-all hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 sm:text-xs cursor-pointer"
          >
            <Trash2 size={11} className="transition-transform group-hover:scale-110" />
            Clear
          </button>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
        {/* Product List */}
        <div className="space-y-3">
          {products.map((product: CartProduct) => (
            <div
              key={product.id}
              className="flex gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
            >
              {/* Image */}
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-50">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Right side: all details */}
              <div className="flex flex-1 flex-col gap-2 min-w-0">
                {/* Category + Remove */}
                <div className="flex items-start justify-between gap-1">
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 truncate">
                      {product.category}
                    </p>
                    <h4 className="text-sm font-bold text-slate-900 leading-tight line-clamp-1">
                      {product.title}
                    </h4>
                  </div>
                  <button
                    onClick={() => remove(product.id)}
                    className="shrink-0 ml-1 flex h-6 w-6 items-center justify-center rounded-full text-slate-300 hover:text-rose-500 hover:bg-rose-50 transition cursor-pointer"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>

                {/* Price per unit + Quantity controls + Line total */}
                <div className="flex items-center justify-between gap-2">
                  {/* Qty controls */}
                  <div className="flex items-center rounded-full border border-slate-200 bg-slate-50 p-0.5 gap-0.5">
                    <button
                      onClick={() => decrease(product.id)}
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition hover:text-blue-600 active:scale-90 cursor-pointer"
                    >
                      <Minus size={11} />
                    </button>
                    <span className="min-w-5.5 text-center text-xs font-bold text-slate-900">
                      {product.quantity}
                    </span>
                    <button
                      onClick={() => increase(product.id)}
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition hover:text-blue-600 active:scale-90 cursor-pointer"
                    >
                      <Plus size={11} />
                    </button>
                  </div>

                  {/* Price info */}
                  <div className="text-right">
                    <p className="text-[11px] text-slate-400">
                      ₹{product.price.toFixed(2)} × {product.quantity}
                    </p>
                    <p className="text-sm font-black text-slate-900">
                      ₹{(product.price * product.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary — sticky on desktop, normal flow on mobile */}
        <aside className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm lg:sticky lg:top-6 lg:h-fit">
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900">
            Order Summary
          </h4>

          <div className="mt-3 space-y-2.5">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Subtotal</span>
              <span className="font-semibold text-slate-900">₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Shipping</span>
              <span className="text-xs font-medium text-emerald-600">Calculated next</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">VAT</span>
              <span className="text-xs font-medium text-slate-400">Included</span>
            </div>

            <div className="h-px w-full bg-slate-100" />

            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-900">Total</span>
              <p className="text-xl font-black tracking-tight text-slate-900">
                ₹{subtotal.toFixed(2)}
              </p>
            </div>
          </div>

          <button className="group mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-3.5 text-sm font-bold text-white transition-all hover:bg-blue-600 active:scale-[0.98] cursor-pointer">
            Checkout
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </button>

          <p className="mt-2.5 text-center text-[10px] text-slate-400">
            Secure checkout · Powered by Stripe
          </p>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
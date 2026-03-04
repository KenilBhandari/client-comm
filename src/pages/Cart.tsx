import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import type { CartProduct } from '../types';
import useCart from '../hooks/useCart';

const Cart = () => {
  const { products, increase, decrease, remove, subtotal, clear } = useCart();

  if (products.length === 0) {
    return (
      <div className="rounded-lg border border-slate-100 bg-white p-12 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-slate-400">
          <Trash2 size={20} />
        </div>
        <p className="text-sm font-medium text-slate-900 sm:text-base">Your cart is empty</p>
        <p className="mt-1 text-xs text-slate-500 sm:text-sm">Add products to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 sm:space-y-6">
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

      <div className="grid gap-3 sm:gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        {/* Product List */}
        <div className="space-y-2 sm:space-y-3">
          {products.map((product: CartProduct) => (
            <div
              key={product.id}
              className="group flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 transition-all hover:border-slate-300 hover:shadow-sm sm:gap-4 sm:p-4"
            >
              {/* Image */}
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-50 sm:h-20 sm:w-20">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Details */}
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                {/* Title row */}
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 sm:text-[11px]">
                      {product.category}
                    </p>
                    <h4 className="truncate text-sm font-bold text-slate-900 sm:text-base">
                      {product.title}
                    </h4>
                    <p className="text-xs font-semibold text-blue-600 sm:text-sm">
                      ₹{product.price.toFixed(2)}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-black text-slate-900 sm:text-base">
                    ₹{(product.price * product.quantity).toFixed(2)}
                  </span>
                </div>

                {/* Controls row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center rounded-full border border-slate-100 bg-slate-50 p-0.5">
                    <button
                      onClick={() => decrease(product.id)}
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition hover:text-blue-600 active:scale-90 sm:h-7 sm:w-7 cursor-pointer"
                    >
                      <Minus size={11} />
                    </button>
                    <span className="min-w-[26px] text-center text-xs font-bold text-slate-900 sm:text-sm">
                      {product.quantity}
                    </span>
                    <button
                      onClick={() => increase(product.id)}
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition hover:text-blue-600 active:scale-90 sm:h-7 sm:w-7 cursor-pointer"
                    >
                      <Plus size={11} />
                    </button>
                  </div>

                  <button
                    onClick={() => remove(product.id)}
                    className="text-[11px] font-bold uppercase tracking-tight text-rose-400 hover:text-rose-600 sm:text-xs cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:sticky lg:top-6">
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 sm:text-sm">
            Summary
          </h4>

          <div className="mt-3 space-y-2.5">
            <div className="flex justify-between text-sm sm:text-base">
              <span className="text-slate-500">Subtotal</span>
              <span className="font-semibold text-slate-900">₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm sm:text-base">
              <span className="text-slate-500">Shipping</span>
              <span className="text-xs font-medium text-emerald-600 sm:text-sm">Next step</span>
            </div>

            <div className="h-px w-full bg-slate-100" />

            <div className="flex items-end justify-between">
              <span className="text-sm font-bold text-slate-900 sm:text-base">Total</span>
              <div className="text-right">
                <p className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
                  ₹{subtotal.toFixed(2)}
                </p>
                <p className="text-[10px] text-slate-400 sm:text-xs">Including VAT</p>
              </div>
            </div>
          </div>

          <button className="group mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 py-3 text-sm font-bold text-white transition-all hover:bg-blue-600 active:scale-[0.98] sm:mt-6 sm:py-4 cursor-pointer">
            Checkout
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </button>

          <p className="mt-2.5 text-center text-[10px] text-slate-400 sm:text-xs">
            Secure checkout · Powered by Stripe
          </p>
        </aside>
      </div>
    </div>
  );
};

export default Cart;

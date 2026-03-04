import { Link } from 'react-router-dom';
import useCart from '../hooks/useCart';
import useAuth from '../hooks/useAuth';

const Dashboard = () => {
  const { products, subtotal } = useCart();
  const { session } = useAuth();

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">Overview</p>
        <h3 className="mt-3 text-2xl font-semibold text-slate-900">
          Welcome, {session?.name}.
        </h3>
        <p className="mt-3 text-sm text-slate-500">
          Track inventory, manage carts, and keep your storefront fresh.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-md border border-slate-200 bg-slate-50 px-4 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Cart items</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">{products.length}</p>
          </div>
          <div className="rounded-md border border-slate-200 bg-slate-50 px-4 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Cart value</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">₹{subtotal.toFixed(2)}</p>
          </div>
          <div className="rounded-md border border-slate-200 bg-slate-50 px-4 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Status</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">Live</p>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">Quick actions</p>
        <div className="mt-4 grid gap-4">
          <Link
            to="/products"
            className="rounded-md border border-slate-200 px-4 py-4 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50"
          >
            Browse products
          </Link>
          <Link
            to="/cart"
            className="rounded-md border border-slate-200 px-4 py-4 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50"
          >
            Review cart
          </Link>
          <Link
            to="/profile"
            className="rounded-md border border-slate-200 px-4 py-4 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50"
          >
            Edit profile
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;

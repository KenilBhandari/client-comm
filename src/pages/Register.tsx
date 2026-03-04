import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { Logo } from '../components/UI/Logo';
import { Eye, EyeOff } from 'lucide-react';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = register({ name: name.trim(), email: email.trim(), password });
    if (!result.ok) {
      setError(result.message ?? 'Unable to register.');
      return;
    }
    setError('');
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f3f4f6] px-6">
      <main className="w-full max-w-120 rounded-xl border border-slate-200 bg-white p-9 shadow-[0_20px_45px_-28px_rgba(15,23,42,0.25)]">
        <div className="mb-10 flex items-center gap-3">
          <Logo />
          <h1 className="text-2xl font-[1000] tracking-tight leading-none text-gray-900">
            <span className="tracking-wide text-blue-600">
              Client Comm<span className="text-gray-900">.</span>
            </span>
          </h1>
        </div>

        <div className="mb-10">
          <h2 className="text-[34px] font-['Fraunces'] font-semibold leading-[1.05] tracking-tight text-slate-900">
            Create your
            <br />
            <span className="italic opacity-70">workspace.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Build your account to access products, cart, and profile management.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 w-full rounded-md border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-300"
              placeholder="Your full name"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full rounded-md border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-300"
              placeholder="you@studio.com"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Password
            </label>
            <div className="relative mt-2">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-md border border-slate-200 px-4 py-3 pr-12 text-sm text-slate-700 outline-none transition focus:border-blue-300"
                placeholder="Create password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-md hover:cursor-pointer bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Create account
          </button>
        </form>

        <div className="mt-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-100" />
          <span className="text-[11px] font-semibold tracking-[0.35em] text-slate-400">
            SIMPLE<span className="text-blue-600"> · </span>FAST
          </span>
          <div className="h-px flex-1 bg-slate-100" />
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already registered?{" "}
          <Link to="/login" className="font-semibold text-blue-600">
            Sign in
          </Link>
        </p>
      </main>
    </div>
  );
};

export default Register;

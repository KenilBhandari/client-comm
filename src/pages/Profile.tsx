import { useState } from 'react';
import useAuth from '../hooks/useAuth';

const Profile = () => {
  const { session, updateProfile } = useAuth();
  const [name, setName] = useState(session?.name ?? '');
  const [email, setEmail] = useState(session?.email ?? '');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const updates = {
      name: name.trim(),
      email: email.trim(),
      ...(password ? { password } : {}),
    };
    const result = updateProfile(updates);
    if (!result.ok) {
      setError(result.message ?? 'Unable to update profile.');
      setMessage('');
      return;
    }
    setError('');
    setMessage('Profile updated successfully.');
    setPassword('');
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">Profile</p>
        <h3 className="mt-2 text-2xl font-semibold text-slate-900">Manage your account</h3>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Name
            </label>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-300"
              required
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-300"
              required
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              New password
            </label>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-300"
              placeholder="Leave blank to keep current"
            />
          </div>
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}
          {message && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              {message}
            </div>
          )}
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Save changes
          </button>
        </form>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">Account</p>
        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
            Current user: <span className="font-semibold text-slate-900">{session?.name}</span>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
            Email: <span className="font-semibold text-slate-900">{session?.email}</span>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
            Session expires in 5 minutes after login.
          </div>
        </div>
      </section>
    </div>
  );
};

export default Profile;

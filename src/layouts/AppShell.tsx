import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { LayoutDashboard, ShoppingBag, ShoppingCart, User, LogOut, Clock } from "lucide-react";
import useAuth from "../hooks/useAuth";
import { Logo } from "../components/UI/Logo";

const formatTime = (ms: number) => {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

const AppShell = () => {
  const { session, remainingMs, logout }:any = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navTabs = [
    { id: "dashboard", label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { id: "products", label: "Products", path: "/products", icon: ShoppingBag },
    { id: "cart", label: "Cart", path: "/cart", icon: ShoppingCart },
    { id: "profile", label: "Profile", path: "/profile", icon: User },
  ];

  return (
    <div className="min-h-screen bg-slate-50/50">
      {/* ================= STICKY TOP NAV ================= */}
      <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 md:h-16">
            {/* Left Section: Brand + Navigation */}
            <div className="flex items-center gap-10 h-full">
              {/* Brand */}
              <Link
                to="/dashboard"
                className="flex items-center gap-2.5 shrink-0 group"
              >
                <Logo />
                <h1 className="text-2xl font-[1000] tracking-tight leading-none text-gray-900">
                  <span className="tracking-wide text-blue-600">
                    Client Comm<span className="text-gray-900">.</span>
                  </span>
                </h1>
              </Link>

              {/* Desktop Tabs: Integrated into the bar */}
              <nav className="hidden md:flex items-center h-full">
                {navTabs.map((tab) => {
                  const isActive = location.pathname === tab.path;
                  return (
                    <Link
                      key={tab.id}
                      to={tab.path}
                      className={`h-full px-5 flex items-center gap-2.5 text-sm font-bold transition-all relative ${
                        isActive
                          ? "text-blue-600 bg-blue-50/30"
                          : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                      }`}
                    >
                      <tab.icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                      {tab.label}
                      {isActive && (
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Right Section: Session Timer + Profile */}
            <div className="flex items-center gap-4">
              {/* Session Timer: Monospace Pill */}
              <div
                className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border font-mono text-xs font-bold transition-all ${
                  remainingMs < 60000
                    ? "bg-red-50 border-red-200 text-red-600 animate-pulse"
                    : "bg-slate-50 border-slate-200 text-slate-600"
                }`}
              >
                <Clock size={14} />
                <span>{formatTime(remainingMs)}</span>
              </div>

              {/* User Account */}
              <div className="relative">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex items-center gap-3 pl-2.5 pr-1 py-1 rounded-full border border-slate-200 hover:cursor-pointer hover:border-blue-300 hover:bg-slate-50 transition-all active:scale-95"
                >
                  <div className="text-right">
                    <p className="text-xs font-black text-slate-900 leading-none truncate max-w-25">
                      Hi, {session?.name?.split(" ")[0] || "User"}
                    </p>
                  </div>
                  <div className="h-8 w-8 rounded-full bg-blue-600 border border-slate-200 overflow-hidden ring-2 ring-white">
                    {session?.picture ? (
                      <img
                        src={session.picture}
                        alt="User"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-white text-md">
                        {session?.name?.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                </button>

                {/* Dropdown */}
                {isMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-90"
                      onClick={() => setIsMenuOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl border border-slate-200 shadow-2xl z-100 py-1.5 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                      <div className="px-4 py-3 border-b border-slate-50">
                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">
                          Signed in as
                        </p>
                        <p className="text-sm font-bold text-slate-900 truncate">
                          {session?.email}
                        </p>
                      </div>

                      <div
                        className={`md:hidden py-3 flex items-center rounded-none  gap-2 px-3 font-mono text-xs font-bold transition-all ${
                          remainingMs < 60000
                            ? "bg-red-50 border-red-200 text-red-600 animate-pulse"
                            : " border-t border-b border-slate-100 text-slate-600"
                        }`}
                      >
                        <Clock size={14} />
                        <span>{formatTime(remainingMs)}</span>
                      </div>

                      <div className="py-1">
                        <button
                          onClick={() => {
                            logout();
                            window.location.href = "/login";
                          }}
                          className="w-full text-left px-4 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors"
                        >
                          <LogOut size={16} />
                          Logout
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dock (Only shows on mobile) */}
        <div className="md:hidden border-t border-slate-100 flex justify-around items-center h-14 bg-white px-2">
          {navTabs.map((tab) => {
            const isActive = location.pathname === tab.path;
            return (
              <Link
                key={tab.id}
                to={tab.path}
                className={`flex flex-col items-center justify-center w-full h-full gap-0.5 ${
                  isActive ? "text-blue-600" : "text-slate-400"
                }`}
              >
                <tab.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] font-bold uppercase tracking-tight">
                  {tab.id}
                </span>
              </Link>
            );
          })}
        </div>
      </header>

      {/* ================= MAIN CONTENT ================= */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AppShell;
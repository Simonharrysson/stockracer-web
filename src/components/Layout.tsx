import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { trackPageView } from "../lib/analytics";

const pageTitles: Record<string, string> = {
  "/": "Home",
  "/stocks": "Stock Prices",
  "/insights": "Draft Insights",
  "/privacy": "Privacy Policy",
  "/terms": "Terms of Service",
  "/support": "Support",
};

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/stocks", label: "Stocks" },
  { to: "/insights", label: "Insights" },
  { to: "/support", label: "Support" },
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
];

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    trackPageView(pathname, pageTitles[pathname] ?? pathname);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-brown/10">
        <nav className="max-w-4xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            to="/"
            className="text-xl font-extrabold tracking-tight text-brown"
          >
            StockRacer
          </Link>
          <ul className="flex flex-wrap justify-center gap-1">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    pathname === to
                      ? "bg-gold/20 text-brown"
                      : "text-brown-muted hover:text-brown hover:bg-warm-gray"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-brown/10 mt-16">
        <div className="max-w-4xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-brown-muted">
          <p>
            &copy; {new Date().getFullYear()} StockRacer. All rights reserved.
          </p>
          <ul className="flex gap-4">
            <li>
              <Link
                to="/privacy"
                className="hover:text-brown transition-colors"
              >
                Privacy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-brown transition-colors">
                Terms
              </Link>
            </li>
            <li>
              <Link
                to="/support"
                className="hover:text-brown transition-colors"
              >
                Support
              </Link>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}

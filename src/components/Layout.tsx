import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { trackPageView } from "../lib/analytics";
import { supabase } from "../lib/supabase";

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

interface TickerStock {
  symbol: string;
  current_price: number | null;
  day_change_pct: number | null;
  currency: string | null;
}

function formatTickerPrice(price: number | null, currency: string | null) {
  if (price == null) return null;
  const sym =
    currency === "EUR" ? "€"
    : currency === "GBP" ? "£"
    : currency === "DKK" ? "kr"
    : "$";
  if (price >= 1000) return `${sym}${(price / 1000).toFixed(1)}k`;
  return `${sym}${price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

// Fallback static tickers while data loads
const STATIC_TICKERS = [
  { sym: "AAPL", up: true }, { sym: "TSLA", up: false }, { sym: "NVDA", up: true },
  { sym: "MSFT", up: true }, { sym: "GOOGL", up: true }, { sym: "AMZN", up: false },
  { sym: "META", up: true }, { sym: "NFLX", up: true }, { sym: "SPOT", up: false },
  { sym: "UBER", up: true }, { sym: "AMD", up: true }, { sym: "DIS", up: false },
];

export default function Layout() {
  const { pathname } = useLocation();
  const [tickerStocks, setTickerStocks] = useState<TickerStock[]>([]);

  useEffect(() => {
    trackPageView(pathname, pageTitles[pathname] ?? pathname);
  }, [pathname]);

  useEffect(() => {
    supabase
      .from("symbols")
      .select("symbol, current_price, day_change_pct, currency")
      .order("symbol")
      .then(({ data }) => {
        if (data && data.length > 0) setTickerStocks(data);
      });
  }, []);

  // Build ticker items — real data or fallback
  const tickerItems =
    tickerStocks.length > 0
      ? [...tickerStocks, ...tickerStocks] // doubled for seamless loop
      : [...STATIC_TICKERS, ...STATIC_TICKERS].map((t) => ({
          symbol: t.sym,
          current_price: null,
          day_change_pct: null,
          currency: null,
          _up: t.up,
        }));

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-brown/10">
        <nav className="max-w-4xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5">
            <img src="/favicon.png" alt="StockRacer" className="w-8 h-8 rounded-lg" />
            <span className="font-display font-bold text-xl tracking-tight text-brown">
              StockRacer
            </span>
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

        {/* Live ticker tape — always visible */}
        <div className="bg-brown overflow-hidden py-2 border-t border-white/5">
          <div
            className="animate-ticker flex"
            style={{
              // ~130px per item at 55px/s → scale duration with unique item count
              animationDuration: `${Math.max(tickerStocks.length || STATIC_TICKERS.length, 10) * 4.8}s`,
            }}
          >
            {tickerItems.map((item, i) => {
              const stock = item as TickerStock & { _up?: boolean };
              const up =
                stock.day_change_pct != null
                  ? stock.day_change_pct >= 0
                  : stock._up ?? true;
              const price = formatTickerPrice(stock.current_price, stock.currency);
              const pct =
                stock.day_change_pct != null
                  ? `${stock.day_change_pct >= 0 ? "+" : ""}${stock.day_change_pct.toFixed(2)}%`
                  : null;

              return (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 mx-5 text-xs font-mono font-semibold whitespace-nowrap"
                >
                  <span className={up ? "text-emerald-400" : "text-red-400"}>
                    {up ? "▲" : "▼"}
                  </span>
                  <span className="text-white/70 tracking-wider">{stock.symbol}</span>
                  {price && (
                    <span className="text-white/40">{price}</span>
                  )}
                  {pct && (
                    <span className={up ? "text-emerald-400/80" : "text-red-400/80"}>
                      {pct}
                    </span>
                  )}
                </span>
              );
            })}
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-brown/10 mt-16">
        <div className="max-w-4xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-brown-muted">
          <div className="flex items-center gap-2">
            <img src="/favicon.png" alt="StockRacer" className="w-5 h-5 rounded-md opacity-60" />
            <p>&copy; {new Date().getFullYear()} StockRacer. All rights reserved.</p>
          </div>
          <ul className="flex gap-4">
            <li>
              <Link to="/privacy" className="hover:text-brown transition-colors">
                Privacy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-brown transition-colors">
                Terms
              </Link>
            </li>
            <li>
              <Link to="/support" className="hover:text-brown transition-colors">
                Support
              </Link>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}

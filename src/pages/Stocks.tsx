import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { trackStocksSearch, trackStocksSort } from "../lib/analytics";
import SEO from "../components/SEO";

interface Symbol {
  symbol: string;
  company_name: string;
  current_price: number | null;
  prev_close: number | null;
  day_change_pct: number | null;
  price_time: string | null;
  asset_type: string | null;
  sector: string | null;
  logo: string | null;
  currency: string | null;
}

type SortField =
  | "symbol"
  | "company_name"
  | "current_price"
  | "day_change_pct"
  | "sector"
  | "price_time";
type SortDir = "asc" | "desc";

function formatTime(iso: string | null) {
  if (!iso) return "—";
  const d = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHrs = Math.floor(diffMin / 60);
  const diffDays = Math.floor(diffHrs / 24);

  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHrs < 24) return `${diffHrs}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function formatPrice(price: number | null, currency: string | null) {
  if (price == null) return "—";
  const sym =
    currency === "EUR"
      ? "€"
      : currency === "GBP"
        ? "£"
        : currency === "DKK"
          ? "kr"
          : "$";
  return `${sym}${price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function Stocks() {
  const [symbols, setSymbols] = useState<Symbol[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortField, setSortField] = useState<SortField>("symbol");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [filter, setFilter] = useState("");

  useEffect(() => {
    async function fetchSymbols() {
      const { data, error } = await supabase
        .from("symbols")
        .select(
          "symbol, company_name, current_price, prev_close, day_change_pct, price_time, asset_type, sector, logo, currency",
        )
        .order("symbol");

      if (error) {
        setError(error.message);
      } else {
        setSymbols(data ?? []);
      }
      setLoading(false);
    }
    fetchSymbols();
  }, []);

  useEffect(() => {
    if (!filter) return;
    const timer = setTimeout(() => trackStocksSearch(filter), 800);
    return () => clearTimeout(timer);
  }, [filter]);

  function handleSort(field: SortField) {
    const nextDir = sortField === field && sortDir === "asc" ? "desc" : "asc";
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
    trackStocksSort(field, nextDir);
  }

  const filtered = symbols.filter((s) => {
    if (!filter) return true;
    const q = filter.toLowerCase();
    return (
      s.symbol.toLowerCase().includes(q) ||
      (s.company_name ?? "").toLowerCase().includes(q) ||
      (s.sector ?? "").toLowerCase().includes(q)
    );
  });

  const sorted = [...filtered].sort((a, b) => {
    const dir = sortDir === "asc" ? 1 : -1;
    const av = a[sortField];
    const bv = b[sortField];
    if (av == null && bv == null) return 0;
    if (av == null) return 1;
    if (bv == null) return -1;
    if (typeof av === "number" && typeof bv === "number")
      return (av - bv) * dir;
    return String(av).localeCompare(String(bv)) * dir;
  });

  const arrow = (field: SortField) =>
    sortField === field ? (sortDir === "asc" ? " ↑" : " ↓") : "";

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <SEO
        title="Live Stock Prices & Market Data | StockRacer"
        description="Browse real-time stock prices and daily market changes for every stock available to draft in StockRacer — the free fantasy stock market game."
        canonical="/stocks"
      />
      <div className="text-center mb-12">
        <span className="inline-block px-4 py-1.5 rounded-full border border-gold/40 bg-gold/10 text-xs font-bold text-brown-light mb-6 tracking-widest uppercase">
          Live Market Data
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-brown mb-3">
          Stock Prices
        </h1>
        <div className="w-10 h-px bg-gold mx-auto mb-4" />
        <p className="text-brown-muted max-w-xl mx-auto">
          All stocks available in StockRacer with their latest prices and when
          they were last updated.
        </p>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by ticker, name, or sector…"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="w-full sm:max-w-md px-4 py-2.5 rounded-full border border-brown/15 bg-white text-brown placeholder:text-brown-muted/60 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 transition"
        />
      </div>

      {loading && (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-3 border-gold/30 border-t-gold rounded-full animate-spin" />
        </div>
      )}

      {error && (
        <div className="bg-red-50 text-red-700 px-6 py-4 rounded-2xl text-sm">
          Failed to load stocks: {error}
        </div>
      )}

      {!loading && !error && (
        <>
          <p className="text-sm text-brown-muted mb-4">
            {filtered.length} stock{filtered.length !== 1 ? "s" : ""}
          </p>

          {/* Mobile cards */}
          <div className="sm:hidden space-y-3">
            {sorted.map((s) => (
              <div
                key={s.symbol}
                className="bg-white rounded-[18px] p-4 shadow-md shadow-brown/5"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2.5">
                    {s.logo && (
                      <img
                        src={s.logo}
                        alt=""
                        className="w-7 h-7 rounded-full object-cover bg-warm-gray"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                    )}
                    <div>
                      <span className="font-bold text-sm">{s.symbol}</span>
                      <span className="text-brown-muted text-xs ml-2">
                        {s.company_name}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      s.asset_type === "crypto"
                        ? "bg-purple-100 text-purple-700"
                        : "bg-gold/15 text-brown-light"
                    }`}
                  >
                    {s.asset_type ?? "—"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-lg">
                    {formatPrice(s.current_price, s.currency)}
                  </span>
                  <div className="text-right">
                    {s.day_change_pct != null && (
                      <span
                        className={`text-sm font-semibold ${
                          s.day_change_pct >= 0
                            ? "text-green-600"
                            : "text-red-500"
                        }`}
                      >
                        {s.day_change_pct >= 0 ? "+" : ""}
                        {s.day_change_pct.toFixed(2)}%
                      </span>
                    )}
                    <p className="text-xs text-brown-muted mt-0.5">
                      {formatTime(s.price_time)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <div className="hidden sm:block bg-white rounded-[18px] shadow-md shadow-brown/5 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-brown/10 text-left">
                    <th
                      className="px-5 py-3.5 font-semibold text-brown-muted cursor-pointer hover:text-brown transition-colors select-none"
                      onClick={() => handleSort("symbol")}
                    >
                      Ticker{arrow("symbol")}
                    </th>
                    <th
                      className="px-5 py-3.5 font-semibold text-brown-muted cursor-pointer hover:text-brown transition-colors select-none"
                      onClick={() => handleSort("company_name")}
                    >
                      Company{arrow("company_name")}
                    </th>
                    <th
                      className="px-5 py-3.5 font-semibold text-brown-muted cursor-pointer hover:text-brown transition-colors text-right select-none"
                      onClick={() => handleSort("current_price")}
                    >
                      Price{arrow("current_price")}
                    </th>
                    <th
                      className="px-5 py-3.5 font-semibold text-brown-muted cursor-pointer hover:text-brown transition-colors text-right select-none"
                      onClick={() => handleSort("day_change_pct")}
                    >
                      Change{arrow("day_change_pct")}
                    </th>
                    <th
                      className="px-5 py-3.5 font-semibold text-brown-muted cursor-pointer hover:text-brown transition-colors select-none"
                      onClick={() => handleSort("sector")}
                    >
                      Sector{arrow("sector")}
                    </th>
                    <th
                      className="px-5 py-3.5 font-semibold text-brown-muted cursor-pointer hover:text-brown transition-colors text-right select-none"
                      onClick={() => handleSort("price_time")}
                    >
                      Updated{arrow("price_time")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sorted.map((s, i) => (
                    <tr
                      key={s.symbol}
                      className={`border-b border-brown/5 hover:bg-cream-dark/50 transition-colors ${
                        i % 2 === 0 ? "" : "bg-cream/50"
                      }`}
                    >
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2.5">
                          {s.logo && (
                            <img
                              src={s.logo}
                              alt=""
                              className="w-6 h-6 rounded-full object-cover bg-warm-gray"
                              onError={(e) => {
                                (e.target as HTMLImageElement).style.display =
                                  "none";
                              }}
                            />
                          )}
                          <span className="font-bold">{s.symbol}</span>
                          {s.asset_type === "crypto" && (
                            <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-purple-100 text-purple-700">
                              CRYPTO
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-3 text-brown-muted">
                        {s.company_name}
                      </td>
                      <td className="px-5 py-3 text-right font-medium tabular-nums">
                        {formatPrice(s.current_price, s.currency)}
                      </td>
                      <td className="px-5 py-3 text-right tabular-nums">
                        {s.day_change_pct != null ? (
                          <span
                            className={`font-medium ${
                              s.day_change_pct >= 0
                                ? "text-green-600"
                                : "text-red-500"
                            }`}
                          >
                            {s.day_change_pct >= 0 ? "+" : ""}
                            {s.day_change_pct.toFixed(2)}%
                          </span>
                        ) : (
                          <span className="text-brown-muted">—</span>
                        )}
                      </td>
                      <td className="px-5 py-3 text-brown-muted text-xs">
                        {s.sector ?? "—"}
                      </td>
                      <td className="px-5 py-3 text-right text-brown-muted text-xs">
                        {formatTime(s.price_time)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

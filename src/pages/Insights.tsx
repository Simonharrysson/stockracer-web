import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { trackInsightsLoaded } from "../lib/analytics";
import SEO from "../components/SEO";

interface Pick {
  symbol: string;
  company_name: string;
  logo: string | null;
  sector: string | null;
  current_price: number;
  day_change_pct: number | null;
  pick_count: number;
}

interface Category {
  id: string;
  name: string;
  icon: string;
  symbols: string[];
  priority: number;
}

interface Player {
  username: string;
  account_balance: number;
  all_time_pnl: number;
}

function formatBalance(n: number) {
  return `$${Math.round(n).toLocaleString("en-US")}`;
}

function formatPnl(n: number) {
  const rounded = Math.round(n);
  return `${rounded >= 0 ? "+" : ""}$${Math.abs(rounded).toLocaleString("en-US")}`;
}

export default function Insights() {
  const [picks, setPicks] = useState<Pick[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      const [picksRes, playersRes, categoriesRes] = await Promise.all([
        supabase.rpc("get_popular_picks"),
        supabase.rpc("get_global_rankings"),
        supabase
          .from("asset_categories")
          .select("id, name, icon, symbols, priority")
          .eq("is_active", true)
          .order("priority"),
      ]);

      if (picksRes.error) {
        setError(picksRes.error.message);
      } else if (playersRes.error) {
        setError(playersRes.error.message);
      } else if (categoriesRes.error) {
        setError(categoriesRes.error.message);
      } else {
        const picks = picksRes.data ?? [];
        setPicks(picks);
        setPlayers(playersRes.data ?? []);
        setCategories(categoriesRes.data ?? []);
        trackInsightsLoaded(
          picks.reduce((sum: number, p: Pick) => sum + p.pick_count, 0),
          picks.length,
        );
      }
      setLoading(false);
    }
    fetchData();
  }, []);

  const totalPicks = picks.reduce((sum, p) => sum + p.pick_count, 0);

  // Build a lookup from symbol -> pick
  const pickBySymbol = new Map(picks.map((p) => [p.symbol, p]));

  // For each category, find picks in it, sorted by pick_count desc
  const categoryPicks = categories.map((cat) => ({
    category: cat,
    ranked: cat.symbols
      .map((sym) => pickBySymbol.get(sym))
      .filter((p): p is Pick => p !== undefined)
      .sort((a, b) => b.pick_count - a.pick_count),
  }));

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <SEO
        title="Stock Draft Insights & Analytics | StockRacer"
        description="Discover which stocks are most picked in StockRacer drafts, sector breakdowns, and player trends. See what the top fantasy stock market players are drafting."
        canonical="/insights"
      />
      <div className="text-center mb-12">
        <span className="inline-block px-4 py-1.5 rounded-full border border-gold/40 bg-gold/10 text-xs font-bold text-brown-light mb-6 tracking-widest uppercase">
          Draft Analytics
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-brown mb-3">
          Draft Insights
        </h1>
        <div className="w-10 h-px bg-gold mx-auto mb-4" />
        <p className="text-brown-muted max-w-xl mx-auto">
          See which stocks players are drafting most and who's topping the
          global rankings.
        </p>
      </div>

      {loading && (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-3 border-gold/30 border-t-gold rounded-full animate-spin" />
        </div>
      )}

      {error && (
        <div className="bg-red-50 text-red-700 px-6 py-4 rounded-2xl text-sm">
          Failed to load insights: {error}
        </div>
      )}

      {!loading && !error && (
        <div className="space-y-12">
          {/* Top Picks per Category */}
          <div>
            <h2 className="font-display text-2xl font-bold text-brown mb-4">Top Picks per Category</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {categoryPicks.map(({ category, ranked }) => (
                <div
                  key={category.id}
                  className="bg-white rounded-[18px] shadow-md shadow-brown/5 p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-base flex items-center gap-2">
                      <span>{category.icon}</span>
                      {category.name}
                    </h3>
                    <span className="text-xs text-brown-muted tabular-nums">
                      {ranked.reduce((s, p) => s + p.pick_count, 0)} picks
                    </span>
                  </div>
                  {ranked.length === 0 ? (
                    <p className="text-xs text-brown-muted px-3 py-2">No picks yet</p>
                  ) : (
                    <div className="space-y-1.5">
                      {ranked.slice(0, 5).map((p, i) => (
                        <div
                          key={p.symbol}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-cream-dark/50 transition-colors"
                        >
                          <span className="text-xs font-bold text-brown-muted w-4 text-right shrink-0">
                            {i + 1}
                          </span>
                          {p.logo && (
                            <img
                              src={p.logo}
                              alt=""
                              className="w-6 h-6 rounded-full object-cover bg-warm-gray shrink-0"
                              onError={(e) => {
                                (e.target as HTMLImageElement).style.display = "none";
                              }}
                            />
                          )}
                          <div className="flex-1 min-w-0">
                            <span className="font-bold text-sm">{p.symbol}</span>
                            <span className="text-brown-muted text-xs ml-1.5 truncate">
                              {p.company_name}
                            </span>
                          </div>
                          <span className="text-xs font-semibold text-brown-light tabular-nums shrink-0">
                            {p.pick_count} pick{p.pick_count !== 1 ? "s" : ""}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Global Rankings */}
          <div>
            <h2 className="font-display text-2xl font-bold text-brown mb-4">Global Rankings</h2>

            <div className="space-y-2.5">
              {players.slice(0, 5).map((player, i) => (
                <div
                  key={player.username}
                  className="flex items-center gap-4 bg-cream-dark/40 rounded-2xl px-4 py-3.5"
                >
                  <span className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-sm font-bold text-brown-light shrink-0">
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-base truncate">
                      {player.username}
                    </p>
                    <p
                      className={`text-sm font-medium ${
                        player.all_time_pnl >= 0
                          ? "text-green-600"
                          : "text-red-500"
                      }`}
                    >
                      {formatPnl(player.all_time_pnl)} all-time
                    </p>
                  </div>
                  <span className="text-xl font-bold tabular-nums shrink-0">
                    {formatBalance(player.account_balance)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Summary stat */}
          <p className="text-center text-sm text-brown-muted">
            Based on {totalPicks} total picks across {picks.length} unique
            stocks
          </p>
        </div>
      )}
    </section>
  );
}

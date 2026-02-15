import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { supabase } from "../lib/supabase";

interface Pick {
  symbol: string;
  company_name: string;
  logo: string | null;
  sector: string | null;
  current_price: number;
  day_change_pct: number | null;
  pick_count: number;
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
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      const [picksRes, playersRes] = await Promise.all([
        supabase.rpc("get_popular_picks"),
        supabase.rpc("get_global_rankings"),
      ]);

      if (picksRes.error) {
        setError(picksRes.error.message);
      } else if (playersRes.error) {
        setError(playersRes.error.message);
      } else {
        setPicks(picksRes.data ?? []);
        setPlayers(playersRes.data ?? []);
      }
      setLoading(false);
    }
    fetchData();
  }, []);

  const top10 = picks.slice(0, 10);
  const totalPicks = picks.reduce((sum, p) => sum + p.pick_count, 0);

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <span className="inline-block px-4 py-1.5 rounded-full bg-gold/20 text-sm font-semibold text-brown-light mb-4">
          Draft Analytics
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
          Draft Insights
        </h1>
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
          {/* Most Drafted Stocks */}
          <div className="bg-white rounded-[18px] shadow-md shadow-brown/5 p-6">
            <h2 className="text-xl font-bold mb-1">Most Drafted Stocks</h2>
            <p className="text-brown-muted text-sm mb-6">
              Top 10 most popular picks across all drafts
            </p>

            <div className="w-full h-72 sm:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={top10}
                  layout="vertical"
                  margin={{ top: 0, right: 20, bottom: 0, left: 0 }}
                >
                  <XAxis type="number" allowDecimals={false} hide />
                  <YAxis
                    type="category"
                    dataKey="symbol"
                    width={55}
                    tick={{ fill: "#2D1810", fontSize: 13, fontWeight: 600 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid #E8C86D",
                      boxShadow: "0 4px 12px rgba(45,24,16,0.08)",
                    }}
                    formatter={(value: number | undefined) => [
                      `${value ?? 0} pick${value !== 1 ? "s" : ""}`,
                      "Drafted",
                    ]}
                    cursor={{ fill: "rgba(232,200,109,0.1)" }}
                  />
                  <Bar
                    dataKey="pick_count"
                    fill="#E8C86D"
                    radius={[0, 8, 8, 0]}
                    barSize={24}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Ranked list */}
            <div className="mt-6 space-y-2">
              {top10.map((p, i) => (
                <div
                  key={p.symbol}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-cream-dark/50 transition-colors"
                >
                  <span className="text-sm font-bold text-brown-muted w-6 text-right">
                    {i + 1}
                  </span>
                  {p.logo && (
                    <img
                      src={p.logo}
                      alt=""
                      className="w-7 h-7 rounded-full object-cover bg-warm-gray"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <span className="font-bold text-sm">{p.symbol}</span>
                    <span className="text-brown-muted text-xs ml-2 truncate">
                      {p.company_name}
                    </span>
                  </div>
                  <span className="text-xs text-brown-muted hidden sm:inline">
                    {p.sector ?? "—"}
                  </span>
                  <span className="text-sm font-semibold text-brown-light tabular-nums">
                    {p.pick_count} pick{p.pick_count !== 1 ? "s" : ""}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Global Rankings */}
          <div>
            <h2 className="text-xl font-bold mb-4">Global Rankings</h2>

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

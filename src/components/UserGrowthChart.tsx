import { useEffect, useState } from "react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { supabase } from "../lib/supabase"

interface DataPoint {
  date: string
  ios?: number
  android?: number
  total?: number
}

interface TooltipEntry {
  dataKey: string
  value: number
  color: string
}

interface CustomTooltipProps {
  active?: boolean
  payload?: TooltipEntry[]
  label?: string
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length || !label) return null
  const date = new Date(label)
  const formatted = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
  const labels: Record<string, string> = { ios: "iOS", android: "Android", total: "Total" }
  return (
    <div
      style={{
        background: "#FFFCF5",
        border: "1px solid #E8C86D",
        borderRadius: 12,
        padding: "12px 16px",
        boxShadow: "0 4px 16px rgba(45,24,16,0.08)",
        minWidth: 140,
      }}
    >
      <p style={{ color: "#8B6F5E", fontSize: 11, marginBottom: 8 }}>{formatted}</p>
      {payload.map((entry) => (
        <div
          key={entry.dataKey}
          style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: entry.color,
              flexShrink: 0,
            }}
          />
          <span style={{ color: "#8B6F5E", fontSize: 12 }}>
            {labels[entry.dataKey] ?? entry.dataKey}
          </span>
          <span style={{ color: "#2D1810", fontSize: 14, fontWeight: 700, marginLeft: "auto" }}>
            {entry.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  )
}

const TIME_RANGES = [
  { value: "all", label: "All time" },
  { value: "90d", label: "90 days" },
  { value: "30d", label: "30 days" },
]

export function UserGrowthChart() {
  const [allData, setAllData] = useState<DataPoint[]>([])
  const [hasPlatformSplit, setHasPlatformSplit] = useState(false)
  const [timeRange, setTimeRange] = useState("all")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      // Try push_tokens first for iOS/Android split
      const { data: tokenData, error: tokenError } = await supabase
        .from("push_tokens")
        .select("created_at, platform, user_id")
        .order("created_at")
        .limit(10000)

      if (!tokenError && tokenData && tokenData.length > 0) {
        // Deduplicate: keep first token per user
        const seen = new Set<string>()
        const unique = tokenData.filter((row) => {
          if (seen.has(row.user_id)) return false
          seen.add(row.user_id)
          return true
        })

        const byDay = new Map<string, { ios: number; android: number }>()
        for (const row of unique) {
          if (!row.created_at) continue
          const day = row.created_at.substring(0, 10)
          const entry = byDay.get(day) ?? { ios: 0, android: 0 }
          const p = (row.platform ?? "").toLowerCase()
          if (p === "ios") entry.ios++
          else if (p === "android") entry.android++
          byDay.set(day, entry)
        }

        const sorted = [...byDay.entries()].sort(([a], [b]) => a.localeCompare(b))
        let cumIos = 0, cumAndroid = 0
        const points: DataPoint[] = sorted.map(([date, { ios, android }]) => {
          cumIos += ios
          cumAndroid += android
          return { date, ios: cumIos, android: cumAndroid }
        })

        setAllData(points)
        setHasPlatformSplit(true)
        setLoading(false)
        return
      }

      // Fallback: profiles table for total count
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("created_at")
        .order("created_at")
        .limit(10000)

      if (!profileError && profileData) {
        const byDay = new Map<string, number>()
        for (const row of profileData) {
          const day = row.created_at.substring(0, 10)
          byDay.set(day, (byDay.get(day) ?? 0) + 1)
        }
        const sorted = [...byDay.entries()].sort(([a], [b]) => a.localeCompare(b))
        let cum = 0
        const points: DataPoint[] = sorted.map(([date, n]) => {
          cum += n
          return { date, total: cum }
        })
        setAllData(points)
        setHasPlatformSplit(false)
      }

      setLoading(false)
    }
    fetchData()
  }, [])

  const filteredData = (() => {
    if (timeRange === "all" || allData.length === 0) return allData
    const days = timeRange === "30d" ? 30 : 90
    const cutoff = new Date()
    cutoff.setDate(cutoff.getDate() - days)
    const cutoffStr = cutoff.toISOString().substring(0, 10)
    return allData.filter((d) => d.date >= cutoffStr)
  })()

  const latest = filteredData[filteredData.length - 1]

  return (
    <div className="bg-white rounded-[18px] shadow-md shadow-brown/5 overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-6 py-5 border-b border-warm-gray">
        <div className="flex items-center gap-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-brown leading-tight">
              Player Growth
            </h2>
            <p className="text-brown-muted text-sm mt-0.5">Cumulative registered racers</p>
          </div>
          {!loading && latest && hasPlatformSplit && (
            <div className="flex items-center gap-4 pl-4 border-l border-warm-gray">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-gold-dark" />
                <span className="text-xs font-semibold text-brown-muted">
                  iOS&nbsp;
                  <span className="text-brown tabular-nums">{latest.ios?.toLocaleString()}</span>
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-brown-light" />
                <span className="text-xs font-semibold text-brown-muted">
                  Android&nbsp;
                  <span className="text-brown tabular-nums">{latest.android?.toLocaleString()}</span>
                </span>
              </div>
            </div>
          )}
          {!loading && latest && !hasPlatformSplit && (
            <div className="pl-4 border-l border-warm-gray">
              <span className="text-xs font-semibold text-brown-muted">
                Total&nbsp;
                <span className="text-brown tabular-nums">{latest.total?.toLocaleString()}</span>
              </span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-1 bg-warm-gray rounded-xl p-1 self-start sm:self-auto">
          {TIME_RANGES.map((r) => (
            <button
              key={r.value}
              onClick={() => setTimeRange(r.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                timeRange === r.value
                  ? "bg-gold text-brown shadow-sm"
                  : "text-brown-muted hover:text-brown"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="px-4 pb-5 pt-4">
        {loading ? (
          <div className="h-[260px] flex items-center justify-center">
            <div className="w-7 h-7 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
          </div>
        ) : filteredData.length < 2 ? (
          <div className="h-[260px] flex items-center justify-center text-brown-muted text-sm">
            Not enough data yet
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={filteredData} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="iosGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#E8C86D" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#E8C86D" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="androidGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#5C3D2E" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#5C3D2E" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="totalGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#E8C86D" stopOpacity={0.45} />
                  <stop offset="95%" stopColor="#E8C86D" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="#F5EDE3" />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={28}
                tick={{ fill: "#8B6F5E", fontSize: 11 }}
                tickFormatter={(value: string) =>
                  new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric" })
                }
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={38}
                domain={["auto", "auto"]}
                tick={{ fill: "#8B6F5E", fontSize: 11 }}
                tickFormatter={(v: number) =>
                  v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v)
                }
              />
              <Tooltip
                content={<CustomTooltip />}
                cursor={{ stroke: "#E8C86D", strokeWidth: 1, strokeDasharray: "4 2" }}
              />
              {hasPlatformSplit ? (
                <>
                  <Area
                    dataKey="android"
                    type="natural"
                    fill="url(#androidGradient)"
                    stroke="#5C3D2E"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4, fill: "#5C3D2E", stroke: "#FFFCF5", strokeWidth: 2 }}
                  />
                  <Area
                    dataKey="ios"
                    type="natural"
                    fill="url(#iosGradient)"
                    stroke="#D4A843"
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{ r: 5, fill: "#D4A843", stroke: "#FFFCF5", strokeWidth: 2 }}
                  />
                </>
              ) : (
                <Area
                  dataKey="total"
                  type="natural"
                  fill="url(#totalGradient)"
                  stroke="#D4A843"
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ r: 5, fill: "#D4A843", stroke: "#FFFCF5", strokeWidth: 2 }}
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  )
}

import { useEffect, useRef, useState } from "react";
import { supabase } from "../lib/supabase";

interface Stats {
  games: number;
  users: number;
  stocks: number;
  reactions: number;
}

// Simple easing hook
const useAnimatedValue = (value: number, duration: number = 1500) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const startValue = displayValue;
    const endValue = value;

    if (startValue === endValue) return;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);

      // Ease out expo
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

      const current = startValue + (endValue - startValue) * ease;
      setDisplayValue(Math.floor(current));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setDisplayValue(endValue);
      }
    };

    window.requestAnimationFrame(step);
  }, [value]);

  return displayValue;
};

export default function PlatformStats() {
  const [stats, setStats] = useState<Stats>({ games: 0, users: 0, stocks: 0, reactions: 0 });
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    async function fetchStats() {
      try {
        const { data: rpcData, error: rpcError } =
          await supabase.rpc("get_platform_stats");

        if (!rpcError && rpcData) {
          const d = rpcData as { games: number; users: number; stocks: number; reactions: number };
          setStats({
            games: d.games || 0,
            users: d.users || 0,
            stocks: d.stocks || 0,
            reactions: d.reactions || 0,
          });
        }
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    }

    fetchStats();

    // Poll every 10 seconds
    const interval = setInterval(fetchStats, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-brown text-white py-16 sm:py-24 relative overflow-hidden transition-all duration-1000 ease-out"
      style={{ opacity: visible ? 1 : 0.06, transform: visible ? "translateY(0)" : "translateY(18px)" }}
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-10">
        <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-gold blur-[100px]" />
        <div className="absolute top-[40%] -right-[10%] w-[50%] h-[50%] rounded-full bg-gold blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-white mb-4 max-w-full break-words">
            NUMBERS DON'T LIE.
          </h2>
          <p className="text-gold text-lg sm:text-xl font-medium tracking-wide uppercase max-w-full break-words">
            Risk Free. Real Stocks. Real Competition.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-12 text-center">
          <StatItem label="Total Races" value={stats.games} suffix="+" />
          <StatItem label="Active Racers" value={stats.users} suffix="" />
          <StatItem label="Stocks Tracked" value={stats.stocks} suffix="" />
          <StatItem label="Reactions" value={stats.reactions} suffix="" />
        </div>
      </div>
    </section>
  );
}

function StatItem({
  label,
  value,
  suffix,
}: {
  label: string;
  value: number;
  suffix: string;
}) {
  const animatedValue = useAnimatedValue(value);

  return (
    <div className="flex flex-col items-center">
      <span className="text-5xl sm:text-6xl md:text-7xl font-black text-gold tracking-tight mb-2 drop-shadow-lg tabular-nums">
        {animatedValue.toLocaleString()}
        {suffix}
      </span>
      <span className="text-brown-muted text-sm sm:text-base font-bold uppercase tracking-widest">
        {label}
      </span>
    </div>
  );
}

import PlatformStats from "../components/PlatformStats";
import { UserGrowthChart } from "../components/UserGrowthChart";
import { ScreenshotCarousel } from "../components/ScreenshotCarousel";
import { trackAppStoreClick, trackPlayStoreClick } from "../lib/analytics";
import SEO from "../components/SEO";

const APP_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "StockRacer",
  operatingSystem: "iOS, Android",
  applicationCategory: "GameApplication",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    ratingCount: "50",
  },
  description:
    "StockRacer is the fantasy stock market drafting game. Draft real stocks with friends in a live snake draft, then compete to see who picks the best-performing portfolio.",
  url: "https://stockracer.app",
  downloadUrl: [
    "https://apps.apple.com/mt/app/stockracer/id6758136234",
    "https://play.google.com/store/apps/details?id=com.simonharrysson.stockracer",
  ],
};


const steps = [
  {
    num: "01",
    icon: "🏁",
    title: "Join a League",
    desc: "Create or join a league with friends, family, or coworkers.",
  },
  {
    num: "02",
    icon: "📋",
    title: "Draft Your Stocks",
    desc: "Take turns picking real stocks in a snake-style draft.",
  },
  {
    num: "03",
    icon: "📈",
    title: "Race to the Top",
    desc: "Track real market performance and compete for the best returns.",
  },
];

const features = [
  {
    icon: "⚡",
    title: "Real Market Data",
    desc: "Portfolios track actual stock market performance in real-time.",
  },
  {
    icon: "🔄",
    title: "Snake Drafts",
    desc: "Fair, exciting drafts just like fantasy sports — pick order reverses each round.",
  },
  {
    icon: "👥",
    title: "Leagues & Friends",
    desc: "Compete head-to-head with friends in private leagues.",
  },
  {
    icon: "🛡️",
    title: "No Real Money",
    desc: "All the thrill of the market, none of the financial risk.",
  },
];


const CHART_POINTS = "0,190 80,162 160,145 240,118 320,94 410,68 500,42 580,22 640,8";

const AppStoreIcon = () => (
  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
);

const PlayStoreIcon = () => (
  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3.18 23.76c.37.2.8.22 1.2.06l12.15-7.02-2.64-2.64-10.71 9.6zm-1.14-20.4C2 3.6 2 3.86 2 4.14v15.72c0 .28 0 .54.04.78l10.02-10.02L2.04 3.36zM20.12 10.2l-2.56-1.48-3.06 3.06 3.06 3.06 2.58-1.5c.74-.42.74-1.62-.02-2.14zM4.38.18C3.98.02 3.55.04 3.18.24l10.72 10.72 2.64-2.64L4.38.18z" />
  </svg>
);

export default function Home() {
  return (
    <>
      <SEO
        title="StockRacer — Fantasy Stock Market Drafting Game"
        description="Draft real stocks with friends in a live snake draft, then compete to see who picks the best-performing portfolio. StockRacer is the free fantasy stock market game — no real money, all the fun."
        canonical="/"
        jsonLd={APP_JSON_LD}
      />
      {/* Hero */}
      <section className="relative max-w-5xl mx-auto px-6 pt-16 sm:pt-24 pb-20 text-center overflow-hidden">
        {/* Decorative rising chart — very subtle */}
        <div
          className="absolute bottom-0 left-0 right-0 pointer-events-none select-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 640 200"
            className="w-full opacity-[0.06]"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E8C86D" stopOpacity="1" />
                <stop offset="100%" stopColor="#E8C86D" stopOpacity="0" />
              </linearGradient>
            </defs>
            <polyline
              points={CHART_POINTS}
              fill="none"
              stroke="#E8C86D"
              strokeWidth="3"
            />
            <polygon
              points={`${CHART_POINTS} 640,200 0,200`}
              fill="url(#chartGrad)"
            />
          </svg>
        </div>

        <div className="relative z-10">
          <span className="animate-fade-up inline-block px-4 py-1.5 rounded-full border border-gold/40 bg-gold/10 text-xs font-bold text-brown-light mb-8 tracking-widest uppercase">
            Fantasy Stock Market Game
          </span>

          <h1 className="animate-fade-up-1 font-display text-5xl sm:text-7xl md:text-[5.5rem] font-bold tracking-tight leading-[0.92] mb-6 text-brown">
            Draft Stocks.
            <br />
            Race Your{" "}
            <em className="not-italic text-gold-dark italic">Friends.</em>
          </h1>

          <p className="animate-fade-up-2 text-base sm:text-lg text-brown-muted max-w-lg mx-auto mb-10 leading-relaxed">
            StockRacer is the fantasy stock market drafting game. Build a
            portfolio through a live draft, then compete to see who picks the
            best-performing stocks.
          </p>

          <div className="animate-fade-up-3 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://apps.apple.com/mt/app/stockracer/id6758136234"
              onClick={() => trackAppStoreClick("hero")}
              className="inline-flex items-center gap-3 px-8 py-4 bg-brown hover:bg-brown-light text-cream font-bold rounded-full text-base sm:text-lg shadow-xl shadow-brown/25 transition-colors"
            >
              <AppStoreIcon />
              Download on the App Store
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.simonharrysson.stockracer"
              onClick={() => trackPlayStoreClick("hero")}
              className="inline-flex items-center gap-3 px-8 py-4 bg-brown hover:bg-brown-light text-cream font-bold rounded-full text-base sm:text-lg shadow-xl shadow-brown/25 transition-colors"
            >
              <PlayStoreIcon />
              Get it on Google Play
            </a>
          </div>
        </div>
      </section>

      <PlatformStats />

      {/* User Growth Chart */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <UserGrowthChart />
      </section>

      {/* How It Works */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <p className="text-xs font-bold tracking-widest uppercase text-gold-dark mb-3">
            Simple by design
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-brown">
            How It Works
          </h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-5">
          {steps.map((step) => (
            <div
              key={step.num}
              className="relative bg-white rounded-2xl p-8 shadow-sm border border-brown/5 text-center hover:shadow-md hover:border-gold/20 transition-all duration-300"
            >
              {/* Ghost number watermark */}
              <div className="absolute top-4 right-5 font-display font-black text-5xl text-brown/5 leading-none select-none pointer-events-none">
                {step.num}
              </div>
              <div className="text-3xl mb-4">{step.icon}</div>
              <div className="w-8 h-px bg-gold mx-auto mb-4" />
              <h3 className="font-bold text-base mb-2 text-brown">{step.title}</h3>
              <p className="text-brown-muted text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <ScreenshotCarousel />

      {/* Features */}
      <section className="bg-warm-gray">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <p className="text-xs font-bold tracking-widest uppercase text-gold-dark mb-3">
              Built different
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-brown">
              Why StockRacer?
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {features.map((f) => (
              <div
                key={f.title}
                className="group bg-white rounded-2xl p-7 shadow-sm border border-brown/5 hover:shadow-md hover:border-gold/30 transition-all duration-300 flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center text-2xl flex-shrink-0">
                  {f.icon}
                </div>
                <div>
                  <h3 className="font-bold text-base mb-1.5 text-brown">{f.title}</h3>
                  <p className="text-brown-muted text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-brown overflow-hidden">
        {/* Ambient glow orbs */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-gold/10 blur-[120px]" />
          <div className="absolute -bottom-1/2 -left-1/4 w-[400px] h-[400px] rounded-full bg-gold/5 blur-[80px]" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 py-24 text-center">
          <p className="text-gold text-xs font-bold tracking-widest uppercase mb-4">
            Free to play
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5 leading-tight">
            Ready to Race?
          </h2>
          <p className="text-white/50 mb-10 max-w-sm mx-auto text-lg leading-relaxed">
            Download StockRacer and start your first draft today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://apps.apple.com/mt/app/stockracer/id6758136234"
              onClick={() => trackAppStoreClick("cta")}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gold hover:bg-gold-dark text-brown font-bold rounded-full text-lg shadow-xl shadow-gold/20 transition-colors"
            >
              <AppStoreIcon />
              Get the App — It's Free
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.simonharrysson.stockracer"
              onClick={() => trackPlayStoreClick("cta")}
              className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full text-lg transition-colors"
            >
              <PlayStoreIcon />
              Google Play
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

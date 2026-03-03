import PlatformStats from "../components/PlatformStats";
import { trackAppStoreClick } from "../lib/analytics";

const steps = [
  {
    num: "1",
    title: "Join a League",
    desc: "Create or join a league with friends, family, or coworkers.",
  },
  {
    num: "2",
    title: "Draft Your Stocks",
    desc: "Take turns picking real stocks in a snake-style draft.",
  },
  {
    num: "3",
    title: "Race to the Top",
    desc: "Track real market performance and compete for the best returns.",
  },
];

const features = [
  {
    title: "Real Market Data",
    desc: "Portfolios track actual stock market performance in real-time.",
  },
  {
    title: "Snake Drafts",
    desc: "Fair, exciting drafts just like fantasy sports — pick order reverses each round.",
  },
  {
    title: "Leagues & Friends",
    desc: "Compete head-to-head with friends in private leagues.",
  },
  {
    title: "No Real Money",
    desc: "All the thrill of the market, none of the financial risk.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-16 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-gold/20 text-sm font-semibold text-brown-light mb-6">
          Fantasy Stock Market
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6">
          Draft Stocks.
          <br />
          Race Your Friends.
        </h1>
        <p className="text-lg sm:text-xl text-brown-muted max-w-2xl mx-auto mb-10">
          StockRacer is the fantasy stock market drafting game. Build a
          portfolio through a live draft, then compete to see who picks the
          best-performing stocks.
        </p>
        <a
          href="https://apps.apple.com/mt/app/stockracer/id6758136234"
          onClick={() => trackAppStoreClick("hero")}
          className="inline-block px-8 py-3.5 bg-gold hover:bg-gold-dark text-brown font-bold rounded-full text-lg shadow-lg shadow-gold/25 transition-colors"
        >
          Download on the App Store
        </a>
      </section>

      <PlatformStats />

      {/* How It Works */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-12">
          How It Works
        </h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div
              key={step.num}
              className="bg-white rounded-[18px] p-6 shadow-md shadow-brown/5 text-center"
            >
              <div className="w-10 h-10 rounded-full bg-gold/20 text-brown font-extrabold text-lg flex items-center justify-center mx-auto mb-4">
                {step.num}
              </div>
              <h3 className="font-bold text-lg mb-2">{step.title}</h3>
              <p className="text-brown-muted text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-warm-gray">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-12">
            Why StockRacer?
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-[18px] p-6 shadow-md shadow-brown/5"
              >
                <h3 className="font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-brown-muted text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
          Ready to Race?
        </h2>
        <p className="text-brown-muted mb-8 max-w-lg mx-auto">
          Download StockRacer and start your first draft today.
        </p>
        <a
          href="https://apps.apple.com/mt/app/stockracer/id6758136234"
          onClick={() => trackAppStoreClick("cta")}
          className="inline-block px-8 py-3.5 bg-gold hover:bg-gold-dark text-brown font-bold rounded-full text-lg shadow-lg shadow-gold/25 transition-colors"
        >
          Get the App
        </a>
      </section>
    </>
  );
}

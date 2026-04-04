import { trackSupportEmailClick } from "../lib/analytics";
import SEO from "../components/SEO";

export default function Support() {
  return (
    <>
      <SEO
        title="Help & Support | StockRacer"
        description="Get help with StockRacer. Find answers to FAQs, learn how to delete your account, and contact our support team for the fantasy stock market game."
        canonical="/support"
      />
      <article className="max-w-3xl mx-auto px-6 py-16">
      {/* Page header — matches Home style */}
      <div className="text-center mb-14">
        <span className="inline-block px-4 py-1.5 rounded-full border border-gold/40 bg-gold/10 text-xs font-bold text-brown-light mb-6 tracking-widest uppercase">
          Help & Support
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-brown mb-3">
          We're Here for You
        </h1>
        <div className="w-10 h-px bg-gold mx-auto mb-4" />
        <p className="text-brown-muted">
          Need help with StockRacer? We've got you covered.
        </p>
      </div>

      <div className="space-y-5">
        {/* Contact */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-brown/5 hover:shadow-md hover:border-gold/20 transition-all duration-300">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center text-2xl flex-shrink-0">
              ✉️
            </div>
            <div className="flex-1">
              <h2 className="font-display text-xl font-bold text-brown mb-2">Contact Us</h2>
              <p className="text-brown-light mb-5 leading-relaxed">
                For questions, bug reports, or feedback, reach out by email and we'll get back to you as
                soon as possible.
              </p>
              <a
                href="mailto:hello@stockracer.app"
                onClick={() => trackSupportEmailClick("contact")}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-brown hover:bg-brown-light text-cream font-bold rounded-full transition-colors text-sm"
              >
                hello@stockracer.app
              </a>
            </div>
          </div>
        </div>

        {/* Account Deletion */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-brown/5 hover:shadow-md hover:border-gold/20 transition-all duration-300">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center text-2xl flex-shrink-0">
              🗑️
            </div>
            <div className="flex-1">
              <h2 className="font-display text-xl font-bold text-brown mb-2">Account Deletion</h2>
              <p className="text-brown-light mb-4 leading-relaxed">
                You can delete your StockRacer account at any time. Once deleted, your account data — including
                your profile, league history, and draft history — will be permanently removed within 30 days.
              </p>
              <h3 className="font-semibold text-brown mb-2">To delete your account:</h3>
              <ol className="list-decimal pl-6 space-y-1.5 text-brown-light mb-4">
                <li>Open the StockRacer app</li>
                <li>Go to <strong>Settings</strong></li>
                <li>Tap <strong>Delete Account</strong></li>
                <li>Confirm the deletion</li>
              </ol>
              <p className="text-brown-light text-sm">
                Alternatively, email{' '}
                <a href="mailto:hello@stockracer.app" onClick={() => trackSupportEmailClick("deletion")} className="text-gold-dark font-medium hover:underline">
                  hello@stockracer.app
                </a>{' '}
                with the subject line "Account Deletion Request" and the email address associated with your account.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-brown/5">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center text-2xl flex-shrink-0">
              💬
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-brown mb-1">Frequently Asked Questions</h2>
              <p className="text-brown-muted text-sm">Quick answers to common questions.</p>
            </div>
          </div>
          <div className="space-y-5 text-brown-light divide-y divide-brown/5">
            <div className="pt-5 first:pt-0">
              <h3 className="font-semibold text-brown mb-1.5">Is StockRacer free?</h3>
              <p className="text-sm leading-relaxed">Yes, StockRacer is free to download and play.</p>
            </div>
            <div className="pt-5">
              <h3 className="font-semibold text-brown mb-1.5">Does StockRacer use real money?</h3>
              <p className="text-sm leading-relaxed">
                No. StockRacer is a fantasy game. You draft real stocks, but no real money is invested
                or at risk. It's purely for fun and competition.
              </p>
            </div>
            <div className="pt-5">
              <h3 className="font-semibold text-brown mb-1.5">Is StockRacer investment advice?</h3>
              <p className="text-sm leading-relaxed">
                No. StockRacer is a game for entertainment only. Nothing in the app constitutes financial
                or investment advice. Please consult a qualified professional for investment decisions.
              </p>
            </div>
            <div className="pt-5">
              <h3 className="font-semibold text-brown mb-1.5">How do I report a bug?</h3>
              <p className="text-sm leading-relaxed">
                Email us at{' '}
                <a href="mailto:hello@stockracer.app" onClick={() => trackSupportEmailClick("bug_report")} className="text-gold-dark font-medium hover:underline">
                  hello@stockracer.app
                </a>{' '}
                with a description of the issue and your device/OS version.
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
    </>
  );
}

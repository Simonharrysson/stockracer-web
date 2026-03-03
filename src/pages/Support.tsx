import { trackSupportEmailClick } from "../lib/analytics";

export default function Support() {
  return (
    <article className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">Support</h1>
      <p className="text-brown-muted mb-12">
        Need help with StockRacer? We're here for you.
      </p>

      <div className="space-y-8">
        {/* Contact */}
        <div className="bg-white rounded-[18px] p-8 shadow-md shadow-brown/5">
          <h2 className="text-xl font-bold mb-4">Contact Us</h2>
          <p className="text-brown-light mb-4">
            For questions, bug reports, or feedback, reach out by email and we'll get back to you as
            soon as possible.
          </p>
          <a
            href="mailto:simon.harrysson@gmail.com"
            onClick={() => trackSupportEmailClick("contact")}
            className="inline-block px-6 py-2.5 bg-gold hover:bg-gold-dark text-brown font-bold rounded-full transition-colors"
          >
            simon.harrysson@gmail.com
          </a>
        </div>

        {/* Account Deletion */}
        <div className="bg-white rounded-[18px] p-8 shadow-md shadow-brown/5">
          <h2 className="text-xl font-bold mb-4">Account Deletion</h2>
          <p className="text-brown-light mb-4">
            You can delete your StockRacer account at any time. Once deleted, your account data — including
            your profile, league history, and draft history — will be permanently removed within 30 days.
          </p>
          <h3 className="font-semibold text-brown mb-2">To delete your account:</h3>
          <ol className="list-decimal pl-6 space-y-2 text-brown-light mb-4">
            <li>Open the StockRacer app</li>
            <li>Go to <strong>Settings</strong></li>
            <li>Tap <strong>Delete Account</strong></li>
            <li>Confirm the deletion</li>
          </ol>
          <p className="text-brown-light">
            Alternatively, you can request account deletion by emailing{' '}
            <a href="mailto:simon.harrysson@gmail.com" onClick={() => trackSupportEmailClick("deletion")} className="text-gold-dark font-medium hover:underline">
              simon.harrysson@gmail.com
            </a>{' '}
            with the subject line "Account Deletion Request" and the email address associated with your account.
          </p>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-[18px] p-8 shadow-md shadow-brown/5">
          <h2 className="text-xl font-bold mb-4">Frequently Asked Questions</h2>
          <div className="space-y-6 text-brown-light">
            <div>
              <h3 className="font-semibold text-brown mb-1">Is StockRacer free?</h3>
              <p>Yes, StockRacer is free to download and play.</p>
            </div>
            <div>
              <h3 className="font-semibold text-brown mb-1">Does StockRacer use real money?</h3>
              <p>
                No. StockRacer is a fantasy game. You draft real stocks, but no real money is invested
                or at risk. It's purely for fun and competition.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-brown mb-1">Is StockRacer investment advice?</h3>
              <p>
                No. StockRacer is a game for entertainment only. Nothing in the app constitutes financial
                or investment advice. Please consult a qualified professional for investment decisions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-brown mb-1">How do I report a bug?</h3>
              <p>
                Email us at{' '}
                <a href="mailto:simon.harrysson@gmail.com" onClick={() => trackSupportEmailClick("bug_report")} className="text-gold-dark font-medium hover:underline">
                  simon.harrysson@gmail.com
                </a>{' '}
                with a description of the issue and your device/OS version.
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

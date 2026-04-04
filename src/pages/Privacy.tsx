import SEO from "../components/SEO";

export default function Privacy() {
  return (
    <>
      <SEO
        title="Privacy Policy | StockRacer"
        description="Read the StockRacer Privacy Policy. Learn how we collect, use, and protect your personal data in the fantasy stock market game."
        canonical="/privacy"
      />
      <article className="max-w-3xl mx-auto px-6 py-16">
      {/* Page header — matches Home style */}
      <div className="text-center mb-14">
        <span className="inline-block px-4 py-1.5 rounded-full border border-gold/40 bg-gold/10 text-xs font-bold text-brown-light mb-6 tracking-widest uppercase">
          Legal
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-brown mb-3">
          Privacy Policy
        </h1>
        <div className="w-10 h-px bg-gold mx-auto mb-4" />
        <p className="text-brown-muted text-sm">Effective date: February 8, 2026</p>
      </div>

      <div className="space-y-6 text-brown-light leading-relaxed">
        <section className="bg-white rounded-2xl p-8 shadow-sm border border-brown/5">
          <h2 className="font-display text-xl font-bold text-brown mb-3">1. Introduction</h2>
          <p>
            StockRacer ("we", "our", or "us") operates the StockRacer mobile application (the "App").
            This Privacy Policy explains how we collect, use, disclose, and safeguard your information
            when you use the App. By using StockRacer, you agree to the practices described in this policy.
          </p>
        </section>

        <section className="bg-white rounded-2xl p-8 shadow-sm border border-brown/5">
          <h2 className="font-display text-xl font-bold text-brown mb-3">2. Information We Collect</h2>
          <h3 className="font-semibold text-brown mt-4 mb-2">Account Information</h3>
          <p>
            When you create an account, we collect your display name, email address, and authentication
            credentials. If you sign in via a third-party provider (e.g., Apple Sign-In or Google), we
            receive the information you authorize that provider to share, typically your name and email.
          </p>
          <h3 className="font-semibold text-brown mt-4 mb-2">Usage Data</h3>
          <p>
            We automatically collect information about how you interact with the App, including leagues
            joined, drafts participated in, stocks selected, and general app usage patterns.
          </p>
          <h3 className="font-semibold text-brown mt-4 mb-2">Device Information</h3>
          <p>
            We may collect device type, operating system version, unique device identifiers, and crash
            data to improve app stability and performance.
          </p>
        </section>

        <section className="bg-white rounded-2xl p-8 shadow-sm border border-brown/5">
          <h2 className="font-display text-xl font-bold text-brown mb-3">3. How We Use Your Information</h2>
          <ul className="list-disc pl-6 space-y-2 mt-1">
            <li>To create and manage your account</li>
            <li>To facilitate leagues, drafts, and gameplay</li>
            <li>To display leaderboards and portfolio performance</li>
            <li>To send notifications related to your leagues and drafts</li>
            <li>To improve and optimize the App</li>
            <li>To respond to support requests</li>
            <li>To comply with legal obligations</li>
          </ul>
        </section>

        <section className="bg-white rounded-2xl p-8 shadow-sm border border-brown/5">
          <h2 className="font-display text-xl font-bold text-brown mb-3">4. Data Sharing</h2>
          <p>
            We do not sell your personal information. We may share your information in the following
            limited circumstances:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-3">
            <li><strong>With other players:</strong> Your display name, portfolio, and league activity are visible to other members of your leagues.</li>
            <li><strong>Service providers:</strong> We use third-party services for hosting, analytics, and push notifications that may process data on our behalf.</li>
            <li><strong>Legal requirements:</strong> We may disclose information if required by law or in response to valid legal process.</li>
          </ul>
        </section>

        <section className="bg-white rounded-2xl p-8 shadow-sm border border-brown/5">
          <h2 className="font-display text-xl font-bold text-brown mb-3">5. Data Retention</h2>
          <p>
            We retain your personal information for as long as your account is active or as needed to
            provide you with the App's services. If you request account deletion, we will delete your
            personal data within 30 days, except where we are required to retain it by law.
          </p>
        </section>

        <section className="bg-white rounded-2xl p-8 shadow-sm border border-brown/5">
          <h2 className="font-display text-xl font-bold text-brown mb-3">6. Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your information, including
            encryption in transit and at rest. However, no method of electronic transmission or storage
            is 100% secure, and we cannot guarantee absolute security.
          </p>
        </section>

        <section className="bg-white rounded-2xl p-8 shadow-sm border border-brown/5">
          <h2 className="font-display text-xl font-bold text-brown mb-3">7. Your Rights</h2>
          <p>Depending on your jurisdiction, you may have the right to:</p>
          <ul className="list-disc pl-6 space-y-2 mt-3">
            <li>Access the personal data we hold about you</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Object to or restrict certain processing</li>
            <li>Data portability</li>
          </ul>
          <p className="mt-3">
            To exercise any of these rights, please contact us via the{' '}
            <a href="/support" className="text-gold-dark font-medium hover:underline">Support page</a>.
          </p>
        </section>

        <section className="bg-white rounded-2xl p-8 shadow-sm border border-brown/5">
          <h2 className="font-display text-xl font-bold text-brown mb-3">8. Children's Privacy</h2>
          <p>
            StockRacer is not intended for children under the age of 13. We do not knowingly collect
            personal information from children under 13. If we discover that we have collected information
            from a child under 13, we will delete that information promptly.
          </p>
        </section>

        <section className="bg-white rounded-2xl p-8 shadow-sm border border-brown/5">
          <h2 className="font-display text-xl font-bold text-brown mb-3">9. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of any material
            changes by posting the new policy within the App and updating the effective date above.
          </p>
        </section>

        <section className="bg-white rounded-2xl p-8 shadow-sm border border-brown/5">
          <h2 className="font-display text-xl font-bold text-brown mb-3">10. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at{' '}
            <a href="mailto:hello@stockracer.app" className="text-gold-dark font-medium hover:underline">
              hello@stockracer.app
            </a>.
          </p>
        </section>
      </div>
    </article>
    </>
  );
}

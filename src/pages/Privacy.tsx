import { Link } from "react-router-dom";

export default function Privacy() {
  return (
    <main className="legal">
      <Link to="/" className="back">← Back to home</Link>
      <h1>Privacy Policy</h1>
      <p><strong>Last updated:</strong> April 14, 2026</p>
      <p>
        This Privacy Policy explains how Lucas Nicoloso IT ("we", "us", or "our")
        collects, uses, and protects your information when you use the MediT mobile
        application.
      </p>

      <h2>1. Information We Collect</h2>
      <p>
        <strong>1.1 Authentication Data (Optional):</strong> To personalize and sync
        your experience, we offer login via Firebase Anonymous Auth, Email/Password,
        and Google OAuth. If you create an account, we store your email and display
        name in Google Firestore. If you remain anonymous, no personally identifiable
        information is collected.
      </p>
      <p>
        <strong>1.2 Usage Data &amp; Preferences:</strong> We store data locally on
        your device (via AsyncStorage) and optionally in the cloud (Google Firestore)
        regarding your usage: saved mixes, listening statistics, completed breathing
        sessions, favorites, and UI settings (dark/light theme and language).
      </p>
      <p>
        <strong>1.3 Payment Data:</strong> Premium subscription processing is handled
        by our partner, RevenueCat, in compliance with the Google Play Store. We do
        not store credit card details. RevenueCat may collect transaction data
        necessary for processing payments as per their own privacy policy.
      </p>
      <p>
        <strong>1.4 Technical Network Data:</strong> When you download audio via our
        CDN (Cloudflare R2), Cloudflare may automatically log standard access data
        (like IP addresses and user-agents) for security and abuse mitigation. We do
        not use this data to track you.
      </p>

      <h2>2. How We Use Your Information</h2>
      <ul>
        <li>To provide, maintain, and improve the app (audio mixer, guided breathing, statistics).</li>
        <li>To sync your settings and saved mixes across devices (if logged in).</li>
        <li>To process Premium subscriptions.</li>
        <li>To respond to user support requests.</li>
      </ul>

      <h2>3. Data Sharing</h2>
      <p>
        We do not sell, rent, or share your personal information with third parties
        for marketing purposes.
      </p>
      <p>
        <strong>Service Providers:</strong> We use Google Firebase (Storage/Auth),
        RevenueCat (Payments), and Cloudflare (Audio CDN). These providers process
        your data strictly according to their own security infrastructures and
        privacy policies.
      </p>

      <h2>4. Data Security</h2>
      <p>
        We implement strict security rules in Google Firestore ensuring only your
        authenticated user can access your data. All network communications use
        HTTPS.
      </p>

      <h2>5. Data Retention</h2>
      <p>
        If you delete your account, we will permanently delete your personal and
        statistical data from our servers within 30 days. Data stored locally on
        your device is destroyed if you uninstall the app.
      </p>

      <h2>6. Your Rights</h2>
      <p>
        You have the right to access, correct, export, or request deletion of your
        data at any time by contacting us.
      </p>

      <h2>7. Contact</h2>
      <p>
        For privacy inquiries, contact us at:{" "}
        <a href="mailto:support@lucasnicoloso.com">support@lucasnicoloso.com</a>
      </p>
    </main>
  );
}

import { Link } from "react-router-dom";

export default function Terms() {
  return (
    <main className="legal">
      <Link to="/" className="back">← Back to home</Link>
      <h1>Terms of Use</h1>
      <p>
        By using the MediT app, you agree to these terms. If you do not agree,
        please do not use the app.
      </p>

      <h2>1. Premium Subscription</h2>
      <p>
        MediT offers a paid subscription via the Google Play Store. By subscribing,
        you will be billed recurrently according to your chosen cycle (monthly,
        quarterly, annual) at the displayed price. The subscription renews
        automatically unless cancelled at least 24 hours before the current cycle
        ends via your Google Play settings.
      </p>
      <p>
        <strong>Free Trial:</strong> If offered, a free trial is available. If not
        cancelled before the end of the trial period, you will be charged the full
        subscription amount.
      </p>

      <h2>2. App Content</h2>
      <p>
        The audio and visual content provided is intended exclusively for
        relaxation, focus, and well-being. We do not guarantee that the app will
        replace professional medical, psychological, or psychiatric treatment.
      </p>

      <h2>3. Acceptable Use</h2>
      <p>
        You agree not to: (a) Copy, modify, or distribute app audio files, code, or
        assets; (b) Use the app for illegal purposes; (c) Attempt to reverse
        engineer, decompile, or extract our source code.
      </p>

      <h2>4. Limitation of Liability</h2>
      <p>
        The app is provided "as is". Lucas Nicoloso IT does not guarantee
        uninterrupted or error-free operation. In no event shall we be liable for
        any indirect, incidental, or consequential damages arising from the use of
        the application.
      </p>

      <h2>5. Termination</h2>
      <p>
        We may suspend or terminate your access immediately, without prior notice,
        for violation of these Terms or for operational reasons.
      </p>

      <h2>6. Governing Law</h2>
      <p>
        These terms are governed by the laws of the Federative Republic of Brazil.
      </p>

      <h2>7. Contact</h2>
      <p>
        Email:{" "}
        <a href="mailto:support@lucasnicoloso.com">support@lucasnicoloso.com</a>
      </p>
    </main>
  );
}

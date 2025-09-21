import "../../../styles/PrivacyPolicy.css"

export default function PrivacyPolicy() {
  return (
    <div className="privacy-container">
      <h1 className="privacy-title">Privacy Policy</h1>
      <p className="privacy-intro">
        Your privacy is important to us. This Privacy Policy explains how we
        collect, use, and protect your personal information when you use our
        services.
      </p>

      <div className="privacy-section">
        <h2 className="privacy-heading">1. Information We Collect</h2>
        <p>
          We may collect personal details such as your name, email address,
          phone number, payment information, and booking history when you use
          our platform. We also collect non-personal information like browser
          type, device data, and IP addresses for analytics purposes.
        </p>
      </div>

      <div className="privacy-section">
        <h2 className="privacy-heading">2. How We Use Your Information</h2>
        <p>
          Your information is used to process bookings, improve our services,
          provide customer support, send important updates, and ensure secure
          transactions. We do not sell or rent your personal data to third
          parties.
        </p>
      </div>

      <div className="privacy-section">
        <h2 className="privacy-heading">3. Sharing of Information</h2>
        <p>
          We may share your information with hotels, service providers, or
          payment processors as required to complete your bookings. We also
          comply with legal obligations where disclosure is necessary.
        </p>
      </div>

      <div className="privacy-section">
        <h2 className="privacy-heading">4. Data Security</h2>
        <p>
          We use industry-standard encryption and secure systems to protect your
          personal information. However, no method of data transmission over the
          internet is 100% secure.
        </p>
      </div>

      <div className="privacy-section">
        <h2 className="privacy-heading">5. Cookies & Tracking</h2>
        <p>
          Our website uses cookies to enhance user experience, analyze site
          traffic, and provide personalized offers. You can manage or disable
          cookies through your browser settings.
        </p>
      </div>

      <div className="privacy-section">
        <h2 className="privacy-heading">6. Your Rights</h2>
        <p>
          You have the right to access, update, or request deletion of your
          personal data. Please contact us if you wish to exercise these rights.
        </p>
      </div>

      <div className="privacy-section">
        <h2 className="privacy-heading">7. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Any significant
          changes will be communicated on our website. Continued use of our
          services constitutes acceptance of the updated policy.
        </p>
      </div>

      <p className="privacy-footer">
        If you have any questions about this Privacy Policy, please contact our
        support team.
      </p>
    </div>
  );
}
import "../../../styles/terms.css"

export default function Terms() {
  return (
    <div className="terms-container">
      <h1 className="terms-title">Terms & Conditions</h1>
      <p className="terms-intro">
        Please read these terms and conditions carefully before using our
        services. By accessing or booking through our platform, you agree to
        comply with the following terms.
      </p>

      <div className="terms-section">
        <h2 className="terms-heading">1. Booking & Reservations</h2>
        <p>
          All reservations made through our website are subject to availability.
          You are responsible for providing accurate information during the
          booking process. Confirmation will be sent via email once the booking
          is completed.
        </p>
      </div>

      <div className="terms-section">
        <h2 className="terms-heading">2. Payments</h2>
        <p>
          Payment terms vary depending on the hotel, package, or service
          selected. Some properties may require full payment in advance, while
          others may allow payment upon arrival. All transactions are secured
          using industry-standard encryption.
        </p>
      </div>

      <div className="terms-section">
        <h2 className="terms-heading">3. Cancellations & Refunds</h2>
        <p>
          Cancellation and refund policies depend on the service provider.
          Please review the cancellation policy of your booking before
          confirming. Refunds, if applicable, will be processed within 7–14
          business days.
        </p>
      </div>

      <div className="terms-section">
        <h2 className="terms-heading">4. User Responsibilities</h2>
        <p>
          Users must ensure that all information provided is accurate. Any misuse
          of the platform or fraudulent activity may result in suspension or
          termination of services.
        </p>
      </div>

      <div className="terms-section">
        <h2 className="terms-heading">5. Liability</h2>
        <p>
          We act as an intermediary between customers and service providers.
          Therefore, we are not liable for issues related to accommodations,
          transportation, or services provided by third parties.
        </p>
      </div>

      <div className="terms-section">
        <h2 className="terms-heading">6. Changes to Terms</h2>
        <p>
          We reserve the right to update these terms at any time. Continued use
          of our services implies acceptance of the updated terms.
        </p>
      </div>

      <p className="terms-footer">
        If you have any questions about these Terms & Conditions, please contact
        our support team.
      </p>
    </div>
  );
}

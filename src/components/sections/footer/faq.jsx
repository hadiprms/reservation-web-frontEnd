import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import "../../../styles/faq.css"

const faqs = [
  {
    question: "How do I make a hotel reservation?",
    answer:
      "Simply search for your destination and dates, choose your preferred hotel, and complete the booking process online.",
  },
  {
    question: "Can I cancel or modify my booking?",
    answer:
      "Yes, most bookings can be modified or canceled before the check-in date. Please check the cancellation policy of your selected hotel or tour.",
  },
  {
    question: "Do I need to pay in advance?",
    answer:
      "Payment policies vary by property. Some require advance payment, while others allow you to pay at the hotel.",
  },
  {
    question: "Are airport transfers included?",
    answer:
      "Airport transfers are not automatically included. Some hotels and tours may offer this as an extra service.",
  },
  {
    question: "Is my payment secure?",
    answer:
      "Yes, we use industry-standard encryption to ensure your payment and personal details are safe.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-container">
      <h1 className="faq-title">Frequently Asked Questions</h1>
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div key={index} className="faq-item">
            <button
              onClick={() => toggleFAQ(index)}
              className="faq-question"
            >
              <span>{faq.question}</span>
              {openIndex === index ? (
                <ChevronUp className="faq-icon" />
              ) : (
                <ChevronDown className="faq-icon" />
              )}
            </button>
            {openIndex === index && (
              <div className="faq-answer">{faq.answer}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
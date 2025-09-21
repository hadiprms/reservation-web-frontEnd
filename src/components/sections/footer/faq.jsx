import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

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
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-center mb-8 text-[#177fa4]">
        Frequently Asked Questions
      </h1>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-2xl shadow-sm overflow-hidden"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center px-6 py-4 text-left text-lg font-medium text-gray-800 hover:bg-gray-50"
            >
              {faq.question}
              {openIndex === index ? (
                <ChevronUp className="w-5 h-5 text-[#177fa4]" />
              ) : (
                <ChevronDown className="w-5 h-5 text-[#177fa4]" />
              )}
            </button>
            {openIndex === index && (
              <div className="px-6 pb-4 text-gray-600 bg-gray-50">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
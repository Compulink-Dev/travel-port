'use client'

import React, { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import Link from 'next/link'

const faqs = [
  {
    question: 'How do I book a flight on Travel Port?',
    answer:
      'Simply enter your departure and destination cities, select your travel dates, choose the number of passengers, and click "Search Flights". You can then compare prices from different airlines and select your preferred option.',
  },
  {
    question: 'Can I book one-way and return flights?',
    answer:
      'Yes, you can book both one-way and return flights. Use the toggle buttons at the top of the search form to select your preferred trip type.',
  },
  {
    question: 'How can I get the best flight deals?',
    answer:
      'Book in advance, be flexible with your travel dates, sign up for our newsletter to receive exclusive deals, and check our "Today\'s Best Flight Deals" section for limited-time offers.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept Visa, MasterCard, bank transfers, and mobile money payments. All transactions are secure and encrypted.',
  },
  {
    question: 'Can I cancel or change my flight booking?',
    answer:
      'Cancellation and change policies vary by airline. You can view the specific terms during the booking process. We recommend purchasing flexible tickets if you think your plans might change.',
  },
  {
    question: 'How do I check my flight status?',
    answer:
      "Once you've booked, you'll receive a confirmation email with your booking reference. You can use this to check your flight status on the airline's website or through our booking management portal.",
  },
]

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Get answers to common questions about flight booking
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="text-gray-500" size={20} />
                ) : (
                  <ChevronDown className="text-gray-500" size={20} />
                )}
              </button>

              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Help */}
        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-gray-50 to-white rounded-2xl p-8 border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Still have questions?</h3>
            <p className="text-gray-600 mb-6">
              Our customer support team is available 24/7 to help you with your flight booking
              needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="tel:+263777223158"
                className=" text-white px-6 py-3 rounded-lg font-semibold hover:bg-[var(--primary)]/90 transition-colors"
              >
                Call Support
              </Link>
              <Link
                href="mailto:flights@Travel Port.com"
                className="bg-white text-[var(--primary)] border-2 border-[var(--primary)] px-4 py-2 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              >
                Email Us
              </Link>
              <Link
                href="/support"
                className=" text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
              >
                Visit Help Center
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQSection

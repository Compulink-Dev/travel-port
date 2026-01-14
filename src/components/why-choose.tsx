import React from 'react'
import { Shield, Award, Headphones, Globe, Clock, DollarSign } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Secure Booking',
    description: 'Your transactions are protected with bank-level security',
  },
  {
    icon: Award,
    title: 'Best Price Guarantee',
    description: "Found a better price? We'll match it or refund the difference",
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Our travel experts are available round the clock to assist you',
  },
  {
    icon: Globe,
    title: 'Global Network',
    description: 'Access to 500+ airlines and 1M+ properties worldwide',
  },
  {
    icon: Clock,
    title: 'Instant Confirmation',
    description: 'Get your bookings confirmed immediately after payment',
  },
  {
    icon: DollarSign,
    title: 'Multi-Currency',
    description: 'Pay in USD, ZAR, or other major currencies with no hidden fees',
  },
]

const WhyChooseUs = () => {
  return (
    <section className="section-padding py-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Travel Port?
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We make travel planning simple, secure, and affordable
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group bg-white p-6 rounded-2xl shadow-lg card-hover"
            >
              <div className="flex items-start gap-4">
                <div className="bg-[var(--primary)]/10 p-3 rounded-lg group-hover:bg-[var(--primary)] transition-colors">
                  <feature.icon
                    className="text-[var(--primary)] group-hover:text-white"
                    size={24}
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-[var(--primary)] mb-2">500+</div>
            <div className="text-gray-600">Airlines Partnered</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-[var(--primary)] mb-2">1M+</div>
            <div className="text-gray-600">Properties Worldwide</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-[var(--primary)] mb-2">150+</div>
            <div className="text-gray-600">Countries Covered</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-[var(--primary)] mb-2">24/7</div>
            <div className="text-gray-600">Customer Support</div>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-16 bg-white rounded-2xl shadow-xl p-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/3">
              <div className="text-6xl text-gray-200 mb-4"></div>
              <p className="text-2xl font-semibold text-gray-900">
                {` The easiest travel booking experience I've ever had!`}
              </p>
            </div>
            <div className="md:w-2/3">
              <p className="text-gray-600 mb-6">
                {`  "Travel Port made planning our family vacation to Mauritius effortless. From flights
                to accommodation and even car rental, everything was seamlessly organized. Their
                24/7 support was incredibly helpful when we had questions about our itinerary."`}
              </p>
              <div>
                <div className="font-semibold text-gray-900">Sarah M.</div>
                <div className="text-gray-500">Family Vacation, December 2024</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs

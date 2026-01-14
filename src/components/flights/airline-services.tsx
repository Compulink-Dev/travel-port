import React from 'react'
import Image from 'next/image'
import { Check } from 'lucide-react'

const airlines = [
  { name: 'Emirates', logo: '/airlines/emirates.png', rating: 4.8 },
  { name: 'British Airways', logo: '/airlines/british-airways.png', rating: 4.6 },
  { name: 'South African Airways', logo: '/airlines/saa.png', rating: 4.5 },
  { name: 'Ethiopian Airlines', logo: '/airlines/ethiopian.png', rating: 4.7 },
  { name: 'Kenya Airways', logo: '/airlines/kenya-airways.png', rating: 4.4 },
  { name: 'RwandAir', logo: '/airlines/rwandair.png', rating: 4.3 },
  { name: 'Fastjet', logo: '/airlines/fastjet.png', rating: 4.2 },
  { name: 'Air Mauritius', logo: '/airlines/air-mauritius.png', rating: 4.5 },
  { name: 'Qatar Airways', logo: '/airlines/qatar.png', rating: 4.9 },
  { name: 'Turkish Airlines', logo: '/airlines/turkish.png', rating: 4.7 },
]

const benefits = [
  'Best Price Guarantee',
  'Instant Confirmation',
  '24/7 Customer Support',
  'Flexible Booking Options',
  'Secure Payment Processing',
  '500+ Airlines Worldwide',
]

const AirlinesSection = () => {
  return (
    <section className="py-12 bg-gradient-to-br from-gray-50 to-white rounded-2xl">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Partner Airlines</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {`We partner with the world's leading airlines to bring you the best flight options`}
          </p>
        </div>

        {/* Airlines Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {airlines.map((airline, index) => (
            <div
              key={airline.name}
              className="flex flex-col items-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                {/* Placeholder for airline logo */}
                <div className="text-gray-400 text-lg font-bold">{airline.name.charAt(0)}</div>
              </div>
              <div className="text-center">
                <div className="font-medium text-gray-900">{airline.name}</div>
                <div className="flex items-center justify-center gap-1 mt-1">
                  <div className="text-yellow-500">★</div>
                  <span className="text-sm text-gray-600">{airline.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Book Flights With Us?</h3>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <Check className="text-green-600" size={16} />
                    </div>
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] rounded-xl p-6 text-white">
              <h3 className="text-2xl font-bold mb-4">Need Help?</h3>
              <p className="mb-6">
                Our travel experts are available 24/7 to help you find the perfect flight and answer
                any questions.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <span>📞</span>
                  </div>
                  <div>
                    <div className="font-semibold">Call Us</div>
                    <div>+263 777 223 158</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <span>💬</span>
                  </div>
                  <div>
                    <div className="font-semibold">WhatsApp</div>
                    <div>+27 65 532 6408</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <span>✉️</span>
                  </div>
                  <div>
                    <div className="font-semibold">Email</div>
                    <div>flights@travelport.com</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AirlinesSection

import React from 'react'
import Link from 'next/link'
import { Plane, Clock, Tag, ArrowRight } from 'lucide-react'
import { Button } from '../ui/button'

const flightDeals = [
  {
    id: 1,
    from: 'JNB',
    to: 'CPT',
    description: 'Johannesburg to Cape Town',
    price: '$89',
    originalPrice: '$120',
    discount: '26% off',
    duration: '2h 15m',
    airline: 'Fastjet',
    expires: '3 days left',
  },
  {
    id: 2,
    from: 'HRE',
    to: 'VFA',
    description: 'Harare to Victoria Falls',
    price: '$150',
    originalPrice: '$200',
    discount: '25% off',
    duration: '1h 30m',
    airline: 'Air Zimbabwe',
    expires: '5 days left',
  },
  {
    id: 3,
    from: 'JNB',
    to: 'DXB',
    description: 'Johannesburg to Dubai',
    price: '$450',
    originalPrice: '$600',
    discount: '25% off',
    duration: '8h',
    airline: 'Emirates',
    expires: '2 days left',
  },
  {
    id: 4,
    from: 'CPT',
    to: 'LHR',
    description: 'Cape Town to London',
    price: '$780',
    originalPrice: '$950',
    discount: '18% off',
    duration: '11h 30m',
    airline: 'British Airways',
    expires: '7 days left',
  },
  {
    id: 5,
    from: 'HRE',
    to: 'JNB',
    description: 'Harare to Johannesburg',
    price: '$120',
    originalPrice: '$150',
    discount: '20% off',
    duration: '1h 45m',
    airline: 'South African Airways',
    expires: '1 day left',
  },
  {
    id: 6,
    from: 'JNB',
    to: 'NBO',
    description: 'Johannesburg to Nairobi',
    price: '$220',
    originalPrice: '$280',
    discount: '21% off',
    duration: '4h',
    airline: 'Kenya Airways',
    expires: '4 days left',
  },
]

const FlightDeals = () => {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {`Today's Best Flight Deals`}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Limited time offers on popular routes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {flightDeals.map((deal) => (
            <div
              key={deal.id}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border border-gray-100"
            >
              {/* Route */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{deal.from}</div>
                    <div className="text-xs text-gray-500">Depart</div>
                  </div>
                  <div className="flex flex-col items-center">
                    <Plane className="text-[var(--primary)]" size={20} />
                    <div className="text-xs text-gray-500 mt-1">{deal.duration}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{deal.to}</div>
                    <div className="text-xs text-gray-500">Arrive</div>
                  </div>
                </div>
                <div className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
                  {deal.discount}
                </div>
              </div>

              {/* Description */}
              <div className="mb-4">
                <div className="text-gray-900 font-medium">{deal.description}</div>
                <div className="text-gray-500 text-sm mt-1">{deal.airline}</div>
              </div>

              {/* Price & Details */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-gray-900">{deal.price}</span>
                    <span className="text-gray-500 line-through">{deal.originalPrice}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                    <Clock size={14} />
                    <span>{deal.expires}</span>
                  </div>
                </div>

                <Button className="bg-[var(--primary)] text-white hover:bg-[var(--primary)]/90 transition-colors">
                  <Link href={`/flights/book?deal=${deal.id}`}>Book Now</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/deals/flights"
            className="inline-flex items-center gap-2  text-white px-6 py-3 rounded-lg font-semibold hover:bg-[var(--primary)]/90 transition-colors"
          >
            <Tag size={20} />
            View All Flight Deals
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default FlightDeals

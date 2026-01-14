import React from 'react'
import FlightResults from '@/components/flights/flight-results'
import SearchFilters from '@/components/flights/search-filters'

export const metadata = {
  title: 'Flight Search Results | Find & Compare Flight Prices - Travel Port',
  description:
    'Compare flight prices from multiple airlines. Filter by price, airline, departure time, and more to find your perfect flight.',
}

export default function FlightSearchPage() {
  // Mock flight data - in real app, this would come from API
  const flights = [
    {
      id: '1',
      airline: 'Fastjet',
      airlineLogo: '/airlines/fastjet.png',
      flightNumber: 'FN101',
      departure: { time: '08:00', code: 'JNB', name: 'Johannesburg' },
      arrival: { time: '10:15', code: 'CPT', name: 'Cape Town' },
      duration: '2h 15m',
      stops: 'Non-stop',
      price: 89,
      currency: 'USD',
      cabinClass: 'Economy',
      amenities: ['Meal', 'Entertainment', 'WiFi'],
    },
    {
      id: '2',
      airline: 'South African Airways',
      airlineLogo: '/airlines/saa.png',
      flightNumber: 'SA123',
      departure: { time: '14:30', code: 'JNB', name: 'Johannesburg' },
      arrival: { time: '16:45', code: 'CPT', name: 'Cape Town' },
      duration: '2h 15m',
      stops: 'Non-stop',
      price: 110,
      currency: 'USD',
      cabinClass: 'Economy',
      amenities: ['Meal', 'Entertainment', 'WiFi', 'Extra Legroom'],
    },
    {
      id: '3',
      airline: 'British Airways',
      airlineLogo: '/airlines/british-airways.png',
      flightNumber: 'BA456',
      departure: { time: '11:00', code: 'JNB', name: 'Johannesburg' },
      arrival: { time: '22:00', code: 'LHR', name: 'London' },
      duration: '11h 00m',
      stops: '1 stop (FRA)',
      price: 780,
      currency: 'USD',
      cabinClass: 'Economy',
      amenities: ['Meal', 'Entertainment', 'WiFi', 'USB Port'],
    },
    {
      id: '4',
      airline: 'Emirates',
      airlineLogo: '/airlines/emirates.png',
      flightNumber: 'EK789',
      departure: { time: '09:30', code: 'JNB', name: 'Johannesburg' },
      arrival: { time: '20:30', code: 'DXB', name: 'Dubai' },
      duration: '8h 00m',
      stops: 'Direct',
      price: 650,
      currency: 'USD',
      cabinClass: 'Economy',
      amenities: ['Meal', 'Entertainment', 'WiFi', 'Lounge Access'],
    },
    {
      id: '5',
      airline: 'Ethiopian Airlines',
      airlineLogo: '/airlines/ethiopian.png',
      flightNumber: 'ET321',
      departure: { time: '13:45', code: 'JNB', name: 'Johannesburg' },
      arrival: { time: '19:30', code: 'ADD', name: 'Addis Ababa' },
      duration: '4h 45m',
      stops: 'Non-stop',
      price: 420,
      currency: 'USD',
      cabinClass: 'Economy',
      amenities: ['Meal', 'Entertainment'],
    },
    {
      id: '6',
      airline: 'Kenya Airways',
      airlineLogo: '/airlines/kenya-airways.png',
      flightNumber: 'KQ654',
      departure: { time: '10:15', code: 'JNB', name: 'Johannesburg' },
      arrival: { time: '14:15', code: 'NBO', name: 'Nairobi' },
      duration: '4h 00m',
      stops: 'Non-stop',
      price: 350,
      currency: 'USD',
      cabinClass: 'Economy',
      amenities: ['Meal', 'Entertainment', 'WiFi'],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Header */}
      <div className="bg-white shadow-sm">
        <div className="section-padding py-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Johannesburg (JNB) → Cape Town (CPT)
            </h1>
            <div className="flex flex-wrap gap-4 text-gray-600">
              <span>Wed, 15 Jan • 1 Adult • Economy</span>
              <span className="text-[var(--primary)] font-medium">Modify Search</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="section-padding py-8">
        <div className="max-w-7xl mx-auto">
          <div className="lg:grid lg:grid-cols-4 lg:gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1 mb-8 lg:mb-0">
              <SearchFilters />
            </div>

            {/* Results */}
            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {flights.length} flights found
                  </h2>
                  <p className="text-gray-600">Sorted by: Best Value</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                    Sort by Price
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                    Sort by Duration
                  </button>
                </div>
              </div>

              <FlightResults flights={flights} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

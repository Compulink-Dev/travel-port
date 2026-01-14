'use client'

import React, { useState } from 'react'
import { Clock, MapPin, ChevronDown, ChevronUp, Check, Wifi, Coffee, Tv } from 'lucide-react'
import Link from 'next/link'

interface Flight {
  id: string
  airline: string
  airlineLogo: string
  flightNumber: string
  departure: { time: string; code: string; name: string }
  arrival: { time: string; code: string; name: string }
  duration: string
  stops: string
  price: number
  currency: string
  cabinClass: string
  amenities: string[]
}

interface FlightResultsProps {
  flights: Flight[]
}

const FlightResults: React.FC<FlightResultsProps> = ({ flights }) => {
  const [expandedFlight, setExpandedFlight] = useState<string | null>(null)

  const toggleFlightDetails = (flightId: string) => {
    setExpandedFlight(expandedFlight === flightId ? null : flightId)
  }

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'wifi':
        return <Wifi size={16} />
      case 'meal':
        return <Coffee size={16} />
      case 'entertainment':
        return <Tv size={16} />
      default:
        return <Check size={16} />
    }
  }

  return (
    <div className="space-y-4">
      {flights.map((flight) => (
        <div
          key={flight.id}
          className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
        >
          {/* Flight Summary */}
          <div className="p-6">
            <div className="flex items-start justify-between">
              {/* Airline Info */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="font-bold text-gray-700">{flight.airline.charAt(0)}</div>
                </div>
                <div>
                  <div className="font-bold text-gray-900">{flight.airline}</div>
                  <div className="text-sm text-gray-500">
                    {flight.flightNumber} • {flight.cabinClass}
                  </div>
                </div>
              </div>

              {/* Price */}
              <div className="text-right">
                <div className="text-3xl font-bold text-gray-900">
                  {flight.currency} {flight.price}
                </div>
                <div className="text-sm text-gray-500">per person</div>
              </div>
            </div>

            {/* Flight Details */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              {/* Departure */}
              <div>
                <div className="text-2xl font-bold text-gray-900">{flight.departure.time}</div>
                <div className="text-sm text-gray-600">{flight.departure.code}</div>
                <div className="text-sm text-gray-500">{flight.departure.name}</div>
              </div>

              {/* Duration & Stops */}
              <div className="text-center">
                <div className="text-gray-600">{flight.duration}</div>
                <div className="relative mt-2">
                  <div className="h-px bg-gray-300"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-2">
                    <div className="text-xs text-gray-500 bg-white px-2">{flight.stops}</div>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-center gap-1 text-sm text-gray-500">
                  <Clock size={14} />
                  <span>Duration</span>
                </div>
              </div>

              {/* Arrival */}
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-900">{flight.arrival.time}</div>
                <div className="text-sm text-gray-600">{flight.arrival.code}</div>
                <div className="text-sm text-gray-500">{flight.arrival.name}</div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex items-center justify-between">
              <button
                onClick={() => toggleFlightDetails(flight.id)}
                className="text-[var(--primary)] hover:text-[var(--primary)]/80 font-medium flex items-center gap-2"
              >
                {expandedFlight === flight.id ? (
                  <>
                    <ChevronUp size={16} />
                    Hide Details
                  </>
                ) : (
                  <>
                    <ChevronDown size={16} />
                    Show Details
                  </>
                )}
              </button>

              <div className="flex gap-3">
                <button className="px-4 py-2 border border-[var(--primary)] text-[var(--primary)] rounded-lg font-medium hover:bg-[var(--primary)]/5">
                  Save for Later
                </button>
                <Link
                  href={`/flights/book/${flight.id}`}
                  className="px-6 py-2 bg-[var(--primary)] text-white rounded-lg font-medium hover:bg-[var(--primary)]/90"
                >
                  Select Flight
                </Link>
              </div>
            </div>
          </div>

          {/* Expanded Details */}
          {expandedFlight === flight.id && (
            <div className="border-t border-gray-200 p-6 bg-gray-50">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Flight Details */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Flight Details</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Flight Number:</span>
                      <span className="font-medium">{flight.flightNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Aircraft:</span>
                      <span className="font-medium">Airbus A320</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Travel Class:</span>
                      <span className="font-medium">{flight.cabinClass}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Baggage:</span>
                      <span className="font-medium">20kg checked + 7kg cabin</span>
                    </div>
                  </div>
                </div>

                {/* Amenities */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Amenities</h4>
                  <div className="flex flex-wrap gap-2">
                    {flight.amenities.map((amenity, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-gray-200"
                      >
                        {getAmenityIcon(amenity)}
                        <span className="text-sm">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Additional Info */}
                <div className="md:col-span-2">
                  <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <div className="text-blue-600 mt-1">💡</div>
                      <div>
                        <div className="font-medium text-blue-900 mb-1">Important Information</div>
                        <div className="text-sm text-blue-800">
                          Check-in opens 2 hours before departure and closes 45 minutes before
                          departure. Please have your travel documents ready at the airport.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}

      {/* Pagination */}
      <div className="mt-8 flex items-center justify-center">
        <nav className="flex items-center gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            Previous
          </button>
          <button className="px-4 py-2 bg-[var(--primary)] text-white rounded-lg">1</button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            2
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            3
          </button>
          <span className="px-2">...</span>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            10
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            Next
          </button>
        </nav>
      </div>
    </div>
  )
}

export default FlightResults

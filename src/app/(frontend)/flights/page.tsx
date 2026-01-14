import React from 'react'
import FlightSearchWidget from '@/components/flights/flight-search'
import PopularDestinations from '@/components/flights/popular-destinations'
import FlightDeals from '@/components/flights/flight-deals'
import AirlinesSection from '@/components/flights/airline-services'
import FAQSection from '@/components/flights/faq-section'

export const metadata = {
  title: 'Flights | Search & Book Cheap Flights Worldwide - Travel Port',
  description:
    'Book cheap flights worldwide with Travel Port. Search and compare prices across 500+ airlines. Best price guarantee on domestic & international flights.',
  keywords:
    'cheap flights, flight booking, airline tickets, international flights, domestic flights, flight deals',
}

export default function FlightsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Search */}
      <div className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]">
        <div className="section-padding py-12">
          <div className="max-w-7xl mx-auto">
            <div className="text-center text-white mb-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Find & Book Your Perfect Flight
              </h1>
              <p className="text-xl opacity-90">
                Search and compare prices across 500+ airlines worldwide
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-2xl p-6">
              <FlightSearchWidget />
            </div>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="section-padding py-12">
        <PopularDestinations />
        <FlightDeals />
        <AirlinesSection />
        <FAQSection />
      </div>
    </div>
  )
}

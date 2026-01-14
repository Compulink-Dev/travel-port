// /app/(frontend)/accommodation/page.tsx
import React from 'react'
import AccommodationSearch from '@/components/accommodation/accomodation-search'
import PropertyListings from '@/components/accommodation/property-listing'
import FilterSidebar from '@/components/accommodation/filter-sidebar'
import FeaturedProperties from '@/components/accommodation/featured-properties'
import PropertyTypes from '@/components/accommodation/property-types'

export const metadata = {
  title: 'Accommodation | Book Hotels, Apartments & Vacation Rentals - Travel Port',
  description:
    'Find and book the perfect accommodation worldwide. Hotels, apartments, guest houses, and vacation rentals at the best prices. Best price guarantee.',
  keywords: 'hotels, apartments, accommodation, vacation rentals, guest houses, hotels booking',
}

export default function ApartmentsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Search */}
      <div className="bg-gradient-to-r from-primary to-accent">
        <div className="section-padding py-12">
          <div className="max-w-7xl mx-auto">
            <div className="text-center text-white mb-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your Perfect Stay</h1>
              <p className="text-xl opacity-90">
                Discover amazing hotels, apartments, and vacation rentals worldwide
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-2xl p-6">
              <AccommodationSearch />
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
              <FilterSidebar />
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Properties in Zimbabwe</h2>
                <p className="text-gray-600">45 properties found • Sorted by: Best Match</p>
              </div>

              <PropertyListings />
            </div>
          </div>
        </div>
      </div>

      {/* Featured Properties */}
      <div className="section-padding py-12 bg-white">
        <FeaturedProperties />
      </div>

      {/* Property Types */}
      <div className="section-padding py-12 bg-gray-50">
        <PropertyTypes />
      </div>
    </div>
  )
}

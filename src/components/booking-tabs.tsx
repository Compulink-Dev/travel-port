'use client'

import React, { useState } from 'react'
import { Calendar, Users, Search, MapPin } from 'lucide-react'
import { Button } from './ui/button'
import { Label } from './ui/label'
import { Input } from './ui/input'

const BookingTabs = () => {
  const [activeTab, setActiveTab] = useState('flights')
  const [tripType, setTripType] = useState('one-way')

  const tabs = [
    { id: 'flights', Label: 'Flights', icon: '✈️' },
    { id: 'apartments', Label: 'Apartments', icon: '🏨' },
    // { id: 'vehicles', Label: 'Vehicle Hire', icon: '🚗' },
    // { id: 'bus', Label: 'Bus Tickets', icon: '🚌' },
  ]

  return (
    <div>
      {/* Tabs */}
      <div className="flex space-x-2 mb-6">
        {tabs.map((tab) => (
          <Button
            variant={'outline'}
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 text-center font-medium transition-colors ${
              activeTab === tab.id
                ? 'border-b-2 border-[var(--primary)] text-[var(--primary)]'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.Label}
          </Button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === 'flights' && (
          <div>
            {/* Trip Type */}
            <div className="flex gap-4 mb-6">
              {['one-way', 'return', 'multi-city'].map((type) => (
                <Button
                  key={type}
                  onClick={() => setTripType(type)}
                  className={` ${
                    tripType === type
                      ? 'bg-[var(--primary)] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {type === 'one-way' ? 'One Way' : type === 'return' ? 'Return' : 'Multi City'}
                </Button>
              ))}
            </div>

            {/* Flight Search Form */}
            <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="relative">
                <Label className="block text-sm font-medium text-gray-700 mb-2">From</Label>
                <div className="relative">
                  <MapPin
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <Input
                    type="text"
                    placeholder="City or airport"
                    className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                  />
                </div>
              </div>

              <div className="relative">
                <Label className="block text-sm font-medium text-gray-700 mb-2">To</Label>
                <div className="relative">
                  <MapPin
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <Input
                    type="text"
                    placeholder="City or airport"
                    className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                  />
                </div>
              </div>

              <div className="relative">
                <Label className="block text-sm font-medium text-gray-700 mb-2">Dates</Label>
                <div className="relative">
                  <Calendar
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <Input
                    type="text"
                    placeholder="Select dates"
                    className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                  />
                </div>
              </div>

              <div className="relative">
                <Label className="block text-sm font-medium text-gray-700 mb-2">
                  Travelers & Class
                </Label>
                <div className="relative">
                  <Users
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <Input
                    type="text"
                    placeholder="1 traveler, Economy"
                    className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                  />
                </div>
              </div>

              <div className="md:col-span-2 lg:col-span-4">
                <Button
                  type="submit"
                  className="w-full btn-primary flex items-center justify-center gap-2"
                >
                  <Search size={20} />
                  Search Flights
                </Button>
              </div>
            </form>
          </div>
        )}

        {activeTab === 'apartments' && (
          <div>
            <form className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Label className="block text-sm font-medium text-gray-700 mb-2">Destination</Label>
                <Input
                  type="text"
                  placeholder="City, region, or property"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                />
              </div>
              <div className="relative">
                <Label className="block text-sm font-medium text-gray-700 mb-2">
                  Check-in / Check-out
                </Label>
                <Input
                  type="text"
                  placeholder="Select dates"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                />
              </div>
              <div className="relative">
                <Label className="block text-sm font-medium text-gray-700 mb-2">
                  Guests & Rooms
                </Label>
                <Input
                  type="text"
                  placeholder="2 guests, 1 room"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                />
              </div>
              <div className="md:col-span-3">
                <Button type="submit" className="w-full btn-primary">
                  Search Apartments
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Add other tab contents similarly */}
      </div>
    </div>
  )
}

export default BookingTabs

'use client'

import React, { useState } from 'react'
import { Search, Calendar, Users, MapPin, Hotel, Home } from 'lucide-react'
import { Button } from '../ui/button'
import { Label } from '../ui/label'
import { Input } from '../ui/input'

const AccommodationSearch = () => {
  const [showGuestDropdown, setShowGuestDropdown] = useState(false)
  const [guests, setGuests] = useState({
    adults: 2,
    children: 0,
    rooms: 1,
  })

  const propertyTypes = [
    { id: 'all', Label: 'All', icon: '🏨' },
    { id: 'hotel', Label: 'Hotels', icon: '🏨' },
    { id: 'apartment', Label: 'Apartments', icon: '🏠' },
    { id: 'guesthouse', Label: 'Guest Houses', icon: '🏡' },
    { id: 'villa', Label: 'Villas', icon: '🏖️' },
    { id: 'resort', Label: 'Resorts', icon: '🌴' },
  ]

  const handleGuestChange = (
    type: 'adults' | 'children' | 'rooms',
    operation: 'increment' | 'decrement',
  ) => {
    setGuests((prev) => {
      const currentValue = prev[type]
      let newValue = operation === 'increment' ? currentValue + 1 : currentValue - 1

      // Set minimum and maximum limits
      if (type === 'adults' || type === 'rooms') {
        newValue = Math.max(1, Math.min(10, newValue))
      } else {
        newValue = Math.max(0, Math.min(10, newValue))
      }

      return { ...prev, [type]: newValue }
    })
  }

  return (
    <div>
      {/* Property Type Selection */}
      <div className="flex flex-wrap gap-2 mb-6">
        {propertyTypes.map((type) => (
          <Button
            key={type.id}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              type.id === 'all'
                ? 'bg-[var(--primary)] text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span className="mr-2">{type.icon}</span>
            {type.Label}
          </Button>
        ))}
      </div>

      {/* Search Form */}
      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Destination */}
          <div className="relative">
            <Label className="block text-sm font-medium text-gray-700 mb-2">Destination</Label>
            <div className="relative">
              <MapPin
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <Input
                type="text"
                placeholder="City, region, or property"
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                required
              />
            </div>
          </div>

          {/* Check-in */}
          <div className="relative">
            <Label className="block text-sm font-medium text-gray-700 mb-2">Check-in</Label>
            <div className="relative">
              <Calendar
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <Input
                type="date"
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                required
              />
            </div>
          </div>

          {/* Check-out */}
          <div className="relative">
            <Label className="block text-sm font-medium text-gray-700 mb-2">Check-out</Label>
            <div className="relative">
              <Calendar
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <Input
                type="date"
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                required
              />
            </div>
          </div>

          {/* Guests & Rooms */}
          <div className="relative">
            <Label className="block text-sm font-medium text-gray-700 mb-2">Guests & Rooms</Label>
            <div className="relative">
              <Button
                type="button"
                onClick={() => setShowGuestDropdown(!showGuestDropdown)}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg text-left focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="text-gray-400" size={20} />
                    <span>
                      {guests.adults + guests.children} guest
                      {guests.adults + guests.children !== 1 ? 's' : ''}, {guests.rooms} room
                      {guests.rooms !== 1 ? 's' : ''}
                    </span>
                  </div>
                </div>
              </Button>

              {/* Guest Dropdown */}
              {showGuestDropdown && (
                <div className="absolute z-50 mt-1 w-full bg-white rounded-lg shadow-lg border border-gray-200">
                  <div className="p-4">
                    <div className="space-y-4">
                      {/* Adults */}
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-gray-900">Adults</div>
                          <div className="text-sm text-gray-500">Age 13+</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Button
                            type="button"
                            onClick={() => handleGuestChange('adults', 'decrement')}
                            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                            disabled={guests.adults <= 1}
                          >
                            -
                          </Button>
                          <span className="w-8 text-center">{guests.adults}</span>
                          <Button
                            type="button"
                            onClick={() => handleGuestChange('adults', 'increment')}
                            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                            disabled={guests.adults >= 10}
                          >
                            +
                          </Button>
                        </div>
                      </div>

                      {/* Children */}
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-gray-900">Children</div>
                          <div className="text-sm text-gray-500">Age 0-12</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Button
                            type="button"
                            onClick={() => handleGuestChange('children', 'decrement')}
                            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                            disabled={guests.children <= 0}
                          >
                            -
                          </Button>
                          <span className="w-8 text-center">{guests.children}</span>
                          <Button
                            type="button"
                            onClick={() => handleGuestChange('children', 'increment')}
                            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                            disabled={guests.children >= 10}
                          >
                            +
                          </Button>
                        </div>
                      </div>

                      {/* Rooms */}
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-gray-900">Rooms</div>
                          <div className="text-sm text-gray-500">Number of rooms</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Button
                            type="button"
                            onClick={() => handleGuestChange('rooms', 'decrement')}
                            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                            disabled={guests.rooms <= 1}
                          >
                            -
                          </Button>
                          <span className="w-8 text-center">{guests.rooms}</span>
                          <Button
                            type="button"
                            onClick={() => handleGuestChange('rooms', 'increment')}
                            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                            disabled={guests.rooms >= 10}
                          >
                            +
                          </Button>
                        </div>
                      </div>

                      {/* Apply Button */}
                      <Button
                        type="button"
                        onClick={() => setShowGuestDropdown(false)}
                        className="w-full bg-[var(--primary)] text-white py-2 rounded-lg font-medium hover:bg-[var(--primary)]/90"
                      >
                        Apply
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Search Button */}
        <div className="pt-4">
          <Button
            type="submit"
            className="w-full bg-[var(--primary)] text-white  hover:bg-[var(--primary)]/90 transition-colors flex items-center justify-center gap-2"
          >
            <Search size={20} />
            Search Properties
          </Button>
        </div>
      </form>
    </div>
  )
}

export default AccommodationSearch

'use client'

import React, { useState } from 'react'
import { Search, Calendar, Users, Plane, MapPin, ArrowRight, Plus, X } from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'

const FlightSearchWidget = () => {
  const [tripType, setTripType] = useState<'one-way' | 'return' | 'multi-city'>('one-way')
  const [showPassengerDropdown, setShowPassengerDropdown] = useState(false)
  const [passengers, setPassengers] = useState({
    adults: 1,
    children: 0,
    infants: 0,
  })
  const [cabinClass, setCabinClass] = useState('ECONOMY')
  const [currency, setCurrency] = useState('USD')

  // Multi-city segments
  const [segments, setSegments] = useState([{ from: '', to: '', date: '', id: 1 }])

  const tripTypes = [
    { id: 'one-way', label: 'One Way' },
    { id: 'return', label: 'Return' },
    { id: 'multi-city', label: 'Multi City' },
  ]

  const cabinClasses = [
    { value: 'ECONOMY', label: 'Economy' },
    { value: 'PREMIUM_ECONOMY', label: 'Premium' },
    { value: 'BUSINESS', label: 'Business' },
    { value: 'FIRST', label: 'First Class' },
  ]

  const currencies = [
    { value: 'USD', label: 'USD 🇺🇸' },
    { value: 'ZAR', label: 'ZAR 🇿🇦' },
    { value: 'EUR', label: 'EUR 🇪🇺' },
    { value: 'GBP', label: 'GBP 🇬🇧' },
  ]

  const handlePassengerChange = (
    type: 'adults' | 'children' | 'infants',
    operation: 'increment' | 'decrement',
  ) => {
    setPassengers((prev) => {
      const currentValue = prev[type]
      let newValue = operation === 'increment' ? currentValue + 1 : currentValue - 1

      // Set minimum and maximum limits
      if (type === 'adults') {
        newValue = Math.max(1, Math.min(10, newValue))
      } else {
        newValue = Math.max(0, Math.min(10, newValue))
      }

      return { ...prev, [type]: newValue }
    })
  }

  const totalPassengers = passengers.adults + passengers.children + passengers.infants

  // Add new flight segment
  const addFlightSegment = () => {
    if (segments.length >= 6) return // Limit to 6 segments
    const newId = segments.length > 0 ? Math.max(...segments.map((s) => s.id)) + 1 : 1
    setSegments([...segments, { from: '', to: '', date: '', id: newId }])
  }

  // Remove flight segment
  const removeFlightSegment = (id: number) => {
    if (segments.length <= 1) return // Don't remove the last segment
    setSegments(segments.filter((segment) => segment.id !== id))
  }

  // Update segment field
  const updateSegment = (id: number, field: 'from' | 'to' | 'date', value: string) => {
    setSegments(
      segments.map((segment) => (segment.id === id ? { ...segment, [field]: value } : segment)),
    )
  }

  // Get tomorrow's date for date input min value
  const getTomorrowDate = () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    return tomorrow.toISOString().split('T')[0]
  }

  // Get max date (1 year from now)
  const getMaxDate = () => {
    const nextYear = new Date()
    nextYear.setFullYear(nextYear.getFullYear() + 1)
    return nextYear.toISOString().split('T')[0]
  }

  return (
    <div>
      {/* Trip Type Selection */}
      <div className="flex gap-2 mb-6">
        {tripTypes.map((type) => (
          <Button
            key={type.id}
            onClick={() => {
              setTripType(type.id as any)
              // Reset to single segment when switching to multi-city
              if (type.id === 'multi-city' && segments.length > 1) {
                setSegments([{ from: '', to: '', date: '', id: 1 }])
              }
            }}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              tripType === type.id
                ? 'bg-[var(--primary)] text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {type.label}
          </Button>
        ))}
      </div>

      {/* Search Form */}
      <form className="space-y-6">
        {/* One Way & Return Form */}
        {tripType !== 'multi-city' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* From */}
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
                  required
                />
              </div>
            </div>

            {/* To */}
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
                  required
                />
              </div>
            </div>

            {/* Departure Date */}
            <div className="relative">
              <Label className="block text-sm font-medium text-gray-700 mb-2">Departure</Label>
              <div className="relative">
                <Calendar
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <Input
                  type="date"
                  min={getTomorrowDate()}
                  max={getMaxDate()}
                  className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                  required
                />
              </div>
            </div>

            {/* Return Date (only for return trips) */}
            {tripType === 'return' && (
              <div className="relative">
                <Label className="block text-sm font-medium text-gray-700 mb-2">Return</Label>
                <div className="relative">
                  <Calendar
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <Input
                    type="date"
                    min={getTomorrowDate()}
                    max={getMaxDate()}
                    className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                    required
                  />
                </div>
              </div>
            )}

            {/* Passengers & Class (for one-way) */}
            {tripType === 'one-way' && (
              <div className="relative">
                <Label className="block text-sm font-medium text-gray-700 mb-2">
                  Travelers & Class
                </Label>
                <div className="relative">
                  <Button
                    type="button"
                    onClick={() => setShowPassengerDropdown(!showPassengerDropdown)}
                    className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg text-left focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="text-gray-400" size={20} />
                        <span>
                          {totalPassengers} traveler{totalPassengers !== 1 ? 's' : ''}, {cabinClass}
                        </span>
                      </div>
                      <ArrowRight className="text-gray-400" size={16} />
                    </div>
                  </Button>

                  {/* Passenger Dropdown */}
                  {showPassengerDropdown && (
                    <div className="absolute z-50 mt-1 w-full bg-white rounded-lg shadow-lg border border-gray-200">
                      <div className="p-4">
                        <div className="space-y-4">
                          {/* Adults */}
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-medium text-gray-900">Adults</div>
                              <div className="text-sm text-gray-500">Age 12+</div>
                            </div>
                            <div className="flex items-center gap-3">
                              <Button
                                type="button"
                                onClick={() => handlePassengerChange('adults', 'decrement')}
                                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                                disabled={passengers.adults <= 1}
                              >
                                -
                              </Button>
                              <span className="w-8 text-center">{passengers.adults}</span>
                              <Button
                                type="button"
                                onClick={() => handlePassengerChange('adults', 'increment')}
                                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                                disabled={passengers.adults >= 10}
                              >
                                +
                              </Button>
                            </div>
                          </div>

                          {/* Children */}
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-medium text-gray-900">Children</div>
                              <div className="text-sm text-gray-500">Age 2-11</div>
                            </div>
                            <div className="flex items-center gap-3">
                              <Button
                                type="button"
                                onClick={() => handlePassengerChange('children', 'decrement')}
                                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                                disabled={passengers.children <= 0}
                              >
                                -
                              </Button>
                              <span className="w-8 text-center">{passengers.children}</span>
                              <Button
                                type="button"
                                onClick={() => handlePassengerChange('children', 'increment')}
                                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                                disabled={passengers.children >= 10}
                              >
                                +
                              </Button>
                            </div>
                          </div>

                          {/* Infants */}
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-medium text-gray-900">Infants</div>
                              <div className="text-sm text-gray-500">Under 2</div>
                            </div>
                            <div className="flex items-center gap-3">
                              <Button
                                type="button"
                                onClick={() => handlePassengerChange('infants', 'decrement')}
                                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                                disabled={passengers.infants <= 0}
                              >
                                -
                              </Button>
                              <span className="w-8 text-center">{passengers.infants}</span>
                              <Button
                                type="button"
                                onClick={() => handlePassengerChange('infants', 'increment')}
                                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                                disabled={passengers.infants >= 10}
                              >
                                +
                              </Button>
                            </div>
                          </div>

                          {/* Cabin Class */}
                          <div>
                            <div className="font-medium text-gray-900 mb-2">Cabin Class</div>
                            <div className="grid grid-cols-2 gap-2">
                              {cabinClasses.map((cls) => (
                                <Button
                                  key={cls.value}
                                  type="button"
                                  onClick={() => setCabinClass(cls.value)}
                                  className={`px-3 py-2 rounded-lg border ${
                                    cabinClass === cls.value
                                      ? 'border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]'
                                      : 'border-gray-300 hover:border-gray-400'
                                  }`}
                                >
                                  {cls.label}
                                </Button>
                              ))}
                            </div>
                          </div>

                          {/* Currency */}
                          <div>
                            <div className="font-medium text-gray-900 mb-2">Currency</div>
                            <div className="grid grid-cols-2 gap-2">
                              {currencies.map((curr) => (
                                <Button
                                  key={curr.value}
                                  type="button"
                                  onClick={() => setCurrency(curr.value)}
                                  className={`px-3 py-2 rounded-lg border ${
                                    currency === curr.value
                                      ? 'border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]'
                                      : 'border-gray-300 hover:border-gray-400'
                                  }`}
                                >
                                  {curr.label}
                                </Button>
                              ))}
                            </div>
                          </div>

                          {/* Apply Button */}
                          <Button
                            type="button"
                            onClick={() => setShowPassengerDropdown(false)}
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
            )}
          </div>
        )}

        {/* Multi City Form */}
        {tripType === 'multi-city' && (
          <div className="space-y-6">
            {/* Flight Segments */}
            <div className="space-y-4">
              {segments.map((segment, index) => (
                <div key={segment.id} className="relative">
                  {/* Segment Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-[var(--primary)]/20 text-[var(--primary)] text-xs font-semibold flex items-center justify-center">
                        {index + 1}
                      </div>
                      <Label className="text-sm font-medium text-gray-700">
                        Flight {index + 1}{' '}
                        {index === 0 ? '(First)' : index === segments.length - 1 ? '(Last)' : ''}
                      </Label>
                    </div>

                    {/* Remove button (only show if not the first segment) */}
                    {segments.length > 1 && (
                      <Button
                        type="button"
                        onClick={() => removeFlightSegment(segment.id)}
                        className="p-1 h-6 w-6 rounded-full hover:bg-red-50 text-red-500 hover:text-red-600"
                        title="Remove this flight"
                      >
                        <X size={14} />
                      </Button>
                    )}
                  </div>

                  {/* Segment Form */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* From */}
                    <div>
                      <Label className="block text-sm font-medium text-gray-700 mb-2">From</Label>
                      <div className="relative">
                        <MapPin
                          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                          size={20}
                        />
                        <Input
                          type="text"
                          placeholder={index === 0 ? 'Departure city' : 'Next city'}
                          value={segment.from}
                          onChange={(e) => updateSegment(segment.id, 'from', e.target.value)}
                          className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                          required
                        />
                      </div>
                    </div>

                    {/* To */}
                    <div>
                      <Label className="block text-sm font-medium text-gray-700 mb-2">To</Label>
                      <div className="relative">
                        <MapPin
                          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                          size={20}
                        />
                        <Input
                          type="text"
                          placeholder={
                            index === segments.length - 1 ? 'Final destination' : 'Next city'
                          }
                          value={segment.to}
                          onChange={(e) => updateSegment(segment.id, 'to', e.target.value)}
                          className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                          required
                        />
                      </div>
                    </div>

                    {/* Departure Date */}
                    <div>
                      <Label className="block text-sm font-medium text-gray-700 mb-2">
                        Departure Date
                      </Label>
                      <div className="relative">
                        <Calendar
                          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                          size={20}
                        />
                        <Input
                          type="date"
                          min={index === 0 ? getTomorrowDate() : segments[index - 1]?.date}
                          max={getMaxDate()}
                          value={segment.date}
                          onChange={(e) => updateSegment(segment.id, 'date', e.target.value)}
                          className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Connector line between segments */}
                  {index < segments.length - 1 && (
                    <div className="mt-4 mb-2 flex items-center justify-center">
                      <div className="w-4 h-4 transform rotate-45 border-t border-r border-gray-300"></div>
                      <div className="h-0.5 bg-gray-200 flex-grow mx-2"></div>
                      <div className="w-4 h-4 transform rotate-45 border-t border-r border-gray-300"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Add Another Flight Button */}
            <div className="pt-2">
              <Button
                type="button"
                onClick={addFlightSegment}
                disabled={segments.length >= 6}
                className="w-full border-2 border-dashed text-white border-gray-300 hover:border-[var(--primary)] hover:bg-[var(--primary)]/5  hover:text-[var(--primary)] font-medium flex items-center justify-center gap-2 py-4"
              >
                <Plus size={20} />
                <span>Add Another Flight</span>
                <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded">
                  Max {6 - segments.length} more
                </span>
              </Button>

              {segments.length >= 6 && (
                <p className="text-sm text-gray-500 text-center mt-2">
                  Maximum of 6 flight segments reached
                </p>
              )}
            </div>

            {/* Passengers & Class for Multi City */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <div className="relative">
                <Label className="block text-sm font-medium text-gray-700 mb-2">
                  Travelers & Class
                </Label>
                <div className="relative">
                  <Button
                    type="button"
                    onClick={() => setShowPassengerDropdown(!showPassengerDropdown)}
                    className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg text-left focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="text-gray-400" size={20} />
                        <span>
                          {totalPassengers} traveler{totalPassengers !== 1 ? 's' : ''}, {cabinClass}
                        </span>
                      </div>
                      <ArrowRight className="text-gray-400" size={16} />
                    </div>
                  </Button>

                  {/* Passenger Dropdown - Same as above */}
                  {showPassengerDropdown && (
                    <div className="absolute z-50 mt-1 w-full bg-white rounded-lg shadow-lg border border-gray-200">
                      {/* Same passenger dropdown content as above */}
                      {/* ... */}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <Label className="block text-sm font-medium text-gray-700 mb-2">Currency</Label>
                <div className="grid grid-cols-2 gap-2">
                  {currencies.map((curr) => (
                    <Button
                      key={curr.value}
                      type="button"
                      onClick={() => setCurrency(curr.value)}
                      className={`px-3 py-2 rounded-lg border ${
                        currency === curr.value
                          ? 'border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {curr.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Search Button */}
        <div className="pt-4">
          <Button
            type="submit"
            className="w-full bg-[var(--primary)] text-white hover:bg-[var(--primary)]/90 transition-colors flex items-center justify-center gap-2"
          >
            <Search size={20} />
            Search Flights
          </Button>
        </div>
      </form>
    </div>
  )
}

export default FlightSearchWidget

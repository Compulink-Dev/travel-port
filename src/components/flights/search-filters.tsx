'use client'

import React, { useState } from 'react'
import { Filter, X } from 'lucide-react'

const SearchFilters = () => {
  const [priceRange, setPriceRange] = useState([0, 2000])
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([])
  const [selectedTimes, setSelectedTimes] = useState<string[]>([])
  const [selectedStops, setSelectedStops] = useState<string[]>([])

  const airlines = [
    { id: 'fastjet', name: 'Fastjet', count: 12 },
    { id: 'saa', name: 'South African Airways', count: 8 },
    { id: 'british', name: 'British Airways', count: 5 },
    { id: 'emirates', name: 'Emirates', count: 4 },
    { id: 'ethiopian', name: 'Ethiopian Airlines', count: 7 },
    { id: 'kenya', name: 'Kenya Airways', count: 6 },
  ]

  const timeSlots = [
    { id: 'morning', name: 'Morning (6am - 12pm)', count: 15 },
    { id: 'afternoon', name: 'Afternoon (12pm - 6pm)', count: 18 },
    { id: 'evening', name: 'Evening (6pm - 12am)', count: 9 },
    { id: 'night', name: 'Night (12am - 6am)', count: 4 },
  ]

  const stopOptions = [
    { id: 'nonstop', name: 'Non-stop', count: 20 },
    { id: '1stop', name: '1 stop', count: 15 },
    { id: '2plus', name: '2+ stops', count: 8 },
  ]

  const cabinClasses = [
    { id: 'economy', name: 'Economy', count: 40 },
    { id: 'premium', name: 'Premium Economy', count: 12 },
    { id: 'business', name: 'Business Class', count: 8 },
    { id: 'first', name: 'First Class', count: 4 },
  ]

  const toggleAirline = (airlineId: string) => {
    setSelectedAirlines((prev) =>
      prev.includes(airlineId) ? prev.filter((id) => id !== airlineId) : [...prev, airlineId],
    )
  }

  const toggleTime = (timeId: string) => {
    setSelectedTimes((prev) =>
      prev.includes(timeId) ? prev.filter((id) => id !== timeId) : [...prev, timeId],
    )
  }

  const toggleStop = (stopId: string) => {
    setSelectedStops((prev) =>
      prev.includes(stopId) ? prev.filter((id) => id !== stopId) : [...prev, stopId],
    )
  }

  const clearAllFilters = () => {
    setSelectedAirlines([])
    setSelectedTimes([])
    setSelectedStops([])
    setPriceRange([0, 2000])
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Filter size={20} className="text-gray-700" />
          <h3 className="font-bold text-gray-900">Filters</h3>
        </div>
        <button
          onClick={clearAllFilters}
          className="text-sm text-[var(--primary)] hover:text-[var(--primary)]/80"
        >
          Clear All
        </button>
      </div>

      {/* Active Filters */}
      {(selectedAirlines.length > 0 || selectedTimes.length > 0 || selectedStops.length > 0) && (
        <div className="mb-6">
          <div className="text-sm text-gray-600 mb-2">Active Filters:</div>
          <div className="flex flex-wrap gap-2">
            {selectedAirlines.map((airlineId) => {
              const airline = airlines.find((a) => a.id === airlineId)
              return (
                <span
                  key={airlineId}
                  className="inline-flex items-center gap-1 bg-[var(--primary)]/10 text-[var(--primary)] px-3 py-1 rounded-full text-sm"
                >
                  {airline?.name}
                  <button
                    onClick={() => toggleAirline(airlineId)}
                    className="hover:text-[var(--primary)]/70"
                  >
                    <X size={14} />
                  </button>
                </span>
              )
            })}
            {selectedTimes.map((timeId) => {
              const time = timeSlots.find((t) => t.id === timeId)
              return (
                <span
                  key={timeId}
                  className="inline-flex items-center gap-1 bg-[var(--primary)]/10 text-[var(--primary)] px-3 py-1 rounded-full text-sm"
                >
                  {time?.name}
                  <button
                    onClick={() => toggleTime(timeId)}
                    className="hover:text-[var(--primary)]/70"
                  >
                    <X size={14} />
                  </button>
                </span>
              )
            })}
            {selectedStops.map((stopId) => {
              const stop = stopOptions.find((s) => s.id === stopId)
              return (
                <span
                  key={stopId}
                  className="inline-flex items-center gap-1 bg-[var(--primary)]/10 text-[var(--primary)] px-3 py-1 rounded-full text-sm"
                >
                  {stop?.name}
                  <button
                    onClick={() => toggleStop(stopId)}
                    className="hover:text-[var(--primary)]/70"
                  >
                    <X size={14} />
                  </button>
                </span>
              )
            })}
          </div>
        </div>
      )}

      {/* Price Range */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-900 mb-3">Price Range</h4>
        <div className="space-y-3">
          <input
            type="range"
            min="0"
            max="2000"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">USD {priceRange[0]}</span>
            <span className="font-semibold">USD {priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Airlines */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-900 mb-3">Airlines</h4>
        <div className="space-y-2">
          {airlines.map((airline) => (
            <label
              key={airline.id}
              className="flex items-center justify-between cursor-pointer group"
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedAirlines.includes(airline.id)}
                  onChange={() => toggleAirline(airline.id)}
                  className="rounded border-gray-300 text-[var(--primary)] focus:ring-[var(--primary)]"
                />
                <span className="group-hover:text-gray-900">{airline.name}</span>
              </div>
              <span className="text-gray-500 text-sm">({airline.count})</span>
            </label>
          ))}
        </div>
      </div>

      {/* Departure Time */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-900 mb-3">Departure Time</h4>
        <div className="space-y-2">
          {timeSlots.map((time) => (
            <label key={time.id} className="flex items-center justify-between cursor-pointer group">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedTimes.includes(time.id)}
                  onChange={() => toggleTime(time.id)}
                  className="rounded border-gray-300 text-[var(--primary)] focus:ring-[var(--primary)]"
                />
                <span className="group-hover:text-gray-900">{time.name}</span>
              </div>
              <span className="text-gray-500 text-sm">({time.count})</span>
            </label>
          ))}
        </div>
      </div>

      {/* Stops */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-900 mb-3">Stops</h4>
        <div className="space-y-2">
          {stopOptions.map((stop) => (
            <label key={stop.id} className="flex items-center justify-between cursor-pointer group">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedStops.includes(stop.id)}
                  onChange={() => toggleStop(stop.id)}
                  className="rounded border-gray-300 text-[var(--primary)] focus:ring-[var(--primary)]"
                />
                <span className="group-hover:text-gray-900">{stop.name}</span>
              </div>
              <span className="text-gray-500 text-sm">({stop.count})</span>
            </label>
          ))}
        </div>
      </div>

      {/* Cabin Class */}
      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Cabin Class</h4>
        <div className="space-y-2">
          {cabinClasses.map((cabin) => (
            <label
              key={cabin.id}
              className="flex items-center justify-between cursor-pointer group"
            >
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  name="cabinClass"
                  className="rounded-full border-gray-300 text-[var(--primary)] focus:ring-[var(--primary)]"
                />
                <span className="group-hover:text-gray-900">{cabin.name}</span>
              </div>
              <span className="text-gray-500 text-sm">({cabin.count})</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SearchFilters

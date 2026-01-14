// /components/accommodation/filter-sidebar.tsx
'use client'

import React, { useState } from 'react'
import { Filter, X, DollarSign, Star, Wifi, Car, Coffee } from 'lucide-react'
import { Button } from '../ui/button'
import { Label } from '../ui/label'
import { Input } from '../ui/input'

export default function FilterSidebar() {
  const [priceRange, setPriceRange] = useState([0, 2000])
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([])
  const [selectedRatings, setSelectedRatings] = useState<number[]>([])
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])

  const amenities = [
    { id: 'wifi', name: 'Free WiFi', icon: Wifi, count: 42 },
    { id: 'parking', name: 'Parking', icon: Car, count: 38 },
    { id: 'breakfast', name: 'Breakfast', icon: Coffee, count: 35 },
    { id: 'pool', name: 'Swimming Pool', icon: '🏊', count: 18 },
    { id: 'spa', name: 'Spa', icon: '💆', count: 12 },
    { id: 'gym', name: 'Gym', icon: '💪', count: 20 },
    { id: 'airport', name: 'Airport Shuttle', icon: '🚌', count: 15 },
    { id: 'pets', name: 'Pets Allowed', icon: '🐾', count: 22 },
  ]

  const ratings = [
    { value: 5, Label: 'Excellent', count: 12 },
    { value: 4, Label: 'Very Good', count: 25 },
    { value: 3, Label: 'Good', count: 8 },
    { value: 2, Label: 'Fair', count: 3 },
  ]

  const propertyTypes = [
    { id: 'hotel', name: 'Hotels', count: 28 },
    { id: 'apartment', name: 'Apartments', count: 12 },
    { id: 'guesthouse', name: 'Guest Houses', count: 8 },
    { id: 'villa', name: 'Villas', count: 5 },
    { id: 'resort', name: 'Resorts', count: 3 },
  ]

  const roomTypes = [
    { id: 'deluxe', name: 'Deluxe Room', count: 18 },
    { id: 'standard', name: 'Standard Room', count: 25 },
    { id: 'suite', name: 'Suite', count: 10 },
    { id: 'family', name: 'Family Room', count: 15 },
    { id: 'executive', name: 'Executive Room', count: 8 },
  ]

  const toggleAmenity = (amenityId: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenityId) ? prev.filter((id) => id !== amenityId) : [...prev, amenityId],
    )
  }

  const toggleRating = (rating: number) => {
    setSelectedRatings((prev) =>
      prev.includes(rating) ? prev.filter((r) => r !== rating) : [...prev, rating],
    )
  }

  const toggleType = (typeId: string) => {
    setSelectedTypes((prev) =>
      prev.includes(typeId) ? prev.filter((id) => id !== typeId) : [...prev, typeId],
    )
  }

  const clearAllFilters = () => {
    setSelectedAmenities([])
    setSelectedRatings([])
    setSelectedTypes([])
    setPriceRange([0, 2000])
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Filter size={20} className="text-gray-700" />
          <h3 className="font-bold text-gray-900 text-lg">Filters</h3>
        </div>
        <Button onClick={clearAllFilters} className="text-sm text-white hover:text-primary/80">
          Clear All
        </Button>
      </div>

      {/* Active Filters */}
      {(selectedAmenities.length > 0 || selectedRatings.length > 0 || selectedTypes.length > 0) && (
        <div className="mb-6">
          <div className="text-sm text-gray-600 mb-2">Active Filters:</div>
          <div className="flex flex-wrap gap-2">
            {selectedAmenities.map((amenityId) => {
              const amenity = amenities.find((a) => a.id === amenityId)
              return (
                <span
                  key={amenityId}
                  className="inline-flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                >
                  {amenity?.name}
                  <Button
                    onClick={() => toggleAmenity(amenityId)}
                    className="hover:text-primary/70"
                  >
                    <X size={14} />
                  </Button>
                </span>
              )
            })}
            {selectedRatings.map((rating) => (
              <span
                key={rating}
                className="inline-flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
              >
                {rating}+ Stars
                <Button onClick={() => toggleRating(rating)} className="hover:text-primary/70">
                  <X size={14} />
                </Button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Price Range */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <DollarSign size={16} />
          Price Range
        </h4>
        <div className="space-y-3">
          <Input
            type="range"
            min="0"
            max="2000"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className="w-full text-black"
          />
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">USD {priceRange[0]}</span>
            <span className="font-semibold">USD {priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Property Type */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-900 mb-3">Property Type</h4>
        <div className="space-y-2">
          {propertyTypes.map((type) => (
            <Label key={type.id} className="flex items-center justify-between cursor-pointer group">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedTypes.includes(type.id)}
                  onChange={() => toggleType(type.id)}
                  className="rounded border-gray-300 text-primary focus:ring-primary"
                />
                <span className="group-hover:text-gray-900">{type.name}</span>
              </div>
              <span className="text-gray-500 text-sm">({type.count})</span>
            </Label>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <Star size={16} />
          Rating
        </h4>
        <div className="space-y-2">
          {ratings.map((rating) => (
            <Label
              key={rating.value}
              className="flex items-center justify-between cursor-pointer group"
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedRatings.includes(rating.value)}
                  onChange={() => toggleRating(rating.value)}
                  className="rounded border-gray-300 text-primary focus:ring-primary"
                />
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      className={`${
                        i < rating.value ? 'text-yellow-500 fill-current' : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm group-hover:text-gray-900">{rating.Label}</span>
                </div>
              </div>
              <span className="text-gray-500 text-sm">({rating.count})</span>
            </Label>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-900 mb-3">Amenities</h4>
        <div className="space-y-2">
          {amenities.map((amenity) => (
            <Label
              key={amenity.id}
              className="flex items-center justify-between cursor-pointer group"
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedAmenities.includes(amenity.id)}
                  onChange={() => toggleAmenity(amenity.id)}
                  className="rounded border-gray-300 text-primary focus:ring-primary"
                />
                <div className="flex items-center gap-2">
                  {typeof amenity.icon === 'string' ? (
                    <span>{amenity.icon}</span>
                  ) : (
                    <amenity.icon size={14} className="text-gray-400" />
                  )}
                  <span className="group-hover:text-gray-900">{amenity.name}</span>
                </div>
              </div>
              <span className="text-gray-500 text-sm">({amenity.count})</span>
            </Label>
          ))}
        </div>
      </div>

      {/* Room Type */}
      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Room Type</h4>
        <div className="space-y-2">
          {roomTypes.map((room) => (
            <Label key={room.id} className="flex items-center justify-between cursor-pointer group">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-primary focus:ring-primary"
                />
                <span className="group-hover:text-gray-900">{room.name}</span>
              </div>
              <span className="text-gray-500 text-sm">({room.count})</span>
            </Label>
          ))}
        </div>
      </div>

      {/* Apply Button */}
      <Button className="w-full mt-6 bg-primary text-white hover:bg-primary/90 transition-colors">
        Apply Filters
      </Button>
    </div>
  )
}

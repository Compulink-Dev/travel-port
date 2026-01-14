//@ts-nocheck
// /components/trips/filter-search.tsx
'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Filter, X, DollarSign, Calendar, Users, MapPin } from 'lucide-react'
import type { FilterOptions } from '@/lib/types/trips'

const tripTypes = [
  'Adventure',
  'Wildlife',
  'Pilgrimage',
  'Cruise',
  'Family',
  'Honeymoon',
  'Beach Resort',
  'Seasonal',
  'Cultural',
  'Safari',
  'History',
  'Nature',
  'Food & Wine',
]

const durations = [
  { value: '1-3', label: '1-3 Days' },
  { value: '4-7', label: '4-7 Days' },
  { value: '8-14', label: '8-14 Days' },
  { value: '15+', label: '15+ Days' },
]

const groupSizes = [
  { value: '1-5', label: '1-5 People' },
  { value: '6-10', label: '6-10 People' },
  { value: '11-20', label: '11-20 People' },
  { value: '20+', label: '20+ People' },
]

const currencies = [
  { value: 'USD', label: 'US Dollar ($)', symbol: '$', rate: 1 },
  { value: 'ZAR', label: 'South African Rand (ZAR)', symbol: 'ZAR', rate: 18.5 },
  { value: 'EUR', label: 'Euro (€)', symbol: '€', rate: 0.92 },
]

// Sample countries from your HTML
const countries = [
  { id: 63, name: 'Egypt' },
  { id: 111, name: 'Kenya' },
  { id: 137, name: 'Mauritius' },
  { id: 179, name: 'Rwanda' },
  { id: 201, name: 'South Africa' },
  { id: 99, name: 'Indonesia' },
  { id: 242, name: 'Zimbabwe' },
]

interface FilterSearchProps {
  initialFilters: FilterOptions
}

export default function FilterSearch({ initialFilters }: FilterSearchProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [filters, setFilters] = useState<FilterOptions>(initialFilters)
  const [priceValue, setPriceValue] = useState(initialFilters.price || 3460000)
  const [selectedCurrency, setSelectedCurrency] = useState('USD')

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString())
    const newFilters: FilterOptions = {}

    Array.from(params.entries()).forEach(([key, value]) => {
      if (key === 'types') {
        newFilters.types = params.getAll('types')
      } else if (key === 'price') {
        newFilters.price = parseInt(value)
        setPriceValue(parseInt(value) || 3460000)
      } else {
        newFilters[key as keyof FilterOptions] = value as any
      }
    })

    setFilters(newFilters)
  }, [searchParams])

  const updateFilter = (key: keyof FilterOptions, value: any) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
  }

  const toggleTripType = (type: string) => {
    const currentTypes = filters.types || []
    const newTypes = currentTypes.includes(type)
      ? currentTypes.filter((t) => t !== type)
      : [...currentTypes, type]

    updateFilter('types', newTypes)
  }

  const handlePriceChange = (value: number[]) => {
    const newPrice = value[0]
    setPriceValue(newPrice)
    updateFilter('price', newPrice)
  }

  const handleCurrencyChange = (value: string) => {
    // Handle "default-currency" as USD
    const actualValue = value === 'default-currency' ? 'USD' : value
    setSelectedCurrency(actualValue)
    const currency = currencies.find((c) => c.value === actualValue)
    if (currency) {
      // Update price based on currency conversion
      const newMaxPrice = Math.round(3460000 * currency.rate)
      if (priceValue > newMaxPrice) {
        setPriceValue(newMaxPrice)
        updateFilter('price', newMaxPrice)
      }
    }
  }

  const applyFilters = () => {
    const params = new URLSearchParams()

    // Add all filters to params
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        if (key === 'types' && Array.isArray(value) && value.length > 0) {
          value.forEach((type) => params.append('types', type))
        } else if (key === 'price' && value > 0) {
          params.set(key, value.toString())
        } else if (key === 'duration' && value !== 'any-duration') {
          params.set(key, String(value))
        } else if (key === 'country_id' && value !== 'all-countries') {
          params.set(key, String(value))
        } else if (key === 'group_size' && value !== 'any-group-size') {
          params.set(key, String(value))
        } else if (value && key !== 'duration' && key !== 'country_id' && key !== 'group_size') {
          params.set(key, String(value))
        }
      }
    })

    router.push(`/trips?${params.toString()}`)
  }

  const resetFilters = () => {
    setFilters({})
    setPriceValue(3460000)
    setSelectedCurrency('USD')
    router.push('/trips')
  }

  const getCurrencySymbol = () => {
    const currency = currencies.find((c) => c.value === selectedCurrency)
    return currency?.symbol || '$'
  }

  const formatPrice = (price: number) => {
    const currency = currencies.find((c) => c.value === selectedCurrency)
    const convertedPrice = currency ? Math.round(price * currency.rate) : price
    return `${getCurrencySymbol()} ${convertedPrice.toLocaleString()}`
  }

  const getMaxPrice = () => {
    const currency = currencies.find((c) => c.value === selectedCurrency)
    return currency ? Math.round(3460000 * currency.rate) : 3460000
  }

  const activeFiltersCount = () => {
    let count = 0
    if (filters.types?.length) count += filters.types.length
    if (filters.price && filters.price < 3460000) count += 1
    if (filters.duration && filters.duration !== 'any-duration') count += 1
    if (filters.country_id && filters.country_id !== 'all-countries') count += 1
    if (filters.group_size && filters.group_size !== 'any-group-size') count += 1
    if (filters.currency) count += 1
    return count
  }

  const removeFilter = (key: keyof FilterOptions, value?: any) => {
    if (key === 'types' && value) {
      const newTypes = filters.types?.filter((type) => type !== value) || []
      updateFilter('types', newTypes)
    } else {
      updateFilter(key, undefined)
      if (key === 'price') {
        setPriceValue(getMaxPrice())
      }
    }
  }

  return (
    <Card className="sticky top-24 shadow-lg border-0">
      <CardHeader className="pb-4 border-b">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-xl">
            <Filter className="w-5 h-5" />
            Filters
            {activeFiltersCount() > 0 && (
              <span className="ml-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {activeFiltersCount()}
              </span>
            )}
          </CardTitle>
          <button
            onClick={resetFilters}
            className="text-sm text-primary hover:text-primary/80 font-medium"
          >
            Clear All
          </button>
        </div>
        <div className="h-1 w-12 bg-primary rounded-full mt-1" />
      </CardHeader>

      <CardContent className="space-y-6 pt-6">
        {/* Active Filters */}
        {activeFiltersCount() > 0 && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">Active Filters</Label>
            <div className="flex flex-wrap gap-2">
              {filters.types?.map((type) => (
                <span
                  key={type}
                  className="inline-flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                >
                  {type}
                  <button
                    onClick={() => removeFilter('types', type)}
                    className="hover:text-primary/70"
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
              {filters.price && filters.price < getMaxPrice() && (
                <span className="inline-flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                  Up to {formatPrice(filters.price)}
                  <button onClick={() => removeFilter('price')} className="hover:text-primary/70">
                    <X size={12} />
                  </button>
                </span>
              )}
              {filters.duration && filters.duration !== 'any-duration' && (
                <span className="inline-flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                  {durations.find((d) => d.value === filters.duration)?.label}
                  <button
                    onClick={() => removeFilter('duration')}
                    className="hover:text-primary/70"
                  >
                    <X size={12} />
                  </button>
                </span>
              )}
              {filters.country_id && filters.country_id !== 'all-countries' && (
                <span className="inline-flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                  {countries.find((c) => c.id === filters.country_id)?.name}
                  <button
                    onClick={() => removeFilter('country_id')}
                    className="hover:text-primary/70"
                  >
                    <X size={12} />
                  </button>
                </span>
              )}
            </div>
          </div>
        )}

        {/* Currency Filter */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-gray-600" />
            <Label className="font-semibold">Currency</Label>
          </div>
          <Select value={selectedCurrency} onValueChange={handleCurrencyChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select Currency" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="default-currency">Default Currency</SelectItem>
              {currencies.map((currency) => (
                <SelectItem key={currency.value} value={currency.value}>
                  {currency.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Price Range Filter */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-gray-600" />
              <Label className="font-semibold">Price Range</Label>
            </div>
            <span className="text-sm text-gray-600">{formatPrice(priceValue)}</span>
          </div>

          <div className="px-2">
            <Slider
              value={[priceValue]}
              min={0}
              max={getMaxPrice()}
              step={1000}
              onValueChange={handlePriceChange}
              className="w-full"
            />
          </div>

          <div className="flex justify-between text-sm text-gray-600">
            <span>{formatPrice(0)}</span>
            <span className="font-semibold">{formatPrice(getMaxPrice())}</span>
          </div>

          <div className="text-center text-sm">
            <span className="text-gray-600">Selected: </span>
            <span className="font-semibold text-primary">{formatPrice(priceValue)}</span>
          </div>
        </div>

        {/* Duration Filter */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-600" />
            <Label className="font-semibold">Duration</Label>
          </div>
          <Select
            value={filters.duration || 'any-duration'}
            onValueChange={(value) => updateFilter('duration', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select Duration" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any-duration">Any Duration</SelectItem>
              {durations.map((duration) => (
                <SelectItem key={duration.value} value={duration.value}>
                  {duration.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Destination Filter */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-600" />
            <Label className="font-semibold">Destination</Label>
          </div>
          <Select
            value={filters.country_id?.toString() || 'all-countries'}
            onValueChange={(value) => {
              if (value === 'all-countries') {
                updateFilter('country_id', 'all-countries')
              } else {
                updateFilter('country_id', parseInt(value))
              }
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select Country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-countries">All Countries</SelectItem>
              {countries.map((country) => (
                <SelectItem key={country.id} value={country.id.toString()}>
                  {country.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Group Size Filter */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-600" />
            <Label className="font-semibold">Group Size</Label>
          </div>
          <Select
            value={filters.group_size || 'any-group-size'}
            onValueChange={(value) => updateFilter('group_size', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select Group Size" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any-group-size">Any Group Size</SelectItem>
              {groupSizes.map((size) => (
                <SelectItem key={size.value} value={size.value}>
                  {size.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Trip Type Filter */}
        <div className="space-y-3">
          <Label className="font-semibold">Trip Type</Label>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
            {tripTypes.map((type) => (
              <div key={type} className="flex items-center space-x-2">
                <Checkbox
                  id={`type-${type}`}
                  checked={filters.types?.includes(type) || false}
                  onCheckedChange={() => toggleTripType(type)}
                  className="border-gray-300 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <Label
                  htmlFor={`type-${type}`}
                  className="text-sm cursor-pointer hover:text-gray-900 transition-colors flex-1"
                >
                  {type}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button
            onClick={applyFilters}
            className="flex-1 bg-primary hover:bg-primary/90 text-white font-semibold py-2"
          >
            Apply Filters
          </Button>
          <Button variant="outline" onClick={resetFilters} className="flex-1 py-2">
            <X className="w-4 h-4 mr-2" />
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

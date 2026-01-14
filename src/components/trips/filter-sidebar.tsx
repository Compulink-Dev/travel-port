//@ts-nocheck
// /components/trips/filter-sidebar.tsx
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
import { Filter, X } from 'lucide-react'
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

const countries = [
  { id: 63, name: 'Egypt' },
  { id: 111, name: 'Kenya' },
  { id: 137, name: 'Mauritius' },
  { id: 179, name: 'Rwanda' },
  { id: 201, name: 'South Africa' },
  { id: 99, name: 'Indonesia' },
  { id: 242, name: 'Zimbabwe' },
]

const currencies = [
  { value: 'USD', label: 'US Dollar ($)', symbol: '$', rate: 1 },
  { value: 'ZAR', label: 'South African Rand (ZAR)', symbol: 'ZAR', rate: 18.5 },
  { value: 'EUR', label: 'Euro (€)', symbol: '€', rate: 0.92 },
]

interface FilterSidebarProps {
  initialFilters: FilterOptions
}

export default function FilterSidebar({ initialFilters }: FilterSidebarProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [filters, setFilters] = useState<FilterOptions>(initialFilters)
  const [priceRange, setPriceRange] = useState([0, 3460000])
  const [selectedCurrency, setSelectedCurrency] = useState('USD')

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString())
    const newFilters: FilterOptions = {}

    Array.from(params.entries()).forEach(([key, value]) => {
      if (key === 'types') {
        newFilters.types = params.getAll('types')
      } else if (key === 'price') {
        newFilters.price = parseInt(value)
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
    setPriceRange(value)
    updateFilter('price', value[1])
  }

  const handleCurrencyChange = (value: string) => {
    setSelectedCurrency(value)
    const currency = currencies.find((c) => c.value === value)
    if (currency) {
      const newMaxPrice = Math.round(3460000 * currency.rate)
      setPriceRange([0, newMaxPrice])
    }
  }

  const applyFilters = () => {
    const params = new URLSearchParams()

    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        if (key === 'types' && Array.isArray(value)) {
          value.forEach((type) => params.append('types[]', type))
        } else if (value !== 'any' && value !== 'all') {
          // Skip the special 'any' and 'all' values
          params.set(key, String(value))
        }
      }
    })

    router.push(`/trips?${params.toString()}`)
  }

  const resetFilters = () => {
    setFilters({})
    setPriceRange([0, 3460000])
    setSelectedCurrency('USD')
    router.push('/trips')
  }

  const getCurrencySymbol = () => {
    const currency = currencies.find((c) => c.value === selectedCurrency)
    return currency?.symbol || '$'
  }

  const formatPrice = (price: number) => {
    return `${getCurrencySymbol()} ${price.toLocaleString()}`
  }

  return (
    <Card className="sticky top-24 shadow-lg border-0">
      <CardHeader className="pb-4 border-b">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-xl">
            <Filter className="w-5 h-5" />
            Filters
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
        {(filters.types?.length > 0 || filters.price) && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">Active Filters</Label>
            <div className="flex flex-wrap gap-2">
              {filters.types?.map((type) => (
                <span
                  key={type}
                  className="inline-flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                >
                  {type}
                  <button onClick={() => toggleTripType(type)} className="hover:text-primary/70">
                    <X size={12} />
                  </button>
                </span>
              ))}
              {filters.price && filters.price > 0 && (
                <span className="inline-flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                  Up to {formatPrice(filters.price)}
                  <button
                    onClick={() => updateFilter('price', undefined)}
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
          <Label className="font-semibold">Currency</Label>
          <Select value={selectedCurrency} onValueChange={handleCurrencyChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select Currency" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="USD">Default Currency (USD)</SelectItem>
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
          <div className="flex justify-between items-center">
            <Label className="font-semibold">Price Range</Label>
            <span className="text-sm text-gray-600">{formatPrice(priceRange[1])}</span>
          </div>

          <Slider
            value={[priceRange[1]]}
            min={0}
            max={priceRange[1]}
            step={1000}
            onValueChange={(value) => handlePriceChange([0, value[0]])}
            className="w-full"
          />

          <div className="flex justify-between text-sm text-gray-600">
            <span>{formatPrice(0)}</span>
            <span>Selected: {formatPrice(priceRange[1])}</span>
          </div>
        </div>

        {/* Duration Filter */}
        <div className="space-y-3">
          <Label className="font-semibold">Duration</Label>
          <Select
            value={filters.duration || 'any'}
            onValueChange={(value) => updateFilter('duration', value === 'any' ? undefined : value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select Duration" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any Duration</SelectItem>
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
          <Label className="font-semibold">Destination</Label>
          <Select
            value={filters.country_id?.toString() || 'all'}
            onValueChange={(value) =>
              updateFilter('country_id', value === 'all' ? undefined : parseInt(value))
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Select Country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Countries</SelectItem>
              {countries.map((country) => (
                <SelectItem key={country.id} value={country.id.toString()}>
                  {country.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Group Size Filter - also needs fixing */}
        <div className="space-y-3">
          <Label className="font-semibold">Group Size</Label>
          <Select
            value={filters.group_size || 'any'}
            onValueChange={(value) =>
              updateFilter('group_size', value === 'any' ? undefined : value)
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Select Group Size" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any Group Size</SelectItem>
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
                />
                <Label
                  htmlFor={`type-${type}`}
                  className="text-sm cursor-pointer hover:text-gray-900 transition-colors"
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
            className="flex-1 bg-primary hover:bg-primary/90 text-white font-semibold"
          >
            Apply Filters
          </Button>
          <Button variant="outline" onClick={resetFilters} className="flex-1">
            <X className="w-4 h-4 mr-2" />
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

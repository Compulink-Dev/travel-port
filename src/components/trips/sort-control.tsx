// /components/trips/SortControls.tsx
'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Grid2X2 } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface SortControlsProps {
  orderby: string
  totalItems: number
}

export default function SortControls({ orderby, totalItems }: SortControlsProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  // Ensure value is never "" by defaulting to 'latest'
  const currentValue = orderby || 'latest'

  const handleSortChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    // If user selects 'latest', we can just remove the param to keep the URL clean
    if (value === 'latest') {
      params.delete('orderby')
    } else {
      params.set('orderby', value)
    }
    router.push(`/trips?${params.toString()}`)
  }

  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-4 bg-white rounded-lg shadow-sm border">
      <p className="text-gray-600">
        Showing <span className="font-semibold text-gray-900">{totalItems}</span> travel packages
      </p>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2">
          <button className="p-2 rounded-lg bg-primary text-white">
            <Grid2X2 className="h-5 w-5" />
          </button>
        </div>

        {/* Use currentValue to ensure it matches one of the Item values */}
        <Select value={currentValue} onValueChange={handleSortChange}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            {/* Ensure all values here are non-empty strings */}
            <SelectItem value="latest">Default Sorting</SelectItem>
            <SelectItem value="date">Sort by latest</SelectItem>
            <SelectItem value="price">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}

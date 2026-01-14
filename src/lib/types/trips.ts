// /lib/types/trip.ts
export interface Trip {
  id: number
  title: string
  description?: string
  price: number
  currency: string
  price_per_person: string
  location: string
  country: string
  duration: number
  duration_unit: 'days' | 'weeks' | 'months'
  start_date: string
  end_date: string
  imageUrl: string
  imageAlt: string
  tripTypes: string[]
  groupSize?: {
    min: number
    max: number
  }
  slug: string
}

export interface FilterOptions {
  currency?: string
  price?: number
  duration?: string
  country_id?: number
  group_size?: string
  types?: string[]
  search?: string
  orderby?: 'latest' | 'date' | 'price' | 'price-desc'
  page?: number
}

export interface PaginationData {
  current_page: number
  last_page: number
  per_page: number
  total: number
  links: Array<{
    url: string | null
    label: string
    active: boolean
  }>
}

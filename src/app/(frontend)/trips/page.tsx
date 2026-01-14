// /app/(frontend)/trips/page.tsx
import { Suspense } from 'react'
import TripList from '@/components/trips/trip-list'
import FilterSidebar from '@/components/trips/filter-search'
import SearchBar from '@/components/trips/search-bar'
import SortControls from '@/components/trips/sort-control'
import Pagination from '@/components/trips/pagination'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from '@/components/ui/breadcrumb'
import { getTrips } from '@/lib/api'
import type { FilterOptions } from '@/lib/types/trips'

export const metadata = {
  title: 'Travel Packs | All-Inclusive Vacation Packages - Travel Port',
  description:
    'Discover amazing travel packages and all-inclusive vacation deals. Curated trips with flights, accommodation, and activities included.',
  keywords:
    'travel packages, vacation packages, all-inclusive trips, holiday packages, tour packages, travel deals',
}

export default async function TripsPage({
  searchParams,
}: {
  searchParams: Promise<FilterOptions>
}) {
  const params = await searchParams
  const { data: trips, pagination } = await getTrips(params)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb with Hero Background */}
      <div
        className="relative bg-cover bg-center py-16"
        style={{
          backgroundImage: 'url(https://www.Travel Port.com/assets/img/bg/travel_packs.png)',
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative container mx-auto px-4">
          <Breadcrumb className="mb-4">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/" className="text-white/90 hover:text-white">
                  Home
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbItem>
                <BreadcrumbPage className="text-white font-semibold">Travel Packs</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Travel Packs</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Discover curated vacation packages with flights, accommodation, and activities all in
            one
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <SearchBar initialValue={params.search || ''} />
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="mb-6">
              <SortControls
                orderby={params.orderby || 'latest'}
                totalItems={pagination?.total || 0}
              />
            </div>

            <Suspense fallback={<TripsSkeleton />}>
              <TripList trips={trips} />
            </Suspense>

            {pagination && (
              <div className="mt-12">
                <Pagination pagination={pagination} />
              </div>
            )}
          </div>

          {/* Sidebar Filters */}
          <div className="lg:w-1/4">
            <FilterSidebar initialFilters={params} />
          </div>
        </div>
      </div>
    </div>
  )
}

function TripsSkeleton() {
  return (
    <div className="space-y-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="animate-pulse bg-white rounded-lg shadow-sm border">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-64 h-48 bg-gray-200 rounded-t-lg md:rounded-l-lg md:rounded-t-none" />
            <div className="flex-1 p-6 space-y-4">
              <div className="h-6 bg-gray-200 rounded w-3/4" />
              <div className="h-4 bg-gray-200 rounded w-1/2" />
              <div className="h-4 bg-gray-200 rounded w-1/3" />
              <div className="flex gap-2">
                <div className="h-6 bg-gray-200 rounded w-16" />
                <div className="h-6 bg-gray-200 rounded w-16" />
              </div>
              <div className="h-4 bg-gray-200 rounded w-1/4" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

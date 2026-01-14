// /components/trips/pagination.tsx
'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { PaginationData } from '@/lib/types/trips'

interface PaginationProps {
  pagination: PaginationData
}

export default function Pagination({ pagination }: PaginationProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const navigateToPage = (page: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('page', page.toString())
    router.push(`/trips?${params.toString()}`)
  }

  const renderPageNumbers = () => {
    const pages = []
    const current = pagination.current_page
    const last = pagination.last_page

    // Show first page, last page, and pages around current page
    for (let i = 1; i <= last; i++) {
      if (i === 1 || i === last || (i >= current - 1 && i <= current + 1)) {
        pages.push(i)
      } else if (i === current - 2 || i === current + 2) {
        pages.push('...')
      }
    }

    // Remove consecutive ellipses
    const filteredPages = pages.filter((page, index, array) => {
      if (page === '...' && array[index - 1] === '...') {
        return false
      }
      return true
    })

    return filteredPages
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={() => navigateToPage(pagination.current_page - 1)}
          disabled={pagination.current_page === 1}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        {renderPageNumbers().map((page, index) =>
          page === '...' ? (
            <span key={`ellipsis-${index}`} className="px-2">
              ...
            </span>
          ) : (
            <Button
              key={page}
              variant={pagination.current_page === page ? 'default' : 'outline'}
              size="sm"
              onClick={() => navigateToPage(Number(page))}
              className={pagination.current_page === page ? 'bg-primary' : ''}
            >
              {page}
            </Button>
          ),
        )}

        <Button
          variant="outline"
          size="icon"
          onClick={() => navigateToPage(pagination.current_page + 1)}
          disabled={pagination.current_page === pagination.last_page}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <p className="text-sm text-gray-600">
        Page {pagination.current_page} of {pagination.last_page}
      </p>
    </div>
  )
}

// /components/trips/search-bar.tsx
'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface SearchBarProps {
  initialValue?: string
}

export default function SearchBar({ initialValue = '' }: SearchBarProps) {
  const [search, setSearch] = useState(initialValue)
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const params = new URLSearchParams(searchParams.toString())

    if (search.trim()) {
      params.set('search', search.trim())
    } else {
      params.delete('search')
    }

    router.push(`/trips?${params.toString()}`)
  }

  return (
    <form onSubmit={handleSubmit} className="relative max-w-md">
      <Input
        type="text"
        placeholder="Search travel packages..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="pl-4 pr-12 py-6 rounded-full border-2 focus-visible:ring-primary"
      />
      <Button
        type="submit"
        size="icon"
        className="absolute right-2 top-1/2 transform -translate-y-1/2 h-10 w-10 rounded-full bg-primary hover:bg-primary/90"
      >
        <Search className="h-5 w-5" />
      </Button>
    </form>
  )
}

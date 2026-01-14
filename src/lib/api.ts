// /lib/api.ts
import type { Trip, FilterOptions, PaginationData } from '@/lib/types/trips'

// Remove fetch and return mock data directly
export async function getTrips(
  filters: FilterOptions = {},
): Promise<{ data: Trip[]; pagination: PaginationData }> {
  // Return mock data directly - no fetch calls
  console.log('Using mock data for trips with filters:', filters)

  // Simulate a small delay
  await new Promise((resolve) => setTimeout(resolve, 100))

  // Get all mock trips
  const allTrips = getMockTrips()

  // Apply simple filtering based on search
  let filteredTrips = [...allTrips]

  if (filters.search) {
    const searchLower = filters.search.toLowerCase()
    filteredTrips = filteredTrips.filter(
      (trip) =>
        trip.title.toLowerCase().includes(searchLower) ||
        trip.description?.toLowerCase().includes(searchLower) ||
        trip.location.toLowerCase().includes(searchLower) ||
        trip.country.toLowerCase().includes(searchLower),
    )
  }

  // Apply price filter if present
  if (filters.price) {
    filteredTrips = filteredTrips.filter((trip) => trip.price <= filters.price!)
  }

  // Apply duration filter if present
  if (filters.duration) {
    const [min, max] = filters.duration.split('-').map(Number)
    if (max) {
      filteredTrips = filteredTrips.filter((trip) => trip.duration >= min && trip.duration <= max)
    } else {
      filteredTrips = filteredTrips.filter((trip) => trip.duration >= min)
    }
  }

  // Apply trip types filter if present
  if (filters.types && filters.types.length > 0) {
    filteredTrips = filteredTrips.filter((trip) =>
      filters.types!.some((type) => trip.tripTypes.includes(type)),
    )
  }

  // Apply sorting
  if (filters.orderby) {
    switch (filters.orderby) {
      case 'date':
        // Sort by start date (newest first) - simplified
        filteredTrips.sort((a, b) => b.id - a.id)
        break
      case 'price':
        filteredTrips.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        filteredTrips.sort((a, b) => b.price - a.price)
        break
      default:
        // Latest first (by ID)
        filteredTrips.sort((a, b) => b.id - a.id)
    }
  }

  // Simple pagination
  const page = filters.page || 1
  const perPage = 10
  const total = filteredTrips.length
  const lastPage = Math.ceil(total / perPage)
  const start = (page - 1) * perPage
  const end = start + perPage
  const paginatedTrips = filteredTrips.slice(start, end)

  // Build pagination links
  const links = []

  // Previous link
  if (page > 1) {
    links.push({
      url: `/trips?page=${page - 1}${filters.search ? `&search=${filters.search}` : ''}`,
      label: '« Previous',
      active: false,
    })
  }

  // Page number links (simplified - just show first few pages)
  const maxVisiblePages = 5
  let startPage = Math.max(1, page - Math.floor(maxVisiblePages / 2))
  const endPage = Math.min(lastPage, startPage + maxVisiblePages - 1)

  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1)
  }

  for (let i = startPage; i <= endPage; i++) {
    links.push({
      url: `/trips?page=${i}${filters.search ? `&search=${filters.search}` : ''}`,
      label: i.toString(),
      active: i === page,
    })
  }

  // Next link
  if (page < lastPage) {
    links.push({
      url: `/trips?page=${page + 1}${filters.search ? `&search=${filters.search}` : ''}`,
      label: 'Next »',
      active: false,
    })
  }

  return {
    data: paginatedTrips,
    pagination: {
      current_page: page,
      last_page: lastPage,
      per_page: perPage,
      total,
      links,
    },
  }
}

function getMockTrips(): Trip[] {
  return [
    {
      id: 140,
      title: '5 Star Cleopatra Mountain Farmhouse',
      description:
        'Escape to Cleopatra Mountain Farmhouse for 2 nights of culinary delights and country luxury in the s...',
      price: 5500,
      currency: 'ZAR',
      price_per_person: 'ZAR 5,500.00',
      location: 'Mpumalanga',
      country: 'South Africa',
      duration: 52,
      duration_unit: 'days',
      start_date: 'Jan 07, 2026',
      end_date: 'Feb 28, 2026',
      imageUrl:
        'https://www.Travel Port.com/storage/thumbnail/trips/5-star-cleopatra-mountain-farmhouse/2b6c1f76-decb-4cad-b151-2da6b7c8d813.jpg',
      imageAlt: '5 Star Cleopatra Mountain Farmhouse',
      tripTypes: ['Luxury', 'Food & Wine', 'Nature'],
      groupSize: { min: 2, max: 6 },
      slug: '5-star-cleopatra-mountain-farmhouse',
    },
    {
      id: 139,
      title: '3 day adventure safari including accommodation',
      description:
        '3-day sleepover Big 5 safari is a condensed adventure designed to maximize wildlife viewing for trav...',
      price: 21000,
      currency: 'ZAR',
      price_per_person: 'ZAR 21,000.00',
      location: 'Port Elizabeth',
      country: 'South Africa',
      duration: 43,
      duration_unit: 'days',
      start_date: 'Jan 01, 2026',
      end_date: 'Feb 13, 2026',
      imageUrl:
        'https://www.Travel Port.com/storage/thumbnail/trips/3-day-adventure-safari-including-acomodation/deb14097-f6fc-4eb4-99a2-235d9e2e76ee.jpeg',
      imageAlt: '3 day adventure safari including acomodation',
      tripTypes: ['Adventure', 'Wildlife', 'Safari'],
      groupSize: { min: 4, max: 12 },
      slug: '3-day-adventure-safari-including-accommodation',
    },
    {
      id: 138,
      title: 'Honeymoon at Mauricia Beachcomber',
      description:
        "Whether you're seeking relaxation on the beach, adventure, cultural exploration, or romantic moments...",
      price: 23870,
      currency: 'ZAR',
      price_per_person: 'ZAR 23,870.00',
      location: 'Mauritius',
      country: 'Mauritius',
      duration: 21,
      duration_unit: 'days',
      start_date: 'Jun 01, 2026',
      end_date: 'Jun 22, 2026',
      imageUrl:
        'https://www.Travel Port.com/storage/thumbnail/trips/honeymoon-at-mauricia-beachcomber/c8d03f24-f0cf-4463-9621-9c00d473d334.jpg',
      imageAlt: 'Honeymoon at Mauricia Beachcomber',
      tripTypes: ['Honeymoon', 'Beach Resort', 'Luxury'],
      groupSize: { min: 2, max: 2 },
      slug: 'honeymoon-at-mauricia-beachcomber',
    },
    {
      id: 137,
      title: '5 Days Historical Rwanda Tour',
      description:
        'This 5 Days Historical Rwanda Tour takes you to a good number of places. Following the 1994 Rwanda g...',
      price: 25600,
      currency: 'ZAR',
      price_per_person: 'ZAR 25,600.00',
      location: 'Kigali',
      country: 'Rwanda',
      duration: 151,
      duration_unit: 'days',
      start_date: 'Dec 01, 2025',
      end_date: 'May 01, 2026',
      imageUrl:
        'https://www.Travel Port.com/storage/thumbnail/trips/5-days-historical-rwanda-tour/7353c25e-aecc-401e-b3ea-4d8132b8624a.jpg',
      imageAlt: '5 Days Historical Rwanda Tour',
      tripTypes: ['History', 'Cultural', 'Educational'],
      groupSize: { min: 6, max: 20 },
      slug: '5-days-historical-rwanda-tour',
    },
    {
      id: 136,
      title: '4 Days Rwanda Gorilla Trekking Safari',
      description:
        'The 4 Days Rwanda Gorilla Trekking Safari starts in Kigali city and also ends within the same city w...',
      price: 25000,
      currency: 'ZAR',
      price_per_person: 'ZAR 25,000.00',
      location: 'Kigali',
      country: 'Rwanda',
      duration: 150,
      duration_unit: 'days',
      start_date: 'Dec 01, 2025',
      end_date: 'Apr 30, 2026',
      imageUrl:
        'https://www.Travel Port.com/storage/thumbnail/trips/4-days-rwanda-gorilla-trekking-safari/41b78d37-0d2b-419f-ae5f-d6334b2a2d7a.jpg',
      imageAlt: '4 Days Rwanda Gorilla Trekking Safari',
      tripTypes: ['Adventure', 'Wildlife', 'Safari'],
      groupSize: { min: 2, max: 8 },
      slug: '4-days-rwanda-gorilla-trekking-safari',
    },
    {
      id: 134,
      title: 'Bali',
      description:
        'Embark on a journey to Bali, the Island of the Gods, where stunning natural beauty meets deep spirit...',
      price: 12500,
      currency: 'ZAR',
      price_per_person: 'ZAR 12,500.00',
      location: 'Bali',
      country: 'Indonesia',
      duration: 6,
      duration_unit: 'days',
      start_date: 'Feb 12, 2026',
      end_date: 'Feb 18, 2026',
      imageUrl:
        'https://www.Travel Port.com/storage/thumbnail/trips/bali/8f3a65c5-7f12-461b-b0a3-2c14f766b39f.jpg',
      imageAlt: 'Bali',
      tripTypes: ['Cultural', 'Beach Resort', 'Adventure'],
      groupSize: { min: 2, max: 10 },
      slug: 'bali',
    },
    {
      id: 133,
      title: 'Egypt 4 Nights/5Days',
      description:
        'Uncover the timeless wonders of ancient Egypt with this unforgettable journey through Cairo and Alex...',
      price: 13000,
      currency: 'ZAR',
      price_per_person: 'ZAR 13,000.00',
      location: 'Cairo',
      country: 'Egypt',
      duration: 89,
      duration_unit: 'days',
      start_date: 'Jan 01, 2026',
      end_date: 'Mar 31, 2026',
      imageUrl:
        'https://www.Travel Port.com/storage/thumbnail/trips/egypt-4-nights5days/126bf1ef-39cf-4fb1-828e-693a44c033bc.jpg',
      imageAlt: 'Egypt 4 Nights/5Days',
      tripTypes: ['History', 'Cultural', 'Adventure'],
      groupSize: { min: 4, max: 15 },
      slug: 'egypt-4-nights-5days',
    },
    {
      id: 132,
      title: 'Tiger Canyon Private Game Reserve',
      description:
        "Escape the city and immerse yourself in the breathtaking beauty of the Karoo at Tiger Canyon's Tigre...",
      price: 17000,
      currency: 'ZAR',
      price_per_person: 'ZAR 17,000.00',
      location: 'The Karoo near the District of Philippolis in the Free State.',
      country: 'South Africa',
      duration: 80,
      duration_unit: 'days',
      start_date: 'Nov 18, 2025',
      end_date: 'Feb 06, 2026',
      imageUrl:
        'https://www.Travel Port.com/storage/thumbnail/trips/tiger-canyon-private-game-reserve/54facdad-bbec-4456-b0f3-7d1c169a4487.jpg',
      imageAlt: 'Tiger Canyon Private Game Reserve',
      tripTypes: ['Wildlife', 'Nature', 'Luxury'],
      groupSize: { min: 2, max: 6 },
      slug: 'tiger-canyon-private-game-reserve',
    },
    {
      id: 131,
      title: 'Garden Route Splendour 6 Days',
      description:
        'Explore the lovely towns and off-the-beaten-path villages in the Klein Karoo as you travel through b...',
      price: 22000,
      currency: 'ZAR',
      price_per_person: 'ZAR 22,000.00',
      location: 'Cape town',
      country: 'South Africa',
      duration: 5,
      duration_unit: 'days',
      start_date: 'Dec 01, 2025',
      end_date: 'Dec 06, 2025',
      imageUrl:
        'https://www.Travel Port.com/storage/thumbnail/trips/garden-route-splendour-6-days/fd091bae-4208-49f3-9758-c6048e05357d.jpg',
      imageAlt: 'Garden Route Splendour 6 Days',
      tripTypes: ['Nature', 'Road Trip', 'Scenic'],
      groupSize: { min: 2, max: 8 },
      slug: 'garden-route-splendour-6-days',
    },
    {
      id: 130,
      title: 'Discover the Hidden Gem of the Waterberg',
      description:
        "Just 3 hours from Johannesburg and 50 km from Vaalwater, the Waterberg is South Africa's best-kept s...",
      price: 14000,
      currency: 'ZAR',
      price_per_person: 'ZAR 14,000.00',
      location: 'Waterberg, Limpopo',
      country: 'South Africa',
      duration: 48,
      duration_unit: 'days',
      start_date: 'Nov 16, 2025',
      end_date: 'Jan 03, 2026',
      imageUrl:
        'https://www.Travel Port.com/storage/thumbnail/trips/discover-the-hidden-gem-of-the-waterberg/69da6c53-6578-4775-a2b1-582b32b43731.jpg',
      imageAlt: 'Discover the Hidden Gem of the Waterberg',
      tripTypes: ['Nature', 'Adventure', 'Wildlife'],
      groupSize: { min: 4, max: 12 },
      slug: 'discover-the-hidden-gem-of-the-waterberg',
    },
    // Add more trips to have at least 10
    {
      id: 129,
      title: 'Luxury Maldives Getaway',
      description:
        'Experience the ultimate luxury in the Maldives with overwater villas and private beaches...',
      price: 45000,
      currency: 'ZAR',
      price_per_person: 'ZAR 45,000.00',
      location: 'Malé',
      country: 'Maldives',
      duration: 7,
      duration_unit: 'days',
      start_date: 'Mar 01, 2026',
      end_date: 'Mar 08, 2026',
      imageUrl:
        'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800',
      imageAlt: 'Luxury Maldives Getaway',
      tripTypes: ['Luxury', 'Beach Resort', 'Honeymoon'],
      groupSize: { min: 2, max: 4 },
      slug: 'luxury-maldives-getaway',
    },
    {
      id: 128,
      title: 'Amazon Rainforest Adventure',
      description:
        'Explore the depths of the Amazon rainforest with expert guides and eco-friendly lodges...',
      price: 32000,
      currency: 'ZAR',
      price_per_person: 'ZAR 32,000.00',
      location: 'Manaus',
      country: 'Brazil',
      duration: 10,
      duration_unit: 'days',
      start_date: 'Jul 15, 2026',
      end_date: 'Jul 25, 2026',
      imageUrl:
        'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800',
      imageAlt: 'Amazon Rainforest Adventure',
      tripTypes: ['Adventure', 'Nature', 'Wildlife'],
      groupSize: { min: 6, max: 16 },
      slug: 'amazon-rainforest-adventure',
    },
  ]
}

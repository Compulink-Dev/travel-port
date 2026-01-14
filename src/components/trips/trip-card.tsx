// /components/trips/TripCard.tsx
import { Calendar, Clock, MapPin, Users } from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Trip } from '@/lib/types/trips'
import Image from 'next/image'
import { format } from 'date-fns'

interface TripCardProps {
  trip: Trip
}

export function TripCard({ trip }: TripCardProps) {
  const tripTypeColors = [
    'border-blue-500 text-blue-500 bg-blue-50',
    'border-green-500 text-green-500 bg-green-50',
    'border-purple-500 text-purple-500 bg-purple-50',
    'border-yellow-500 text-yellow-500 bg-yellow-50',
    'border-red-500 text-red-500 bg-red-50',
    'border-indigo-500 text-indigo-500 bg-indigo-50',
    'border-pink-500 text-pink-500 bg-pink-50',
  ]

  const getTripTypeColor = (typeName: string) => {
    const hash = Array.from(typeName).reduce((acc, char) => acc + char.charCodeAt(0), 0)
    return tripTypeColors[hash % tripTypeColors.length]
  }

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy')
    } catch {
      return dateString
    }
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 h-full">
      <div className="flex flex-col md:flex-row">
        {/* Image */}
        <div className="relative md:w-64 h-48 md:h-auto">
          <Image
            src={trip.imageUrl}
            alt={trip.imageAlt}
            fill
            className="object-cover hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, 256px"
          />
        </div>

        {/* Content */}
        <div className="flex-1">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-start">
              <h3 className="font-bold text-xl hover:text-primary transition-colors">
                <a href={`/trips/${trip.id}`}>{trip.title}</a>
              </h3>
            </div>

            <div className="flex items-center gap-2 text-gray-600 text-sm mt-2">
              <MapPin className="w-4 h-4 text-red-500" />
              <span>
                {trip.location}, {trip.country}
              </span>
            </div>
          </CardHeader>

          <CardContent className="pb-4">
            {/* Trip Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-500" />
                <div>
                  <p className="text-sm font-medium">Dates</p>
                  <p className="text-xs text-gray-600">
                    {formatDate(trip.start_date)} - {formatDate(trip.end_date)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-green-500" />
                <div>
                  <p className="text-sm font-medium">Duration</p>
                  <p className="text-xs text-gray-600">
                    {trip.duration} {trip.duration_unit}
                  </p>
                </div>
              </div>

              {trip.groupSize && (
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-purple-500" />
                  <div>
                    <p className="text-sm font-medium">Group Size</p>
                    <p className="text-xs text-gray-600">
                      {trip.groupSize.min}-{trip.groupSize.max} people
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Trip Types */}
            {trip.tripTypes && trip.tripTypes.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {trip.tripTypes.slice(0, 3).map((type, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className={`${getTripTypeColor(type)} text-xs font-medium px-3 py-1`}
                  >
                    {type}
                  </Badge>
                ))}
                {trip.tripTypes.length > 3 && (
                  <span className="text-gray-500 text-sm">+{trip.tripTypes.length - 3} more</span>
                )}
              </div>
            )}

            {/* Description */}
            {trip.description && (
              <p className="text-gray-600 text-sm line-clamp-2 mb-4">{trip.description}</p>
            )}
          </CardContent>

          <CardFooter className="pt-4 border-t">
            <div className="flex justify-between items-center w-full">
              <div>
                <p className="text-2xl font-bold text-primary">
                  {trip.currency} {trip.price.toLocaleString()}
                </p>
                <p className="text-gray-500 text-sm">Per Person</p>
              </div>
              <Button asChild className="bg-primary hover:bg-primary/90 text-white font-semibold">
                <a href={`/trips/${trip.id}`}>View Details</a>
              </Button>
            </div>
          </CardFooter>
        </div>
      </div>
    </Card>
  )
}

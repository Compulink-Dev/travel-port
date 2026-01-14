// /components/accommodation/PropertyTypes.tsx
import React from 'react'
import { Building, Home, Castle, Tent, Hotel, Warehouse, Ship, Mountain } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const propertyTypes = [
  {
    id: 1,
    name: 'Hotels',
    icon: Hotel,
    count: 245,
    description: 'Luxury & budget hotels with amenities',
  },
  {
    id: 2,
    name: 'Apartments',
    icon: Building,
    count: 189,
    description: 'Fully furnished apartments',
  },
  {
    id: 3,
    name: 'Guest Houses',
    icon: Home,
    count: 156,
    description: 'Cozy & homely stays',
  },
  {
    id: 4,
    name: 'Villas',
    icon: Castle,
    count: 89,
    description: 'Private luxury villas',
  },
  {
    id: 5,
    name: 'Lodges',
    icon: Tent,
    count: 67,
    description: 'Nature & safari lodges',
  },
  {
    id: 6,
    name: 'Hostels',
    icon: Warehouse,
    count: 123,
    description: 'Budget-friendly dorms',
  },
  {
    id: 7,
    name: 'Resorts',
    icon: Ship,
    count: 45,
    description: 'All-inclusive resorts',
  },
  {
    id: 8,
    name: 'Cabins',
    icon: Mountain,
    count: 78,
    description: 'Mountain & forest cabins',
  },
]

export default function PropertyTypes() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">Browse by Property Type</h2>
        <p className="text-gray-600 text-lg">
          Find the perfect accommodation that matches your style
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {propertyTypes.map((type) => {
          const Icon = type.icon
          return (
            <Card
              key={type.id}
              className="text-center p-6 hover:shadow-lg hover:border-primary transition-all duration-300 cursor-pointer group"
            >
              <CardContent className="p-0">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>

                  <h3 className="font-bold text-lg mb-2">{type.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{type.description}</p>

                  <div className="mt-2">
                    <span className="text-primary font-semibold">{type.count}</span>
                    <span className="text-gray-500 text-sm ml-1">properties</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="mt-10 p-6 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Need help choosing?</h3>
            <p className="text-gray-600">
              Our travel experts can help you find the perfect accommodation
            </p>
          </div>
          <button className="mt-4 md:mt-0 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors">
            Contact Our Experts
          </button>
        </div>
      </div>
    </div>
  )
}

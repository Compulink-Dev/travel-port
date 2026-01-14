// collections/Vehicles.ts
import type { CollectionConfig } from 'payload'

export const Vehicles: CollectionConfig = {
  slug: 'vehicles',
  admin: {
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'type',
      type: 'select',
      options: ['Car', 'SUV', 'Van', 'Bus', 'Truck', 'Minivan'],
    },
    {
      name: 'brand',
      type: 'text',
    },
    {
      name: 'model',
      type: 'text',
    },
    {
      name: 'year',
      type: 'number',
    },
    {
      name: 'fuelType',
      type: 'select',
      options: ['Petrol', 'Diesel', 'Electric', 'Hybrid'],
    },
    {
      name: 'seatingCapacity',
      type: 'number',
    },
    {
      name: 'pricePerDay',
      type: 'number',
      required: true,
    },
    {
      name: 'features',
      type: 'array',
      fields: [
        {
          name: 'feature',
          type: 'text',
        },
      ],
    },
    {
      name: 'images',
      type: 'array',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
    {
      name: 'available',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}

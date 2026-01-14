// collections/Flights.ts
import type { CollectionConfig } from 'payload'

export const Flights: CollectionConfig = {
  slug: 'flights',
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'origin',
      type: 'text',
      required: true,
    },
    {
      name: 'destination',
      type: 'text',
      required: true,
    },
    {
      name: 'airline',
      type: 'text',
    },
    {
      name: 'price',
      type: 'number',
      required: true,
    },
    {
      name: 'departureDate',
      type: 'date',
      required: true,
    },
    {
      name: 'returnDate',
      type: 'date',
    },
    {
      name: 'flightClass',
      type: 'select',
      options: ['Economy', 'Premium Economy', 'Business', 'First'],
    },
    {
      name: 'description',
      type: 'richText',
    },
  ],
}

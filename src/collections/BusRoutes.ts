// collections/BusRoutes.ts
import type { CollectionConfig } from 'payload'

export const BusRoutes: CollectionConfig = {
  slug: 'bus-routes',
  admin: {
    useAsTitle: 'routeName',
  },
  fields: [
    {
      name: 'routeName',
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
      name: 'operator',
      type: 'text',
    },
    {
      name: 'duration',
      type: 'text',
    },
    {
      name: 'price',
      type: 'number',
      required: true,
    },
    {
      name: 'departureTimes',
      type: 'array',
      fields: [
        {
          name: 'time',
          type: 'text',
        },
      ],
    },
    {
      name: 'busType',
      type: 'select',
      options: ['Standard', 'Luxury', 'Sleeper', 'Executive'],
    },
  ],
}

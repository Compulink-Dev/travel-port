// collections/Trips.ts (Travel Packages)
import type { CollectionConfig } from 'payload'

export const Trips: CollectionConfig = {
  slug: 'trips',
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
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'description',
      type: 'richText',
    },
    {
      name: 'duration',
      type: 'number',
      label: 'Duration (days)',
    },
    {
      name: 'price',
      type: 'number',
      required: true,
    },
    {
      name: 'inclusions',
      type: 'array',
      fields: [
        {
          name: 'item',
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
      name: 'destination',
      type: 'text',
    },
    {
      name: 'category',
      type: 'select',
      options: ['Safari', 'Beach', 'Cultural', 'Adventure', 'Luxury'],
    },
  ],
}

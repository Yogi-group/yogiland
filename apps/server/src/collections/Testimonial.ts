import type { CollectionConfig } from 'payload'

export const Testimonial: CollectionConfig = {
  slug: 'testimonail',
  access: {
    read: () => true,
  },

  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'testimonial',
      type: 'textarea',
    },
    {
      name: 'desgination',
      type: 'text',
    },
    {
      name: 'rating',
      type: 'number',
      min: 0,
      max: 5,
    },
  ],
}

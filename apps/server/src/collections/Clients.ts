import type { CollectionConfig } from 'payload'

export const Clients: CollectionConfig = {
  slug: 'clients',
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
      name: 'rating',
      type: 'number',
      min: 0,
      max: 5,
    },
  ],
}

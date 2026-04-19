import { GlobalConfig } from 'payload'

export const AboutUsPage: GlobalConfig = {
  slug: 'about-us-page',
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
      name: 'title',
      type: 'text',
    },
    {
      name: 'description',
      type: 'text',
    },
    {
      name: 'points',
      type: 'array',
      fields: [{ name: 'point', type: 'text' }],
    },
    {
      name: 'signature',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'ceo',
      type: 'text',
    },
  ],
}

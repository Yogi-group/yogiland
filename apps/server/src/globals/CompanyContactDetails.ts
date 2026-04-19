import type { GlobalConfig } from 'payload'

export const CompanyContactUsDetails: GlobalConfig = {
  slug: 'company-details',
  access: {
    read: () => true,
  },

  fields: [
    {
      name: 'heading',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'officeHourDays',
      type: 'text',
    },
    {
      name: 'officeHourTime',
      type: 'text',
    },
    {
      name: 'address',
      type: 'array',
      fields: [
        {
          name: 'location',
          type: 'text',
        },
      ],
    },
    {
      name: 'phone',
      type: 'array',
      fields: [
        {
          name: 'number',
          type: 'text',
        },
      ],
    },
    { name: 'email', type: 'text' },
    { name: 'footerTitle', type: 'text' },
    { name: 'footerDescription', type: 'text' },
    { name: 'footerLogo', type: 'upload', relationTo: 'media' },
    { name: 'instagram', type: 'text' },
    { name: 'facebook', type: 'text' },
    { name: 'twitter', type: 'text' },
    { name: 'tiktok', type: 'text' },
    { name: 'linkedin', type: 'text' },
    {
      name: 'accociation',
      type: 'array',
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'name', type: 'text' },
      ],
    },
  ],
}

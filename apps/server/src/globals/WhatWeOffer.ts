import type { GlobalConfig } from 'payload'

export const WhatWeOffer: GlobalConfig = {
  slug: 'what-we-offer',
  access: {
    read: () => true,
  },

  fields: [
    {
      name: 'topSectionImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'topSectionSubheading',
      type: 'textarea',
    },
    {
      name: 'topSectionDescription',
      type: 'richText',
    },
    {
      name: 'midSectionImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'midSecionSubheading',
      type: 'textarea',
    },
    {
      name: 'midSecionDescription',
      type: 'richText',
    },
    {
      name: 'botSectionImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'botSectionSubheading',
      type: 'textarea',
    },
    {
      name: 'botSectionDescription',
      type: 'richText',
    },
  ],
}

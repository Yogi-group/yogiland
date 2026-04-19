import { lexicalEditor } from '@payloadcms/richtext-lexical'
import type { CollectionConfig } from 'payload'

export const Services: CollectionConfig = {
  slug: 'services',
  access: {
    read: () => true,
  },

  fields: [
    {
      name: 'image',
      label: 'Card Image',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'serviceName',
      type: 'text',
    },
    {
      name: 'expert',
      label: 'Excerpt',
      type: 'textarea',
    },
    // {
    //   name: 'description',
    //   type: 'richText',
    // },
    {
      name: 'slug',
      type: 'text',
    },
    {
      name: 'metaData',
      type: 'textarea',
    },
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
      editor: lexicalEditor({}),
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
    {
      name: 'testimonial',
      type: 'array',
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
    },
    {
      name: 'faq',
      type: 'array',
      fields: [
        {
          name: 'question',
          type: 'text',
        },
        {
          name: 'answer',
          type: 'text',
        },
      ],
    },
  ],
}

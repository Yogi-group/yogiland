import { GlobalConfig } from 'payload'

export const LandingPage: GlobalConfig = {
  slug: 'landingpage',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'heroTitle1',
      label: 'Hero TItle',
      type: 'richText',
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'heroDescription',
      type: 'text',
    },
    {
      name: 'serviceDescription',
      type: 'text',
    },
    {
      name: 'aboutUsDescription',
      type: 'text',
    },
    {
      name: 'aboutUsImageLeftTop',
      type: 'upload',
      relationTo: 'media',
      label: 'About Us Image',
    },
    {
      name: 'heroCallUsNumber',
      type: 'text',
    },
    {
      name: 'heroLocation',
      type: 'text',
    },
    // {
    //   name: 'aboutUsImageLeftBottom',
    //   type: 'upload',
    //   relationTo: 'media',
    // },
    // {
    //   name: 'aboutUsImageRight',
    //   type: 'upload',
    //   relationTo: 'media',
    // },
    {
      name: 'whyChooseUsDescription',
      type: 'text',
    },
    {
      name: 'ourSkill',
      type: 'array',
      fields: [
        {
          name: 'skill',
          type: 'text',
        },
        {
          name: 'percent',
          type: 'number',
        },
      ],
    },
    {
      name: 'WhyChooseUsImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'ourMissonDescription',
      type: 'text',
    },
    {
      name: 'ourMissonTitle',
      type: 'text',
    },
    {
      name: 'ourMissonPoints',
      type: 'array',
      fields: [
        {
          name: 'point',
          type: 'text',
        },
      ],
    },
    {
      name: 'ourVisionDescription',
      type: 'text',
    },
    {
      name: 'ourVisionTitle',
      type: 'text',
    },
    {
      name: 'ourVsionPoints',
      label: 'Our Vision Points',
      type: 'array',
      fields: [
        {
          name: 'point',
          type: 'text',
        },
      ],
    },
    {
      name: 'customerDetailTitle',
      label: 'Title1',
      type: 'text',
    },
    {
      name: 'customerDetailDescription',
      label: 'Description1',
      type: 'text',
    },
    {
      name: 'clientDetailTitle',
      label: 'Title2',
      type: 'text',
    },
    {
      name: 'clientDetailDescription',
      label: 'Description2',
      type: 'text',
    },

    {
      name: 'custome',
      label: 'Customer',
      type: 'number',
    },
    {
      name: 'projectCompleted',
      type: 'number',
    },
  ],
}

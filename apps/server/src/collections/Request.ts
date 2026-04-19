import type { CollectionConfig } from 'payload'

export const Request: CollectionConfig = {
  slug: 'request',
  access: {
    read: () => true,
    create: () => true,
  },
  hooks: {
    afterChange: [
      ({ doc, operation, req }) => {
        if (operation === 'create') {
          req.payload.sendEmail({
            to: process.env.MailReceiverEmail,
            from: 'Test@gmail.com',
            subject: 'You have New Appointment!',
            html: `<p> ${doc.message}</p>
            <p>From: ${doc.firstName} ${doc.lastName} </p>
                    <p>Email:${doc.email}</p>
                    <p>Phone:${doc.phone}</p>
                   
            `,
          })
        }
      },
    ],
  },

  fields: [
    {
      name: 'firstName',
      type: 'text',
    },
    {
      name: 'lastName',
      type: 'text',
    },
    {
      name: 'email',
      type: 'email',
    },
    {
      name: 'phone',
      type: 'text',
    },
    {
      name: 'message',
      type: 'textarea',
    },
  ],
}

import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'mailchimpConfig',
  title: 'Mailchimp Config',
  type: 'object',
  fields: [
    defineField({
      name: 'apiKey',
      title: 'API Key',
      type: 'string',
    }),
    defineField({
      name: 'listId',
      title: 'List ID',
      type: 'string',
    }),
    defineField({
      name: 'dataCenter',
      title: 'Data Center',
      type: 'string',
    }),
  ]
})
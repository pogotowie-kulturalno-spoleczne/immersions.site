import { defineType, defineField } from 'sanity';

export default defineType({
  title: 'Social media links',
  name: 'socialMediaLinks',
  type: 'object',
  /*options: {
    collapsible: true,
    collapsed: true,
  },*/
  fields: [
    defineField({
      name: 'soundcloudUrl',
      title: 'Soundcloud URL',
      type: 'url',
    }),
    defineField({
      name: 'instagramUrl',
      title: 'Instgram URL',
      type: 'url',
    }),
    defineField({
      name: 'youtubeUrl',
      title: 'YouTube URL',
      type: 'url',
    }),
    defineField({
      name: 'facebookUrl',
      title: 'Facebook URL',
      type: 'url',
    })
  ],
})
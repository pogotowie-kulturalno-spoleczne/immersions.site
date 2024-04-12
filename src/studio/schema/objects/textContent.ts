import { defineType } from 'sanity'
import { baseFields } from './blockContent'

export default defineType({
  name: 'textContent',
  title: 'Content',
  type: 'array',
  of: [
    baseFields({ includeLists: false })
  ]
})
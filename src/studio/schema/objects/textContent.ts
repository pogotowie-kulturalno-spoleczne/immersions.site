import { defineType } from 'sanity'
import { baseField } from './blockContent'

export default defineType({
  name: 'textContent',
  title: 'Content',
  type: 'array',
  of: [
    baseField({ includeLists: false })
  ]
})
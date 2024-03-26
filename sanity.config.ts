/**
 * This configuration is used to for the Sanity Studio that’s mounted on the `/app/studio/[[...index]]/page.tsx` route
 */

import { visionTool } from '@sanity/vision'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { apiVersion, dataset, projectId } from './studio/env'
import { media } from 'sanity-plugin-media'
import { schemaTypes } from './studio/schema'
import { structureConfig } from './studio/structure'
import LogoIcon from './studio/components/LogoIcon'

const singletonTypes = new Set(['settings', 'frontPage', 'activityPage', 'eventPage', 'partnerPage', 'recordingPage'])
const singletonActions = new Set(['publish', 'discardChanges', 'restore'])

const plugins = [
  structureTool(structureConfig),
  media(),
]

if (process.env.NODE_ENV === 'development') {
  plugins.push(visionTool({defaultApiVersion: apiVersion}))
}

export default defineConfig({
  name: 'immersions',
  title: 'IMMERSIONS',
  icon: LogoIcon,
  basePath: '/studio',
  projectId,
  dataset,
  plugins,
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
  document: {
    // For singleton types, filter out actions that are not explicitly included
    // in the `singletonActions` list defined above
    actions: (input, context) =>
      singletonTypes.has(context.schemaType)
        ? input.filter(({ action }) => action && singletonActions.has(action))
        : input,
  },
})

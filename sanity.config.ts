import { visionTool } from '@sanity/vision'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { apiVersion, dataset, projectId } from './src/studio/env'
import { media } from 'sanity-plugin-media'
import { schemaTypes } from './src/studio/schema'
import { structureConfig } from './src/studio/structure'
import LogoIcon from './src/studio/components/LogoIcon'
import { defaultTitle } from '@/constants'
import { singletonActions, singletonTypes } from '@/studio/structure/constants'

const plugins = [
  structureTool(structureConfig),
  media(),
]

if (process.env.NODE_ENV === 'development') {
  plugins.push(visionTool({defaultApiVersion: apiVersion}))
}

export default defineConfig({
  name: defaultTitle.toLowerCase(),
  title: defaultTitle.toUpperCase(),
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
    actions: (input, context) =>
      singletonTypes.has(context.schemaType)
        ? input.filter(({ action }) => action && singletonActions.has(action))
        : input,
  },
})

import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes, singletonTypes } from './schemas'
import { structure } from './structure'
import { projectId, dataset } from './env'

export default defineConfig({
  name: 'default',
  title: 'TMHiZK – panel redakcyjny',
  projectId,
  dataset,
  plugins: [
    structureTool({ structure }),
    // Developer-only query tool: hidden from editors in the deployed Studio
    ...(process.env.NODE_ENV === 'development' ? [visionTool({ defaultApiVersion: '2025-01-01' })] : []),
  ],
  schema: {
    types: schemaTypes,
    // Singletons cannot be created from the "new document" menu
    templates: (templates) => templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
  document: {
    actions: (input, context) =>
      singletonTypes.has(context.schemaType)
        ? input.filter(
            ({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action),
          )
        : input,
  },
})

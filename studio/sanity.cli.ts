import { defineCliConfig } from 'sanity/cli'
import { projectId, dataset } from './env'

export default defineCliConfig({
  api: { projectId, dataset },
  // TODO: choose final hostname → https://<studioHost>.sanity.studio
  studioHost: 'tmhizk',
  typegen: {
    path: '../web/src/**/*.{ts,tsx}',
    schema: './schema.json',
    generates: '../web/src/sanity/types.ts',
  },
})

import { defineCliConfig } from 'sanity/cli'
import { projectId, dataset } from './env'

export default defineCliConfig({
  api: { projectId, dataset },
  // TODO: choose final hostname → https://<studioHost>.sanity.studio
  studioHost: 'tmhizk',
  deployment: { appId: 'kdag43j6j01k11jsyeqs0gnt' },
  typegen: {
    path: '../web/src/**/*.{ts,tsx}',
    schema: './schema.json',
    generates: '../web/src/sanity/types.ts',
  },
})

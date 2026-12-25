import { bindings, defineConfig } from 'cf/config'
import * as entrypoint from './src/index.ts' with { type: 'cf-worker' }

export default defineConfig({
  worker: {
    name: 'backend',
    compatibilityDate: '2026-12-08',
    entrypoint,
    env: {
      DB: bindings.d1({
        id: 'adb7f22d-0a49-4d02-9690-cab1695a5e81',
        name: 'finly-db',
      }),
    }
  }
})

import { initQueue } from 'nitro-queue'
import { defineNitroConfig } from 'nitro/config'

export default defineNitroConfig({
  modules: [initQueue()],
  cloudflare: {
    deployConfig: true,
    nodeCompat: false,
    wrangler: {
      name: 'hi',
    },
  },
})

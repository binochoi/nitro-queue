import { initQueue } from 'nitro-queue'
import { defineNitroConfig } from 'nitro/config'

export default defineNitroConfig({
  modules: [initQueue()],
})

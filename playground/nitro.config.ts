import queue from 'nitro-queue'
import { defineNitroConfig } from 'nitro/config'

export default defineNitroConfig({
  modules: [queue()],
  compatibilityDate: '2026-02-05',
  preset: 'cloudflare_module',
  serverDir: './src',
  cloudflare: {
    deployConfig: true,
    nodeCompat: false,
    wrangler: {
      name: 'nitro-cloudflare-queue-example',
      queues: {
        producers: [
          {
            binding: 'mockQueue',
            queue: 'nitro-queue-mock',
          },
        ],
        consumers: [
          {
            queue: 'nitro-queue-mock',
            max_batch_size: 100,
            max_batch_timeout: 60,
            max_retries: 100,
            max_concurrency: 1,
          },
        ],
      },
    },
  },
  experimental: {
    tasks: true,
    tsconfigPaths: true,
  },
})

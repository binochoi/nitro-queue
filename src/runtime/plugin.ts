import type { Message } from '@cloudflare/workers-types'
import { handlers } from '#nitro-queue-handlers'

import { definePlugin } from 'nitro'

export default definePlugin((nitroApp) => {
  nitroApp.hooks.hook('cloudflare:queue', async (queue) => {
    for (const message of queue.batch.messages as unknown as Message[]) {
      if (typeof message.body !== 'object' || message.body === null)
        continue
      if ('type' in message.body && typeof message.body.type === 'string') {
        const body = message.body as { type: string, payload: unknown }
        const handler = handlers[body.type as keyof typeof handlers]

        if (!handler) {
          throw new Error(`Unknown queue type: ${body.type}`)
        }

        await handler.endpoint.run(body.payload as Message<typeof handler.$payload>, { queue, message })
      }
    }
  })
})

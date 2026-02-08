import type { QueueMessageBody } from '.nitro/types/nitro-queue'
import { defineEventHandler } from 'nitro/h3'

export default defineEventHandler((e) => {
  e.runtime?.cloudflare?.env.mockQueue.send({
    type: 'test',
    payload: {
      sival: 'sex',
    },
  })
  return { message: 'Hello from Nitro v3!' }
})

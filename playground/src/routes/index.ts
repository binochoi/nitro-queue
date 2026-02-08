import { defineEventHandler } from "nitro/h3"
import type { QueueMessageBody } from '.nitro/server/queue'

export default defineEventHandler((e) => {
  e.runtime?.cloudflare?.env.mockQueue.send({
    type: 'test',
    payload: {
      sival: 'sex',
    }
  })
  return { message: 'Hello from Nitro v3!' }
})

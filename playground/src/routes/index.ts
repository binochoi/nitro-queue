import { defineEventHandler } from 'nitro/h3'

export default defineEventHandler((e) => {
  e.runtime?.cloudflare?.env.mockQueue.send({
    type: 'test',
    payload: {
      sex: 'female',
    },
  })
  return { message: 'Hello from Nitro v3!' }
})

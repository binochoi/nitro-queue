import { defineQueue } from 'nitro-queue'

export default defineQueue<{ userId: string }>({
  run(payload, queue) {
    console.log('Removing user:', payload)
  },
})

import { defineQueue } from 'nitro-queue'

export default defineQueue<{
  sival: 'sex'
}>({
  run(message, queue) {

  },
})

import { defineQueue } from 'nitro-queue'

export default defineQueue<{
  sex: 'male' | 'female'
}>({
  run(message, queue) {

  },
})

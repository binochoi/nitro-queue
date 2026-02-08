import { defineQueue } from 'nitro-queue'
// import a from 'src/queues/test'

export default defineQueue<{ userId: string }>({
  run(payload, queue) {
    // console.log('Removing user:', a)
  },
})

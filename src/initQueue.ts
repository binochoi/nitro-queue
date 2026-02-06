import type { NitroModule } from 'nitro/types'
import { join } from 'pathe'
import { scanQueues } from './scanner'
import { generateQueueTypes } from './typeGenerator'

export function initQueue(): NitroModule {
  return {
    name: 'nitro-queue',
    setup(nitro) {
      // serverDir이 false인 경우 rootDir 사용
      const serverDir = nitro.options.serverDir || nitro.options.rootDir
      const queuesDir = join(serverDir, 'queues')
      const outputPath = join(nitro.options.rootDir, 'node_modules/.nitro/server/queue.d.ts')

      // 타입 생성 함수
      async function generateTypes() {
        const queues = await scanQueues(queuesDir)
        await generateQueueTypes(queues, outputPath, queuesDir)
      }

      // build:before 훅 (prepare, build 시 실행)
      nitro.hooks.hook('build:before', generateTypes)
    },
  }
}

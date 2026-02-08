import type { NitroModule } from 'nitro/types'
import { join } from 'pathe'
import { scanQueues } from './utils/scanner'
import { generateQueueTypes } from './utils/typeGenerator'

export function initQueue(): NitroModule {
  return {
    name: 'nitro-queue',
    async setup(nitro) {
      // serverDir이 false인 경우 rootDir 사용
      const serverDir = nitro.options.serverDir || nitro.options.rootDir
      const queuesDir = join(serverDir, 'queues')
      const outputPath = join(nitro.options.rootDir, 'node_modules/.nitro/types/nitro-queue.d.ts')

      // 타입 생성 함수
      async function generateTypes() {
        const queues = await scanQueues(queuesDir)
        await generateQueueTypes(queues, outputPath, queuesDir)
      }

      // virtual plugin 생성 함수
      async function generateVirtualPlugin() {
        const queues = await scanQueues(queuesDir)

        // import 문 생성
        const imports: string[] = [
          `import { definePlugin } from 'nitro'`,
          `import { processQueueBatch } from 'nitro-queue/runtime'`,
        ]
        const handlerEntries: string[] = []

        queues.forEach((queue, index) => {
          const varName = `handler${index}`
          imports.push(`import ${varName} from '${queue.filePath}'`)
          handlerEntries.push(`  '${queue.name}': ${varName}`)
        })

        return `${imports.join('\n')}

const handlers = {
${handlerEntries.join(',\n')}
}

export default definePlugin((nitroApp) => {
  nitroApp.hooks.hook('cloudflare:queue', (queue) => processQueueBatch(handlers, queue))
})
`
      }

      // build:before 훅 (prepare, build 시 실행)
      nitro.hooks.hook('build:before', generateTypes)

      // virtual plugin 등록
      const virtualPlugin = await generateVirtualPlugin()
      nitro.options.virtual['#internal/nitro-queue-plugin'] = virtualPlugin
      nitro.options.plugins.push('#internal/nitro-queue-plugin')
    },
  }
}

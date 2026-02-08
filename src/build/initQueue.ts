import type { NitroModule } from 'nitro/types'
import { fileURLToPath } from 'node:url'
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
      const outputPath = join(nitro.options.rootDir, 'node_modules/.nitro/server/nitro-queue.d.ts')

      // 타입 생성 함수
      async function generateTypes() {
        const queues = await scanQueues(queuesDir)
        await generateQueueTypes(queues, outputPath, queuesDir)
      }

      // virtual 모듈 생성 함수
      async function generateVirtualHandlers() {
        const queues = await scanQueues(queuesDir)

        // import 문 생성
        const imports: string[] = []
        const handlerEntries: string[] = []

        queues.forEach((queue, index) => {
          const varName = `handler${index}`
          imports.push(`import ${varName} from '${queue.filePath}'`)
          handlerEntries.push(`  '${queue.name}': ${varName}`)
        })

        return `${imports.join('\n')}

export const handlers = {
${handlerEntries.join(',\n')}
}`
      }

      // build:before 훅 (prepare, build 시 실행)
      nitro.hooks.hook('build:before', generateTypes)

      // virtual 모듈 등록
      const virtualContent = await generateVirtualHandlers()
      nitro.options.virtual['#queue-handlers'] = virtualContent

      // 런타임 플러그인 등록
      nitro.options.plugins.push(fileURLToPath(new URL('./runtime/plugin', import.meta.url)))
    },
  }
}

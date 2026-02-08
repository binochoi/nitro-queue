import type { NitroModule } from 'nitro/types'
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'pathe'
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

      // handlers 파일 생성 함수
      async function generateHandlersFile() {
        const queues = await scanQueues(queuesDir)

        // import 문 생성
        const imports: string[] = []
        const handlerEntries: string[] = []

        queues.forEach((queue, index) => {
          const varName = `handler${index}`
          imports.push(`import ${varName} from '${queue.filePath}'`)
          handlerEntries.push(`  '${queue.name}': ${varName}`)
        })

        const content = `${imports.join('\n')}

export const handlers = {
${handlerEntries.join(',\n')}
}`

        // .nitro/server/nitro-queue-handlers.js에 실제 파일 생성
        const handlersPath = join(nitro.options.rootDir, 'node_modules/.nitro/server/nitro-queue-handlers.js')
        await mkdir(dirname(handlersPath), { recursive: true })
        await writeFile(handlersPath, content)

        return handlersPath
      }

      // build:before 훅 (prepare, build 시 실행)
      nitro.hooks.hook('build:before', generateTypes)

      // handlers 파일 생성 및 alias 등록
      const handlersPath = await generateHandlersFile()
      nitro.options.alias['#nitro-queue-handlers'] = handlersPath

      // 런타임 플러그인 등록 (src/runtime/plugin.ts를 Nitro가 직접 번들링)
      const packageRoot = fileURLToPath(new URL('..', import.meta.url))
      nitro.options.plugins.push(join(packageRoot, 'src/runtime/plugin.ts'))
    },
  }
}

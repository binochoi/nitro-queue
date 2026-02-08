import type { QueueFile } from './scanner'
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, relative } from 'pathe'

/**
 * message의 payload 타입 파일 생성
 */
export async function generateQueueTypes(
  queues: QueueFile[],
  outputPath: string,
  queuesDir: string,
): Promise<void> {
  // 출력 디렉토리 생성
  await mkdir(dirname(outputPath), { recursive: true })

  // 타입 파일 내용 생성
  const content = generateTypeContent(queues, outputPath, queuesDir)
  await writeFile(outputPath, content, 'utf-8')
}

function generateTypeContent(
  queues: QueueFile[],
  outputPath: string,
  _queuesDir: string,
): string {
  const outputDir = dirname(outputPath)

  const lines: string[] = [
    'type QueueMessageBody = ',
  ]

  for (const queue of queues) {
    // outputPath에서 queue 파일까지의 상대 경로 계산
    const relativePath = relative(outputDir, queue.filePath)
      .replace(/\.ts$/, '') // 확장자 제거

    lines.push(` | { type: '${queue.name}', payload: typeof import('${relativePath}').default.$payload }`)
  }
  lines.push('export type { QueueMessageBody }')
  lines.push('')

  return lines.join('\n')
}

import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, relative } from 'pathe'
import type { QueueFile } from './scanner'

/**
 * QueueEndpointApi 인터페이스를 포함한 타입 파일 생성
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
  queuesDir: string,
): string {
  const outputDir = dirname(outputPath)

  const lines: string[] = [
    '// 이 파일은 자동 생성됩니다. 직접 수정하지 마세요.',
    '// This file is auto-generated. Do not edit manually.',
    '',
    'interface QueueEndpointApi {',
  ]

  for (const queue of queues) {
    // outputPath에서 queue 파일까지의 상대 경로 계산
    const relativePath = relative(outputDir, queue.filePath)
      .replace(/\.ts$/, '') // 확장자 제거

    lines.push(`  '${queue.name}': typeof import('${relativePath}').default`)
  }

  lines.push('}')
  lines.push('')
  lines.push('export { QueueEndpointApi }')
  lines.push('')

  return lines.join('\n')
}

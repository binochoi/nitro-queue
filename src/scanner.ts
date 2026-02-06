import { readdir, stat } from 'node:fs/promises'
import { join, relative } from 'pathe'

export interface QueueFile {
  name: string // 'test', 'user:remove', 'user:profile:update'
  filePath: string // 절대 경로
}

/**
 * queues 폴더를 재귀적으로 스캔하여 queue 파일 목록 반환
 */
export async function scanQueues(queuesDir: string): Promise<QueueFile[]> {
  const queues: QueueFile[] = []

  try {
    await stat(queuesDir)
  }
  catch {
    // queues 폴더가 없으면 빈 배열 반환
    return queues
  }

  await scanDirectory(queuesDir, queuesDir, queues)
  return queues
}

async function scanDirectory(
  baseDir: string,
  currentDir: string,
  queues: QueueFile[],
): Promise<void> {
  const entries = await readdir(currentDir, { withFileTypes: true })

  for (const entry of entries) {
    const fullPath = join(currentDir, entry.name)

    if (entry.isDirectory()) {
      await scanDirectory(baseDir, fullPath, queues)
    }
    else if (entry.isFile() && entry.name.endsWith('.ts')) {
      // 파일 경로를 queue 이름으로 변환
      const relativePath = relative(baseDir, fullPath)
      // .ts 확장자 제거하고 / 를 : 로 변환
      const name = relativePath
        .replace(/\.ts$/, '')
        .replace(/\//g, ':')

      queues.push({ name, filePath: fullPath })
    }
  }
}

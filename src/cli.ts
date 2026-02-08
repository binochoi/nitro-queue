#!/usr/bin/env node
/* eslint-disable node/prefer-global/process */
import { readFileSync } from 'node:fs'
import { replaceInFileSync } from 'replace-in-file'

const args = process.argv.slice(2)
const command = args[0]

if (command === 'types') {
  const targetFile = args[1]

  if (!targetFile) {
    console.error('Usage: nitro-queue types <filename>')
    process.exit(1)
  }

  // 파일 존재 확인
  try {
    readFileSync(targetFile)
  }
  catch {
    console.error(`File not found: ${targetFile}`)
    process.exit(1)
  }

  // import 추가
  replaceInFileSync({
    files: targetFile,
    from: /^/,
    to: `import type { QueueMessageBody } from './node_modules/.nitro/types/nitro-queue'\n`,
  })

  // Queue 제네릭 교체
  replaceInFileSync({
    files: targetFile,
    from: /: Queue;/g,
    to: ': Queue<QueueMessageBody>;',
  })

  console.log(`Patched: ${targetFile}`)
}

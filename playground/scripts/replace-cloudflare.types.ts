// scripts/patch-cloudflare-types.mjs
import { replaceInFileSync } from 'replace-in-file'

// import 추가
replaceInFileSync({
  files: 'cloudflare.d.ts',
  from: /^/,
  to: `import type { QueueBody } from 'src/types/queue';\n`,
})

// Queue 제네릭 교체
replaceInFileSync({
  files: 'cloudflare.d.ts',
  from: /: Queue;/g,
  to: ': Queue<QueueBody>;',
})

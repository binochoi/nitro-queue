# Outline
cloudflare queue를 지원하는 nitro v3용 모듈
```bash
pnpm add nitro-queue
```

# Features
- queues 폴더를 읽고 자동으로 queue route 세팅
- npx nitro-queue types cloudflare.d.ts 명령어로 env의 queue 타입 덮어쓰기
- 모듈이 queue를 cloudflare:queue에서 알아서 라우팅해줍니다.

# Prerequisites
## init module
```ts
// nitro.config.ts
import queue from 'nitro-queue'
import { defineNitroConfig } from 'nitro/config'

export default defineNitroConfig({
  modules: [queue()],
})
```

## cloudflare.d.ts
cloudflare는 wrangler config 파일을 통해 type을 생성할 수 있습니다.
nitro-queue는 wrangler로 생성한 type을 프로젝트 queue 타입에 맞게 재수정합니다.
```json
{
  "scripts": {
    "prepare": "pnpm types:cloudflare && pnpm types:cloudflare",
    "types:cloudflare": "wrangler types cloudflare.d.ts --config ./.output/server/wrangler.json",
    "types:queue": "npx nitro-queue types cloudflare.d.ts",
  },
}

```
# How to use
```ts
// queues/user/remove.ts
export default defineQueue<{
    userId: string,
}>({
    run(payload) {
        console.log(payload.userId)
    }
})

// routes/publish.ts
export default defineHandler(async (e) => {
    e.runtime.cloudflare.env.MY_QUEUE.send({
        type: 'user:remove',
        payload: { userId }
    })
})
```

# 주의점
- 테스트를 면밀히 거치지 않았습니다. 버그가 발생한다면 이슈를 통해 알려주시면 감사드리겠습니다.
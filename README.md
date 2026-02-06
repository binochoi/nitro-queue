```ts
/**
 * 특정 폴더 (~/queues) 에 폴더들 두면 알아서 가져옴.
 * 그리고 그걸 바탕으로 타입을 생성함
 */
export default defineQueue<{
  sival: true
}>({
  run(body, queue) {
    body.sival
  }
})
```
```ts
defineNitroConfig({
  modules: [initQueue()],
})
```
```ts
// e를 파라미터로 안 넣고 싶은데, useRuntimeConfig에 넣은 데이터로 가능하나..?
// 근데 runtimeConfig는 말 그대로 runtime이라 env가 runtime에 전해지니까 힘들듯...
runQueue({

})
```
- p nitro-queue run sival:true

보낼 때는 cloudflare workers로 보내면 되는데, 타입 변경은 env.d.ts에서 알아서.
하지만 받을 때는 편하게 타입 안정되면서 받을 수 있음.

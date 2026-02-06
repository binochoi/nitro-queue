import type { NitroRuntimeHooks } from 'nitro/types'

interface QueueEndpoint<Body> {
  run: (body: Body, queue: Parameters<NitroRuntimeHooks['cloudflare:queue']>[0]) => Promise<void>
}

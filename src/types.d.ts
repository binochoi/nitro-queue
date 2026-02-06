import type { Message } from '@cloudflare/workers-types'
import type { NitroRuntimeHooks } from 'nitro/types'

interface QueueEndpoint<Body> {
  run: (body: Message<Body>, queue: Parameters<NitroRuntimeHooks['cloudflare:queue']>[0]) => Promise<void>
}

import type { Message } from '@cloudflare/workers-types'
import type { NitroRuntimeHooks } from 'nitro/types'

interface QueueEndpoint<Payload = null> {
  run: (payload: Payload, context: {
    queue: Parameters<NitroRuntimeHooks['cloudflare:queue']>[0]
    message: Message<unknown>
  }) => void | Promise<void>
}

import type { Message } from '@cloudflare/workers-types'
import type { NitroRuntimeHooks } from 'nitro/types'
import { Cloudflare } from 'cloudflare';

interface QueueEndpoint<Payload = null> {
  run: (payload: Payload, context: {
    queue: Omit<Parameters<NitroRuntimeHooks['cloudflare:queue']>[0], 'env'> & {
      env: Cloudflare.Env
    }
    message: Message<unknown>
  }) => void | Promise<void>
}

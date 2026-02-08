import type { QueueEndpoint } from './types'

export function defineQueue<Payload = null>(endpoint: QueueEndpoint<Payload>) {
  return {
    endpoint,
    $payload: {} as Payload,
  }
}

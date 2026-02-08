import type { Message, MessageBatch } from '@cloudflare/workers-types'

export interface QueueHandler {
  endpoint: { run: (payload: unknown, context: { queue: { batch: MessageBatch }, message: Message }) => Promise<void> }
  $payload: unknown
}

export type QueueHandlers = Record<string, QueueHandler>

export async function processQueueBatch(
  handlers: QueueHandlers,
  queue: { batch: MessageBatch },
) {
  for (const message of queue.batch.messages as unknown as Message[]) {
    if (typeof message.body !== 'object' || message.body === null)
      continue
    if ('type' in message.body && typeof message.body.type === 'string') {
      const body = message.body as { type: string, payload: unknown }
      const handler = handlers[body.type as keyof typeof handlers]

      if (!handler) {
        throw new Error(`Unknown queue type: ${body.type}`)
      }

      await handler.endpoint.run(body.payload as Message<typeof handler.$payload>, { queue, message })
    }
  }
}

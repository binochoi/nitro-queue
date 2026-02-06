export interface QueueOptions<T = unknown> {
  run: (body: T, queue: QueueContext) => void | Promise<void>
}

export interface QueueContext {
  name: string
  retry: (delay?: number) => void
}

export function defineQueue<T = unknown>(options: QueueOptions<T>) {
  return options
}

export function initQueue() {
  return {
    name: 'nitro-queue',
    setup() {
      // Nitro module setup
    },
  }
}

export function runQueue<T = unknown>(_payload: T) {
  // Queue runner implementation
}

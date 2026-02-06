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

export * from './initQueue'

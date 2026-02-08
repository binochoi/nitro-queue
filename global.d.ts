declare module '#queue-handlers' {
  export const handlers: Record<string, {
    endpoint: { run: (message: any, queue: any) => Promise<void> }
    $payload: unknown
  }>
}

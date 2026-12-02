export class DemoNetworkError extends Error {
  constructor(message = 'Something went wrong on our side. Try again.') {
    super(message)
    this.name = 'DemoNetworkError'
  }
}

const jitter = (ms: number) => ms + Math.floor(Math.random() * 120)

function failuresForced(): boolean {
  if (typeof window === 'undefined') return false
  const params = new URLSearchParams(window.location.search)
  return params.get('fail') === '1' || import.meta.env.VITE_DEMO_FAIL === '1'
}

let failureBudget = 1

export async function delay(ms = 220): Promise<void> {
  await new Promise((r) => setTimeout(r, jitter(ms)))
  if (failuresForced() && failureBudget > 0) {
    failureBudget -= 1
    throw new DemoNetworkError()
  }
}

/** Repositories clone their output so callers cannot mutate fixtures. */
export const clone = <T>(value: T): T =>
  typeof structuredClone === 'function' ? structuredClone(value) : (JSON.parse(JSON.stringify(value)) as T)

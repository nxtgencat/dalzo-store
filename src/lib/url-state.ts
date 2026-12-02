export function readParam(
  params: URLSearchParams,
  key: string,
  fallback = '',
): string {
  return params.get(key) ?? fallback
}

export function readList(params: URLSearchParams, key: string): string[] {
  const raw = params.get(key)
  return raw ? raw.split(',').filter(Boolean) : []
}

export function readNumber(params: URLSearchParams, key: string): number | undefined {
  const raw = params.get(key)
  if (!raw) return undefined
  const n = Number(raw)
  return Number.isFinite(n) ? n : undefined
}

/** Merges params without ever writing empty values, so URLs stay clean. */
export function writeParams(
  current: URLSearchParams,
  patch: Record<string, string | number | string[] | undefined | null>,
): URLSearchParams {
  const next = new URLSearchParams(current)
  for (const [key, value] of Object.entries(patch)) {
    if (value === undefined || value === null || value === '' || (Array.isArray(value) && !value.length)) {
      next.delete(key)
    } else if (Array.isArray(value)) {
      next.set(key, value.join(','))
    } else {
      next.set(key, String(value))
    }
  }
  return next
}

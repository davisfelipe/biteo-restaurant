const BASE_URL = process.env.BITEO_API_URL

if (!BASE_URL) {
  throw new Error('BITEO_API_URL is not set')
}

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

async function request<T>(
  path: string,
  idToken: string,
  options: RequestInit = {},
): Promise<T> {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 10_000)

  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
        ...options.headers,
      },
    })

    const body = await res.json().catch(() => ({}))

    if (!res.ok) {
      throw new ApiError(
        res.status,
        body?.error ?? 'unknown_error',
        body?.error ?? `HTTP ${res.status}`,
      )
    }

    return body as T
  } finally {
    clearTimeout(timeout)
  }
}

export function apiGet<T>(path: string, idToken: string): Promise<T> {
  return request<T>(path, idToken)
}

export function apiPost<T>(
  path: string,
  idToken: string,
  body?: unknown,
): Promise<T> {
  return request<T>(path, idToken, {
    method: 'POST',
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })
}

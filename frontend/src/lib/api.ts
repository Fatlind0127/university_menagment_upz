export interface ApiHealth {
  status: 'ok'
  service: string
  database: 'connected'
  checkedAt: string
}

function isApiHealth(value: unknown): value is ApiHealth {
  if (typeof value !== 'object' || value === null) return false
  const health = value as Record<string, unknown>
  return health.status === 'ok'
    && typeof health.service === 'string'
    && health.database === 'connected'
    && typeof health.checkedAt === 'string'
}

export async function fetchApiHealth(signal?: AbortSignal): Promise<ApiHealth> {
  const baseUrl = import.meta.env.VITE_API_URL || '/api'
  const response = await fetch(`${baseUrl}/health`, {
    headers: { Accept: 'application/json' },
    signal,
  })

  if (!response.ok) {
    throw new Error(`The API returned HTTP ${response.status}.`)
  }

  const payload: unknown = await response.json()
  if (!isApiHealth(payload)) {
    throw new Error('The API health response did not match the expected format.')
  }

  return payload
}

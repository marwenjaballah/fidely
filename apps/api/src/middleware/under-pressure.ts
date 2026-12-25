import type { MiddlewareHandler } from 'hono'
import { logger } from '../utils/logger.js'
import type { Env } from '../types/index.js'
import type { MiddlewareDefinition } from './types.js'

const WINDOW_MS = 60_000
const DEFAULT_IP_LIMIT = 300
const STRICT_IP_LIMIT = 30

const STRICT_RATE_LIMITED_PREFIXES = [
  '/api/v1/authentication/login',
  '/api/v1/authentication/register',
  '/api/v1/authentication/forgot-password',
  '/api/v1/transactions/lookup-by-phone',
  '/api/v1/reviews',
]

type RateBucket = {
  count: number
  resetAt: number
}

const ipBuckets = new Map<string, RateBucket>()
let lastCleanup = Date.now()

function getClientIp(c: Parameters<MiddlewareHandler<Env>>[0]): string {
  const forwarded = c.req.header('x-forwarded-for')
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown'
  }
  return c.req.header('x-real-ip') || 'unknown'
}

export const underPressure: MiddlewareHandler<Env> = async (c, next) => {
  const now = Date.now()

  if (now - lastCleanup > WINDOW_MS) {
    for (const [key, bucket] of ipBuckets.entries()) {
      if (bucket.resetAt <= now) {
        ipBuckets.delete(key)
      }
    }
    lastCleanup = now
  }

  // Health check endpoint
  if (c.req.path === '/health') {
    const memoryUsage = process.memoryUsage()
    const uptime = process.uptime()

    return c.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime,
      memory: {
        rss: `${Math.round(memoryUsage.rss / 1024 / 1024)}MB`,
        heapTotal: `${Math.round(memoryUsage.heapTotal / 1024 / 1024)}MB`,
        heapUsed: `${Math.round(memoryUsage.heapUsed / 1024 / 1024)}MB`,
      },
    })
  }

  const ip = getClientIp(c)
  const isStrict = STRICT_RATE_LIMITED_PREFIXES.some((prefix) => c.req.path.startsWith(prefix))
  const bucketKey = `${ip}:${isStrict ? 'strict' : 'default'}`
  const limit = isStrict ? STRICT_IP_LIMIT : DEFAULT_IP_LIMIT

  let bucket = ipBuckets.get(bucketKey)
  if (!bucket || bucket.resetAt <= now) {
    bucket = { count: 0, resetAt: now + WINDOW_MS }
    ipBuckets.set(bucketKey, bucket)
  }

  bucket.count++

  if (bucket.count > limit) {
    logger.warn({ ip, path: c.req.path, count: bucket.count }, 'Rate limit exceeded')
    return c.json(
      {
        error: 'Too many requests',
        retryAfter: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
      },
      429,
    )
  }

  await next()
}

const definition: MiddlewareDefinition = {
  name: 'under-pressure',
  handler: underPressure,
  order: 90,
}

export default definition


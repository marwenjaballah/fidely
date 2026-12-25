import { OpenAPIHono } from '@hono/zod-openapi'
import type { Env } from '../../../types/index.js'
import {
  getAdminMetricsRoute,
  getAdminStoresRoute,
  getAdminUsersRoute,
  updateAdminUserRoleRoute,
  getAdminTransactionsRoute,
} from './admin.route.js'
import { AdminService } from '../../../services/admin.service.js'
import { requireRole } from '../../../middleware/authorization.js'

const router = new OpenAPIHono<Env>()

router.use('*', requireRole(['SUPER_ADMIN']))

router.openapi(getAdminMetricsRoute, async (c) => {
  const prisma = c.get('prisma')
  const service = new AdminService(prisma)
  const metrics = await service.getPlatformMetrics()
  return c.json(metrics, 200)
})

router.openapi(getAdminStoresRoute, async (c) => {
  const prisma = c.get('prisma')
  const service = new AdminService(prisma)
  const stores = await service.getAllStores()
  return c.json(stores, 200)
})

router.openapi(getAdminUsersRoute, async (c) => {
  const { query, role } = c.req.valid('query')
  const prisma = c.get('prisma')
  const service = new AdminService(prisma)
  const users = await service.getAllUsers(query, role)
  return c.json(users, 200)
})

router.openapi(updateAdminUserRoleRoute, async (c) => {
  const { id } = c.req.valid('param')
  const { role } = c.req.valid('json')
  const prisma = c.get('prisma')
  const service = new AdminService(prisma)
  const result = await service.updateUserRole(id, role)
  return c.json(result, 200)
})

router.openapi(getAdminTransactionsRoute, async (c) => {
  const prisma = c.get('prisma')
  const service = new AdminService(prisma)
  const transactions = await service.getGlobalTransactions(50)
  return c.json(transactions, 200)
})

export default {
  path: '/api/v1/admin',
  handler: router,
  priority: 1,
  name: 'Admin',
}

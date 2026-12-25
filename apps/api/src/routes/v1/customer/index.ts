import { OpenAPIHono } from '@hono/zod-openapi';
import type { Env } from '../../../types/index.js';
import {
  getCustomerOverviewRoute,
  joinStoreRoute,
  getStoreBySlugRoute,
  refreshQrCodeRoute,
  getCustomerActiveOrdersRoute,
  acknowledgeCustomerOrderRoute,
} from './customer.route.js';
import { CustomerService } from '../../../services/customer.service.js';
import { requireUser } from '../../../utils/auth.js';

const router = new OpenAPIHono<Env>();

router.openapi(getStoreBySlugRoute, async (c) => {
  const { slug } = c.req.valid('param');
  const prisma = c.get('prisma');
  const service = new CustomerService(prisma);
  const store = await service.getStoreBySlug(slug);
  return c.json(store, 200);
});

router.openapi(getCustomerOverviewRoute, async (c) => {
  const user = requireUser(c);
  const prisma = c.get('prisma');
  const service = new CustomerService(prisma);
  const overview = await service.getCustomerOverview(user.id);
  return c.json(overview, 200);
});

router.openapi(joinStoreRoute, async (c) => {
  const user = requireUser(c);
  const { storeId } = c.req.valid('json');
  const prisma = c.get('prisma');
  const service = new CustomerService(prisma);
  const membership = await service.joinStore(user.id, storeId);
  return c.json(membership, 200);
});

router.openapi(refreshQrCodeRoute, async (c) => {
  const user = requireUser(c);
  const { membershipId } = c.req.valid('param');
  const prisma = c.get('prisma');
  const service = new CustomerService(prisma);
  const result = await service.refreshQrToken(user.id, membershipId);
  return c.json(result, 200);
});

router.openapi(getCustomerActiveOrdersRoute, async (c) => {
  const user = requireUser(c);
  const prisma = c.get('prisma');
  const service = new CustomerService(prisma);
  const orders = await service.getCustomerActiveOrders(user.id);
  return c.json(orders, 200);
});

router.openapi(acknowledgeCustomerOrderRoute, async (c) => {
  const user = requireUser(c);
  const { orderId } = c.req.valid('param');
  const prisma = c.get('prisma');
  const service = new CustomerService(prisma);
  const result = await service.acknowledgeOrder(user.id, orderId);
  return c.json(result, 200);
});

export default {
  path: '/api/v1/customer',
  handler: router,
  priority: 1,
  name: 'Customer',
};

import { OpenAPIHono } from '@hono/zod-openapi';
import type { Env } from '../../../types/index.js';
import {
  getCashierStoresRoute,
  getStoreRewardsRoute,
  getRecentTransactionsRoute,
  issuePointsRoute,
  redeemRewardRoute,
  lookupCustomerByPhoneRoute,
  getCashierStoreMenuRoute,
  getActiveOrdersRoute,
  updateOrderStatusRoute,
} from './transactions.route.js';
import { TransactionsService } from '../../../services/transactions.service.js';
import { requireUser } from '../../../utils/auth.js';
import { requireRole } from '../../../middleware/authorization.js';

const router = new OpenAPIHono<Env>();

router.use('*', requireRole(['CASHIER', 'MERCHANT', 'SUPER_ADMIN']));

router.openapi(lookupCustomerByPhoneRoute, async (c) => {
  const user = requireUser(c);
  const { phone, storeId } = c.req.valid('query');
  const prisma = c.get('prisma');
  const service = new TransactionsService(prisma);
  const results = await service.lookupCustomerByPhone(user.id, user.role, storeId, phone);
  return c.json(results, 200);
});

router.openapi(getCashierStoresRoute, async (c) => {
  const user = requireUser(c);
  const prisma = c.get('prisma');
  const service = new TransactionsService(prisma);
  const stores = await service.getCashierStores(user.id, user.role);
  return c.json(stores, 200);
});

router.openapi(getStoreRewardsRoute, async (c) => {
  const user = requireUser(c);
  const { storeId } = c.req.valid('query');
  const prisma = c.get('prisma');
  const service = new TransactionsService(prisma);
  const rewards = await service.getStoreRewards(user.id, user.role, storeId);
  return c.json(rewards, 200);
});

router.openapi(getRecentTransactionsRoute, async (c) => {
  const user = requireUser(c);
  const { storeId } = c.req.valid('query');
  const prisma = c.get('prisma');
  const service = new TransactionsService(prisma);
  const transactions = await service.getRecentTransactions(user.id, user.role, storeId);
  return c.json(transactions, 200);
});

router.openapi(issuePointsRoute, async (c) => {
  const user = requireUser(c);
  const { qrToken, amountTnd, storeId, idempotencyKey, trackOrder, itemsSummary } = c.req.valid('json');
  const prisma = c.get('prisma');
  const service = new TransactionsService(prisma);

  const result = await service.issuePoints(user.id, user.role, qrToken, amountTnd, storeId, idempotencyKey, {
    trackOrder,
    itemsSummary,
  });
  return c.json(result, 200);
});

router.openapi(redeemRewardRoute, async (c) => {
  const user = requireUser(c);
  const { qrToken, rewardId, storeId, trackOrder, itemsSummary } = c.req.valid('json');
  const prisma = c.get('prisma');
  const service = new TransactionsService(prisma);

  const result = await service.redeemReward(user.id, user.role, qrToken, rewardId, storeId, {
    trackOrder,
    itemsSummary,
  });
  return c.json(result, 200);
});

router.openapi(getCashierStoreMenuRoute, async (c) => {
  const user = requireUser(c);
  const { storeId } = c.req.valid('query');
  const prisma = c.get('prisma');
  const service = new TransactionsService(prisma);
  const menuItems = await service.getStoreMenu(user.id, user.role, storeId);
  return c.json(menuItems, 200);
});

router.openapi(getActiveOrdersRoute, async (c) => {
  const user = requireUser(c);
  const { storeId } = c.req.valid('query');
  const prisma = c.get('prisma');
  const service = new TransactionsService(prisma);
  const orders = await service.getActiveOrders(user.id, user.role, storeId);
  return c.json(orders, 200);
});

router.openapi(updateOrderStatusRoute, async (c) => {
  const user = requireUser(c);
  const { orderId } = c.req.valid('param');
  const { status } = c.req.valid('json');
  const prisma = c.get('prisma');
  const service = new TransactionsService(prisma);
  const updatedOrder = await service.updateOrderStatus(user.id, user.role, orderId, status);
  return c.json(updatedOrder, 200);
});

export default {
  path: '/api/v1/transactions',
  handler: router,
  priority: 1,
  name: 'Transactions',
};


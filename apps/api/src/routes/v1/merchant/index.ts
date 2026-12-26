import { OpenAPIHono } from '@hono/zod-openapi';
import type { Env } from '../../../types/index.js';
import {
  getStoresRoute,
  createStoreRoute,
  updateStoreRoute,
  getStoreCustomersRoute,
  getStoreStaffRoute,
  getAvailableStoreStaffRoute,
  assignStoreStaffRoute,
  createStoreStaffRoute,
  updateStoreStaffRoute,
  changeStoreStaffPasswordRoute,
  deleteStoreStaffRoute,
  getStoreAnalyticsRoute,
  getStoreRewardsRoute,
  createStoreRewardRoute,
  updateStoreRewardRoute,
  deleteStoreRewardRoute,
  getStoreTransactionsRoute,
  getStoreMenuRoute,
  createStoreMenuItemRoute,
  updateStoreMenuItemRoute,
  deleteStoreMenuItemRoute,
} from './merchant.route.js';
import { MerchantService } from '../../../services/merchant.service.js';
import { requireUser } from '../../../utils/auth.js';
import { requireRole } from '../../../middleware/authorization.js';

const router = new OpenAPIHono<Env>();

router.use('*', requireRole(['MERCHANT', 'SUPER_ADMIN']));

router.openapi(getStoresRoute, async (c) => {
  const user = requireUser(c);
  const service = new MerchantService(c.get('prisma'));
  const stores = await service.getStores(user.id);
  return c.json(stores, 200);
});

router.openapi(createStoreRoute, async (c) => {
  const user = requireUser(c);
  const data = c.req.valid('json');
  const service = new MerchantService(c.get('prisma'));
  const store = await service.createStore(user.id, data as Parameters<MerchantService['createStore']>[1]);
  return c.json(store, 201);
});

router.openapi(updateStoreRoute, async (c) => {
  const user = requireUser(c);
  const { id } = c.req.valid('param');
  const data = c.req.valid('json');
  const service = new MerchantService(c.get('prisma'));
  const store = await service.updateStore(id, user.id, data);
  return c.json(store, 200);
});

router.openapi(getStoreCustomersRoute, async (c) => {
  const user = requireUser(c);
  const { id } = c.req.valid('param');
  const query = c.req.valid('query');
  const service = new MerchantService(c.get('prisma'));
  const customers = await service.getStoreCustomers(id, user.id, query);
  return c.json(customers, 200);
});

router.openapi(getStoreStaffRoute, async (c) => {
  const user = requireUser(c);
  const { id } = c.req.valid('param');
  const service = new MerchantService(c.get('prisma'));
  const staff = await service.getStoreStaff(id, user.id);
  return c.json(staff, 200);
});

router.openapi(getAvailableStoreStaffRoute, async (c) => {
  const user = requireUser(c);
  const { id } = c.req.valid('param');
  const service = new MerchantService(c.get('prisma'));
  const staff = await service.getAvailableStoreStaff(id, user.id);
  return c.json(staff, 200);
});

router.openapi(assignStoreStaffRoute, async (c) => {
  const user = requireUser(c);
  const { id } = c.req.valid('param');
  const { staffId } = c.req.valid('json');
  const service = new MerchantService(c.get('prisma'));
  const staff = await service.assignStoreStaff(id, user.id, staffId);
  return c.json(staff, 200);
});

router.openapi(createStoreStaffRoute, async (c) => {
  const user = requireUser(c);
  const { id } = c.req.valid('param');
  const data = c.req.valid('json');
  const service = new MerchantService(c.get('prisma'));
  const staff = await service.createStoreStaff(id, user.id, data as Parameters<MerchantService['createStoreStaff']>[2]);
  return c.json(staff, 201);
});

router.openapi(updateStoreStaffRoute, async (c) => {
  const user = requireUser(c);
  const { id, staffId } = c.req.valid('param');
  const data = c.req.valid('json');
  const service = new MerchantService(c.get('prisma'));
  const staff = await service.updateStoreStaff(id, user.id, staffId, data);
  return c.json(staff, 200);
});

router.openapi(changeStoreStaffPasswordRoute, async (c) => {
  const user = requireUser(c);
  const { id, staffId } = c.req.valid('param');
  const { password } = c.req.valid('json');
  const service = new MerchantService(c.get('prisma'));
  const result = await service.changeStoreStaffPassword(id, user.id, staffId, password);
  return c.json(result, 200);
});

router.openapi(deleteStoreStaffRoute, async (c) => {
  const user = requireUser(c);
  const { id, staffId } = c.req.valid('param');
  const service = new MerchantService(c.get('prisma'));
  const result = await service.deleteStoreStaff(id, user.id, staffId);
  return c.json(result, 200);
});

router.openapi(getStoreAnalyticsRoute, async (c) => {
  const user = requireUser(c);
  const { id } = c.req.valid('param');
  const service = new MerchantService(c.get('prisma'));
  const analytics = await service.getStoreAnalytics(id, user.id);
  return c.json(analytics, 200);
});

router.openapi(getStoreRewardsRoute, async (c) => {
  const user = requireUser(c);
  const { id } = c.req.valid('param');
  const service = new MerchantService(c.get('prisma'));
  const rewards = await service.getStoreRewards(id, user.id);
  return c.json(rewards, 200);
});

router.openapi(createStoreRewardRoute, async (c) => {
  const user = requireUser(c);
  const { id } = c.req.valid('param');
  const data = c.req.valid('json');
  const service = new MerchantService(c.get('prisma'));
  const reward = await service.createStoreReward(id, user.id, data as Parameters<MerchantService['createStoreReward']>[2]);
  return c.json(reward, 201);
});

router.openapi(updateStoreRewardRoute, async (c) => {
  const user = requireUser(c);
  const { id, rewardId } = c.req.valid('param');
  const data = c.req.valid('json');
  const service = new MerchantService(c.get('prisma'));
  const reward = await service.updateStoreReward(id, user.id, rewardId, data);
  return c.json(reward, 200);
});

router.openapi(deleteStoreRewardRoute, async (c) => {
  const user = requireUser(c);
  const { id, rewardId } = c.req.valid('param');
  const service = new MerchantService(c.get('prisma'));
  const result = await service.deleteStoreReward(id, user.id, rewardId);
  return c.json(result, 200);
});

router.openapi(getStoreTransactionsRoute, async (c) => {
  const user = requireUser(c);
  const { id } = c.req.valid('param');
  const query = c.req.valid('query');
  const service = new MerchantService(c.get('prisma'));
  const data = await service.getStoreTransactions(id, user.id, query);
  return c.json(data, 200);
});

router.openapi(getStoreMenuRoute, async (c) => {
  const user = requireUser(c);
  const { id } = c.req.valid('param');
  const service = new MerchantService(c.get('prisma'));
  const items = await service.getStoreMenu(id, user.id);
  return c.json(items, 200);
});

router.openapi(createStoreMenuItemRoute, async (c) => {
  const user = requireUser(c);
  const { id } = c.req.valid('param');
  const data = c.req.valid('json');
  const service = new MerchantService(c.get('prisma'));
  const item = await service.createStoreMenuItem(id, user.id, data as Parameters<MerchantService['createStoreMenuItem']>[2]);
  return c.json(item, 201);
});

router.openapi(updateStoreMenuItemRoute, async (c) => {
  const user = requireUser(c);
  const { id, menuItemId } = c.req.valid('param');
  const data = c.req.valid('json');
  const service = new MerchantService(c.get('prisma'));
  const item = await service.updateStoreMenuItem(id, user.id, menuItemId, data);
  return c.json(item, 200);
});

router.openapi(deleteStoreMenuItemRoute, async (c) => {
  const user = requireUser(c);
  const { id, menuItemId } = c.req.valid('param');
  const service = new MerchantService(c.get('prisma'));
  const result = await service.deleteStoreMenuItem(id, user.id, menuItemId);
  return c.json(result, 200);
});

export default {
  path: '/api/v1/merchant',
  handler: router,
  priority: 1,
  name: 'Merchant',
};

import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('../../config/env.js', () => ({
  env: {
    NODE_ENV: 'production',
    WEB_URL: 'https://app.fidely.tn',
    ALLOWED_ORIGINS: 'https://app.fidely.tn',
  },
}));

vi.mock('../../lib/supabase.js', () => ({
  getSupabaseServiceClient: vi.fn(),
  getSupabaseClient: vi.fn(),
}));

import { AuthenticationService } from '../authentication.js';
import { MerchantService } from '../merchant.service.js';
import { resolveCorsOrigin } from '../../middleware/cors.js';

describe('Security & RBAC Hardening', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('AuthenticationService.registerUser role lockout', () => {
    it('downgrades unauthorized role (e.g. SUPER_ADMIN) to CUSTOMER', async () => {
      const signUpMock = vi.fn().mockResolvedValue({
        data: {
          user: { id: 'user-1', email: 'attacker@example.com', user_metadata: {} },
          session: null,
        },
        error: null,
      });

      const mockPrisma = {
        user: {
          findFirst: vi.fn().mockResolvedValue(null),
          upsert: vi.fn().mockResolvedValue({
            id: 'user-1',
            email: 'attacker@example.com',
            role: 'CUSTOMER',
            fullName: null,
            phone: null,
            streetAddress: null,
            city: null,
            state: null,
            postalCode: null,
            country: null,
          }),
        },
      } as any;

      const service = new AuthenticationService({
        prisma: mockPrisma,
        supabase: { auth: { signUp: signUpMock } } as any,
      });

      const result = await service.registerUser({
        email: 'attacker@example.com',
        password: 'Password123!',
        role: 'SUPER_ADMIN' as any,
      });

      expect(signUpMock).toHaveBeenCalledWith(
        expect.objectContaining({
          options: expect.objectContaining({
            data: expect.objectContaining({ role: 'CUSTOMER' }),
          }),
        }),
      );
      expect(result.role).toBe('CUSTOMER');
    });
  });

  describe('AuthenticationService.getGoogleOAuthUrl redirect allowlist', () => {
    it('rejects untrusted redirectTo origins', async () => {
      const service = new AuthenticationService({
        prisma: {} as any,
        supabase: { auth: { signInWithOAuth: vi.fn() } } as any,
        oauthRedirectTo: 'https://app.fidely.tn/auth/callback',
      });

      await expect(
        service.getGoogleOAuthUrl({ redirectTo: 'https://evil.com/phish' }),
      ).rejects.toThrow('Invalid OAuth redirect URL');
    });
  });

  describe('MerchantService.createStoreStaff takeover prevention', () => {
    it('rejects linking an existing non-CASHIER account with 409', async () => {
      const mockPrisma = {
        store: {
          findFirst: vi.fn().mockResolvedValue({ id: 'store-1', ownerId: 'merchant-1' }),
        },
        user: {
          findUnique: vi.fn().mockResolvedValue({ id: 'admin-1', role: 'SUPER_ADMIN' }),
        },
      } as any;

      const service = new MerchantService(mockPrisma);

      await expect(
        service.createStoreStaff('store-1', 'merchant-1', {
          email: 'admin@fidely.tn',
          fullName: 'Hijacked',
        }),
      ).rejects.toThrow('An account with this email already exists with a different role.');
    });
  });

  describe('resolveCorsOrigin prefix-spoofing protection', () => {
    it('allows exact configured origin and rejects prefix-spoofed domains', () => {
      expect(resolveCorsOrigin('https://app.fidely.tn')).toBe('https://app.fidely.tn');
      expect(resolveCorsOrigin('https://app.fidely.tn.evil.com')).toBeNull();
    });
  });
});

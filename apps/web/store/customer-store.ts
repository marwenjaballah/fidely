import { create } from 'zustand'
import { getSharedApiClient, getApiBaseUrl, ApiError } from '@/lib/api-client'

export interface Reward {
  id: string
  name: string
  description?: string | null
  pointsCost: number
  active: boolean
}

export interface StoreMenuItem {
  id: string
  name: string
  description?: string | null
  category: string
  price: number
  imageUrl?: string | null
  available: boolean
}

export interface CustomerActiveOrder {
  id: string
  storeId: string
  storeName: string
  storeSlug?: string
  primaryColor?: string
  logoUrl?: string | null
  orderNumber: number
  status: 'PREPARING' | 'READY' | 'COMPLETED' | 'CANCELLED'
  itemsSummary?: string | null
  createdAt: string
  readyAt?: string | null
}

export interface Voucher {
  id: string
  code: string
  status: string
  issuedAt: string
  usedAt?: string | null
  rewardName: string
  pointsCost: number
}

export interface Transaction {
  id: string
  type: string
  amountTnd: number | null
  pointsAffected: number
  createdAt: string
}

export interface CustomerMembership {
  id: string
  storeId: string
  storeName: string
  storeSlug: string
  primaryColor: string
  currency?: string
  pointsPerTnd: number
  logoUrl?: string | null
  pointsBalance: number
  qrCodeToken: string
  joinedAt: string
  rewards: Reward[]
  menuItems?: StoreMenuItem[]
  activeOrders?: CustomerActiveOrder[]
  vouchers: Voucher[]
  transactions: Transaction[]
}

export interface AvailableStore {
  id: string
  name: string
  slug: string
  primaryColor: string
  currency?: string
  pointsPerTnd: number
  logoUrl?: string | null
  rewardsCount: number
}

export interface CustomerState {
  memberships: CustomerMembership[]
  activeMembership: CustomerMembership | null
  availableStores: AvailableStore[]
  activeOrders: CustomerActiveOrder[]
  loading: boolean
  error: string | null

  hydrateFromCache: () => void
  fetchOverview: () => Promise<void>
  fetchActiveOrders: () => Promise<CustomerActiveOrder[]>
  acknowledgeOrder: (orderId: string) => Promise<void>
  setActiveMembership: (membershipId: string) => void
  joinStore: (storeId: string) => Promise<void>
  joinStoreBySlug: (slugOrUrl: string) => Promise<any>
  refreshQrToken: (membershipId: string) => Promise<string>
}

const OFFLINE_PASS_CACHE_KEY = 'fidely_customer_offline_pass'

function getInitialOfflineState() {
  if (typeof window === 'undefined') {
    return { memberships: [], activeMembership: null, availableStores: [] }
  }
  try {
    const raw = localStorage.getItem(OFFLINE_PASS_CACHE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      return {
        memberships: parsed.memberships || [],
        activeMembership: parsed.activeMembership || null,
        availableStores: parsed.availableStores || [],
      }
    }
  } catch {}
  return { memberships: [], activeMembership: null, availableStores: [] }
}

function getCustomerClient() {
  return getSharedApiClient()
}

export const useCustomerStore = create<CustomerState>((set, get) => ({
  memberships: [],
  activeMembership: null,
  availableStores: [],
  activeOrders: [],
  loading: false,
  error: null,

  hydrateFromCache: () => {
    if (get().memberships.length > 0) return
    const cached = getInitialOfflineState()
    if (cached.memberships.length > 0) {
      set({
        memberships: cached.memberships,
        activeMembership: cached.activeMembership || cached.memberships[0] || null,
        availableStores: cached.availableStores,
      })
    }
  },

  fetchOverview: async () => {
    // Only show loading spinner if we don't already have an offline pass cached
    if (get().memberships.length === 0) {
      set({ loading: true, error: null })
    }
    try {
      const client = getCustomerClient()
      const { data } = await client.get<{
        memberships: CustomerMembership[]
        availableStores: AvailableStore[]
      }>('/api/v1/customer/overview')

      const memberships = data.memberships || []
      const availableStores = data.availableStores || []
      const activeOrders = memberships.flatMap((m) =>
        (m.activeOrders || []).map((o) => ({
          ...o,
          storeName: o.storeName || m.storeName,
          storeSlug: o.storeSlug || m.storeSlug,
          primaryColor: o.primaryColor || m.primaryColor,
          logoUrl: o.logoUrl ?? m.logoUrl,
        }))
      )

      const currentActiveId = get().activeMembership?.id
      const activeMembership =
        memberships.find((m) => m.id === currentActiveId) || (memberships.length > 0 ? memberships[0] : null)

      // Persist offline cache
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem(
            OFFLINE_PASS_CACHE_KEY,
            JSON.stringify({ memberships, availableStores, activeMembership, cachedAt: Date.now() })
          )
        } catch {}
      }

      set({
        memberships,
        activeMembership,
        availableStores,
        activeOrders,
        loading: false,
        error: null,
      })
    } catch (err) {
      // If we have cached offline data (in memory or localStorage), retain it and gracefully handle the network drop
      if (get().memberships.length > 0) {
        set({ loading: false, error: null })
        return
      }
      const cached = getInitialOfflineState()
      if (cached.memberships.length > 0) {
        set({
          memberships: cached.memberships,
          activeMembership: cached.activeMembership || cached.memberships[0] || null,
          availableStores: cached.availableStores,
          loading: false,
          error: null,
        })
        return
      }
      const message = err instanceof ApiError ? err.message : 'Failed to load loyalty overview.'
      set({ error: message, loading: false })
    }
  },

  fetchActiveOrders: async () => {
    try {
      const client = getCustomerClient()
      const { data } = await client.get<CustomerActiveOrder[]>('/api/v1/customer/active-orders')
      const orders = data || []
      set((state) => {
        const updatedMemberships = state.memberships.map((m) => ({
          ...m,
          activeOrders: orders.filter((o) => o.storeId === m.storeId),
        }))
        const updatedActive = state.activeMembership
          ? {
              ...state.activeMembership,
              activeOrders: orders.filter((o) => o.storeId === state.activeMembership?.storeId),
            }
          : null
        return {
          activeOrders: orders,
          memberships: updatedMemberships,
          activeMembership: updatedActive,
        }
      })
      return orders
    } catch {
      return get().activeOrders
    }
  },

  acknowledgeOrder: async (orderId: string) => {
    try {
      const client = getCustomerClient()
      await client.post(`/api/v1/customer/orders/${encodeURIComponent(orderId)}/acknowledge`)
      set((state) => {
        const remaining = state.activeOrders.filter((o) => o.id !== orderId)
        const updatedMemberships = state.memberships.map((m) => ({
          ...m,
          activeOrders: (m.activeOrders || []).filter((o) => o.id !== orderId),
        }))
        const updatedActive = state.activeMembership
          ? {
              ...state.activeMembership,
              activeOrders: (state.activeMembership.activeOrders || []).filter((o) => o.id !== orderId),
            }
          : null
        return {
          activeOrders: remaining,
          memberships: updatedMemberships,
          activeMembership: updatedActive,
        }
      })
    } catch (err) {
      console.error('Failed to acknowledge order:', err)
    }
  },

  setActiveMembership: (membershipId: string) => {
    const membership = get().memberships.find((m) => m.id === membershipId) || null
    set({ activeMembership: membership })
  },

  joinStore: async (storeId: string) => {
    set({ loading: true, error: null })
    try {
      const client = getCustomerClient()
      await client.post('/api/v1/customer/join', { storeId })
      await get().fetchOverview()
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Failed to join coffee shop loyalty.'
      set({ error: message, loading: false })
      throw err
    }
  },

  joinStoreBySlug: async (slugOrUrl: string) => {
    set({ loading: true, error: null })
    try {
      const client = getCustomerClient()
      let cleanSlug = slugOrUrl.trim()
      // If it's prefixed with JOIN:, strip it
      if (cleanSlug.toUpperCase().startsWith('JOIN:')) {
        cleanSlug = cleanSlug.slice(5).trim()
      }
      // If it's a URL, extract path
      try {
        if (cleanSlug.startsWith('http://') || cleanSlug.startsWith('https://')) {
          const parsed = new URL(cleanSlug)
          const segments = parsed.pathname.split('/').filter(Boolean)
          const storeIdx = segments.indexOf('store')
          if (storeIdx !== -1 && segments[storeIdx + 1]) {
            cleanSlug = segments[storeIdx + 1]
          } else if (segments.length > 0) {
            cleanSlug = segments[segments.length - 1]
          }
        } else {
          cleanSlug = cleanSlug
            .replace(/^https?:\/\/[^/]+\/store\//i, '')
            .replace(/^\/?store\//i, '')
            .replace(/^fidely\.app\/store\//i, '')
            .split('?')[0]
            .split('#')[0]
            .replace(/\/.*$/, '')
            .trim()
        }
      } catch {
        cleanSlug = cleanSlug.split('?')[0].split('/')[0].trim()
      }

      if (!cleanSlug) {
        throw new Error('Please enter a valid store link or identifier.')
      }

      const res = await fetch(`${getApiBaseUrl()}/api/v1/customer/store/${encodeURIComponent(cleanSlug)}`)
      if (!res.ok) {
        throw new Error(`Store "${cleanSlug}" not found. Please verify the link.`)
      }
      const storeData = await res.json()
      await client.post('/api/v1/customer/join', { storeId: storeData.id })
      await get().fetchOverview()
      return storeData
    } catch (err: any) {
      const message = err instanceof ApiError ? err.message : err.message || 'Failed to join coffee shop.'
      set({ error: message, loading: false })
      throw new Error(message)
    }
  },

  refreshQrToken: async (membershipId: string): Promise<string> => {
    try {
      const client = getCustomerClient()
      const { data } = await client.post<{
        membershipId: string
        qrCodeToken: string
        updatedAt: string
      }>(`/api/v1/customer/memberships/${encodeURIComponent(membershipId)}/refresh-qr`)

      const newQrToken = data.qrCodeToken
      set((state) => {
        const updatedMemberships = state.memberships.map((m) =>
          m.id === membershipId ? { ...m, qrCodeToken: newQrToken } : m
        )
        const updatedActive =
          state.activeMembership?.id === membershipId
            ? { ...state.activeMembership, qrCodeToken: newQrToken }
            : state.activeMembership
        return {
          memberships: updatedMemberships,
          activeMembership: updatedActive,
        }
      })
      return newQrToken
    } catch (err: any) {
      const message = err instanceof ApiError ? err.message : err.message || 'Failed to refresh QR code.'
      throw new Error(message)
    }
  },
}))


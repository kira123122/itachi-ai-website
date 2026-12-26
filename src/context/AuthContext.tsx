import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

export const LICENSING_API_URL = (
  import.meta.env.VITE_LICENSING_API_URL || 'https://itachi-licensing-api.drexitachi.workers.dev'
).replace(/\/+$/, '');

export interface CustomerProfile {
  id?: string;
  name: string;
  email: string;
  phone?: string | null;
  email_verified?: number;
  created_at?: string;
}

export interface PortalLicense {
  id: string;
  key_prefix: string;
  status: string;
  duration_type: string;
  plan_id: string;
  license_type: string;
  activated_at: string | null;
  expires_at: string | null;
  created_at?: string;
  device_name: string | null;
  os_version: string | null;
  last_validated_at?: string | null;
}

export interface PortalOrder {
  id: string;
  product_id?: string;
  product_name: string;
  plan_id: string;
  duration_days?: number;
  base_amount_paise?: number;
  discount_code?: string | null;
  discount_paise?: number;
  final_amount_paise: number;
  status: string;
  submitted_utr?: string | null;
  created_at: string;
}

export interface AvailablePlan {
  plan_id: 'starter' | 'pro' | 'ultimate';
  name: string;
  price_inr: number;
  amount_paise: number;
  duration_days: number;
}

interface AuthContextValue {
  loading: boolean;
  customer: CustomerProfile | null;
  orders: PortalOrder[];
  licenses: PortalLicense[];
  availablePlans: AvailablePlan[];
  refreshSession: () => Promise<boolean>;
  logout: () => Promise<void>;
  logoutAll: () => Promise<void>;
  updateProfileName: (name: string) => Promise<{ ok: boolean; message?: string }>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function sanitizeReturnTo(raw: string | null | undefined, fallback = '/portal'): string {
  const val = String(raw || '').trim();
  if (!val || !val.startsWith('/') || val.startsWith('//') || val.includes('://')) {
    return fallback;
  }
  return val;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [customer, setCustomer] = useState<CustomerProfile | null>(null);
  const [orders, setOrders] = useState<PortalOrder[]>([]);
  const [licenses, setLicenses] = useState<PortalLicense[]>([]);
  const [availablePlans, setAvailablePlans] = useState<AvailablePlan[]>([]);

  const refreshSession = useCallback(async (): Promise<boolean> => {
    try {
      const r = await fetch(`${LICENSING_API_URL}/v1/portal/me`, { credentials: 'include' });
      if (!r.ok) {
        setCustomer(null);
        setOrders([]);
        setLicenses([]);
        return false;
      }
      const d = await r.json();
      if (d?.ok && d.customer) {
        setCustomer(d.customer);
        setOrders(Array.isArray(d.orders) ? d.orders : []);
        setLicenses(Array.isArray(d.licenses) ? d.licenses : []);
        setAvailablePlans(Array.isArray(d.available_plans) ? d.available_plans : []);
        return true;
      }
      setCustomer(null);
      return false;
    } catch {
      setCustomer(null);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  const logout = useCallback(async () => {
    try {
      await fetch(`${LICENSING_API_URL}/v1/portal/logout`, {
        method: 'POST',
        credentials: 'include',
      });
    } finally {
      setCustomer(null);
      setOrders([]);
      setLicenses([]);
    }
  }, []);

  const logoutAll = useCallback(async () => {
    try {
      await fetch(`${LICENSING_API_URL}/v1/portal/logout-all`, {
        method: 'POST',
        credentials: 'include',
      });
    } finally {
      setCustomer(null);
      setOrders([]);
      setLicenses([]);
    }
  }, []);

  const updateProfileName = useCallback(async (name: string): Promise<{ ok: boolean; message?: string }> => {
    try {
      const r = await fetch(`${LICENSING_API_URL}/v1/portal/profile`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name }),
      });
      const d = await r.json();
      if (r.ok && d?.ok) {
        await refreshSession();
        return { ok: true };
      }
      return { ok: false, message: d?.message || 'Unable to update profile.' };
    } catch {
      return { ok: false, message: 'Network error while updating profile.' };
    }
  }, [refreshSession]);

  return (
    <AuthContext.Provider
      value={{
        loading,
        customer,
        orders,
        licenses,
        availablePlans,
        refreshSession,
        logout,
        logoutAll,
        updateProfileName,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

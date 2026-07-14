import {
  ErrorCode,
  fetchProducts,
  finishTransaction,
  hasActiveSubscriptions,
  initConnection,
  purchaseUpdatedListener,
  requestPurchase,
  restorePurchases,
} from 'expo-iap';
import type { ProductSubscription, Purchase } from 'expo-iap';
import { Entitlement } from './types';

export const MONTHLY_ID = 'com.timurgulyi.learninglezu.monthly';
export const YEARLY_ID = 'com.timurgulyi.learninglezu.yearly';
export const PRODUCT_IDS = [MONTHLY_ID, YEARLY_ID];

// Manual dev/testing override: treats the user as subscribed without talking
// to StoreKit. Flip by hand while developing only — never ship true.
const BYPASS = false;

let connecting: Promise<void> | null = null;
let finishListener: { remove: () => void } | null = null;

// Idempotent connect. Also installs a listener that finishes every
// transaction StoreKit delivers (purchases, renewals, restores) — with no
// backend there is nothing to validate, and entitlement truth comes from
// hasActiveSubscriptions (StoreKit 2 current entitlements), not from the
// transactions themselves.
function ensureConnection(): Promise<void> {
  if (!connecting) {
    connecting = (async () => {
      try {
        await initConnection();
        finishListener ??= purchaseUpdatedListener((purchase: Purchase) => {
          finishTransaction({ purchase }).catch(() => {});
        });
      } catch (e) {
        connecting = null; // allow a retry on the next call
        throw e;
      }
    })();
  }
  return connecting;
}

export async function getProducts(): Promise<ProductSubscription[]> {
  await ensureConnection();
  const products =
    (await fetchProducts({ skus: PRODUCT_IDS, type: 'subs' })) ?? [];
  // We requested type 'subs' for subscription-only ids.
  return products as ProductSubscription[];
}

// Resolves when the App Store reports the purchase complete; rejects on
// failure or user cancellation (see isUserCancelled).
export async function purchase(productId: string): Promise<void> {
  await ensureConnection();
  await requestPurchase({
    request: { apple: { sku: productId } },
    type: 'subs',
  });
}

// Syncs with the App Store and returns the resulting entitlement status.
export async function restore(): Promise<boolean> {
  await ensureConnection();
  await restorePurchases();
  return checkEntitlement();
}

// True if any subscription in the group is currently active. On iOS this is
// backed by StoreKit 2 current entitlements, so trials count as active.
export async function checkEntitlement(): Promise<boolean> {
  if (BYPASS) return true;
  await ensureConnection();
  return hasActiveSubscriptions(PRODUCT_IDS);
}

export function entitlementNow(active: boolean): Entitlement {
  return { active, checkedAt: new Date().toISOString() };
}

export function isUserCancelled(e: unknown): boolean {
  return (
    !!e &&
    typeof e === 'object' &&
    (e as { code?: string }).code === ErrorCode.UserCancelled
  );
}

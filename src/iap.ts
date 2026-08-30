// Currently inert: FREE_MODE (below) short-circuits checkEntitlement() and
// entitlementNow() to always report an active entitlement, so this module's
// StoreKit purchase/restore flow never actually runs, and the UI has no
// remaining entry point into PaywallScreen (see its top-of-file comment). To
// bring monetization back: flip FREE_MODE to false here, and restore the
// 'paywall' screen state + render branch in App.tsx plus an entry point that
// navigates to it (e.g. re-add the "Support the developer" row in
// SettingsScreen.tsx).
import {
  ErrorCode,
  fetchProducts,
  finishTransaction,
  hasActiveSubscriptions,
  initConnection,
  purchaseErrorListener,
  purchaseUpdatedListener,
  requestPurchase,
  restorePurchases,
} from 'expo-iap';
import type {
  ExpoPurchaseError,
  ProductSubscription,
  Purchase,
} from 'expo-iap';
import { Entitlement } from './types';

export const MONTHLY_ID = 'com.timurgulyi.learninglezu.monthly';
export const YEARLY_ID = 'com.timurgulyi.learninglezu.yearly';
export const PRODUCT_IDS = [MONTHLY_ID, YEARLY_ID];

// Manual dev/testing override: treats the user as subscribed without talking
// to StoreKit. Flip by hand while developing only — never ship true.
const BYPASS = false;

// Learning Lezu is currently free: every user is treated as entitled and the
// paywall is never forced. The purchase flow itself (this file) still exists
// but has no UI entry point anymore (see top-of-file comment), so
// monetisation can be switched back on by flipping this to false plus
// restoring an entry point (plus a new build — this is compiled in, there is
// no remote switch).
export const FREE_MODE = true;

let connecting: Promise<void> | null = null;
let finishListener: { remove: () => void } | null = null;
let errorListener: { remove: () => void } | null = null;

// Optional observer for purchase errors StoreKit delivers as events (real
// failures and deferred "Ask to Buy" approvals) rather than as a rejection
// from requestPurchase(). The paywall registers one so it can tell a pending
// approval apart from an outright failure.
let purchaseErrorHandler: ((error: ExpoPurchaseError) => void) | null = null;

export function setPurchaseErrorHandler(
  handler: ((error: ExpoPurchaseError) => void) | null
): void {
  purchaseErrorHandler = handler;
}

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
        // Surface purchase failures / deferrals explicitly instead of letting
        // them fall through to the generic "Almost there" path.
        errorListener ??= purchaseErrorListener((error: ExpoPurchaseError) => {
          purchaseErrorHandler?.(error);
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
  if (FREE_MODE) return true;
  if (BYPASS) return true;
  await ensureConnection();
  return hasActiveSubscriptions(PRODUCT_IDS);
}

// After requestPurchase() resolves, the StoreKit 2 current-entitlement
// snapshot can lag the transaction by a moment — so a single immediate
// checkEntitlement() may still report inactive for a purchase that just
// succeeded. Poll a few times with a short delay and resolve true as soon as
// the entitlement shows up; resolve false only once every attempt has failed.
export async function pollEntitlement(
  attempts = 6,
  intervalMs = 700
): Promise<boolean> {
  for (let i = 0; i < attempts; i++) {
    if (await checkEntitlement()) return true;
    if (i < attempts - 1) {
      await new Promise((resolve) => setTimeout(resolve, intervalMs));
    }
  }
  return false;
}

export function entitlementNow(active: boolean): Entitlement {
  return { active: FREE_MODE ? true : active, checkedAt: new Date().toISOString() };
}

export function isUserCancelled(e: unknown): boolean {
  return (
    !!e &&
    typeof e === 'object' &&
    (e as { code?: string }).code === ErrorCode.UserCancelled
  );
}

// A deferred purchase (Family Sharing "Ask to Buy", or a pending payment) is
// not a failure — it is awaiting approval, and entitlement will arrive later.
// Distinguished so the paywall can show a waiting-for-approval message rather
// than a purchase-failed error.
export function isPurchaseDeferred(e: unknown): boolean {
  const code =
    !!e && typeof e === 'object'
      ? (e as { code?: string }).code
      : undefined;
  return code === ErrorCode.DeferredPayment || code === ErrorCode.Pending;
}

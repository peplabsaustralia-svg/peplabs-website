import { type ShippingMethod, shippingMethods, siteConfig } from "@/data/site";

export type ShippingMethodId = ShippingMethod["id"];

/**
 * Returns the shipping method config for a given ID, defaulting to "normal".
 */
export function getShippingMethod(id: ShippingMethodId): ShippingMethod {
  return shippingMethods.find((m) => m.id === id) ?? shippingMethods[1];
}

/**
 * Returns true when the cart qualifies for free shipping on the given method.
 */
export function qualifiesForFreeShipping(
  totalQuantity: number,
  methodId: ShippingMethodId = "normal",
): boolean {
  const method = getShippingMethod(methodId);
  return method.freeThreshold !== null && totalQuantity >= method.freeThreshold;
}

/**
 * Returns the shipping amount (in AUD) for a given method and quantity.
 * Zero when the method is inherently free (pickup) or the free-shipping threshold is met.
 */
export function calculateShippingAud(
  totalQuantity: number,
  methodId: ShippingMethodId = "normal",
): number {
  const method = getShippingMethod(methodId);
  if (method.rateAud === 0) return 0;
  return qualifiesForFreeShipping(totalQuantity, methodId) ? 0 : method.rateAud;
}

/**
 * Returns how many more items are needed to unlock free shipping on the given method.
 * Zero when the threshold has already been met, or null if the method has no free threshold.
 */
export function itemsUntilFreeShipping(
  totalQuantity: number,
  methodId: ShippingMethodId = "normal",
): number | null {
  const method = getShippingMethod(methodId);
  if (method.freeThreshold === null) return null;
  return Math.max(0, method.freeThreshold - totalQuantity);
}

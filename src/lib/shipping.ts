import { siteConfig } from "@/data/site";

/**
 * Returns true when the cart qualifies for free shipping.
 */
export function qualifiesForFreeShipping(totalQuantity: number): boolean {
  return totalQuantity >= siteConfig.freeShippingThreshold;
}

/**
 * Returns the shipping amount (in AUD) for a given total quantity.
 * Zero when qualifying for free shipping, otherwise the flat rate.
 */
export function calculateShippingAud(totalQuantity: number): number {
  return qualifiesForFreeShipping(totalQuantity) ? 0 : siteConfig.shippingRateAud;
}

/**
 * Returns how many more items are needed to unlock free shipping.
 * Zero when the threshold has already been met.
 */
export function itemsUntilFreeShipping(totalQuantity: number): number {
  return Math.max(0, siteConfig.freeShippingThreshold - totalQuantity);
}

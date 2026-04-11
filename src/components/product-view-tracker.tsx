"use client";

import { useEffect } from "react";

import { trackViewItem, type TrackableProduct } from "@/lib/analytics";

/**
 * Fires the GA4 view_item event on mount. Used on /products/[id].
 */
export function ProductViewTracker({ product }: { product: TrackableProduct }) {
  useEffect(() => {
    trackViewItem(product);
    // Only run on mount — product is stable within a page render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  return null;
}

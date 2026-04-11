"use client";

import { useEffect } from "react";

import { trackViewItemList, type TrackableProduct } from "@/lib/analytics";

/**
 * Fires the GA4 view_item_list event on mount. Used on /products.
 */
export function ProductListTracker({
  products,
  listName,
}: {
  products: TrackableProduct[];
  listName: string;
}) {
  useEffect(() => {
    trackViewItemList(products, listName);
    // Only run on mount — product list is stable within a page render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}

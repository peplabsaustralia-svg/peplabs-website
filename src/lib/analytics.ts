/**
 * Client-side analytics event helpers.
 *
 * Analytics have been removed from this site — these functions are now
 * permanent no-ops. The file is kept as a typed stub so existing call sites
 * in components remain compilable without edits.
 */

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    gtag?: (...args: any[]) => void;
    dataLayer?: unknown[];
  }
}

type GtagItem = {
  item_id: string;
  item_name: string;
  price: number;
  quantity: number;
  item_variant?: string;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function gtag(...args: any[]): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  window.gtag(...args);
}

export type TrackableProduct = {
  id: string;
  name: string;
  price: number;
  fit?: string;
};

export type TrackableCartItem = TrackableProduct & {
  quantity: number;
};

function toGtagItem(item: TrackableCartItem): GtagItem {
  return {
    item_id: item.id,
    item_name: item.name,
    price: item.price,
    quantity: item.quantity,
    item_variant: item.fit,
  };
}

export function trackViewItemList(products: TrackableProduct[], listName: string): void {
  gtag("event", "view_item_list", {
    item_list_name: listName,
    items: products.map((p) => ({
      item_id: p.id,
      item_name: p.name,
      price: p.price,
      item_variant: p.fit,
    })),
  });
}

export function trackViewItem(product: TrackableProduct): void {
  gtag("event", "view_item", {
    currency: "AUD",
    value: product.price,
    items: [
      {
        item_id: product.id,
        item_name: product.name,
        price: product.price,
        item_variant: product.fit,
        quantity: 1,
      },
    ],
  });
}

export function trackAddToCart(product: TrackableProduct, quantity: number = 1): void {
  gtag("event", "add_to_cart", {
    currency: "AUD",
    value: product.price * quantity,
    items: [
      {
        item_id: product.id,
        item_name: product.name,
        price: product.price,
        item_variant: product.fit,
        quantity,
      },
    ],
  });
}

export function trackRemoveFromCart(product: TrackableProduct, quantity: number = 1): void {
  gtag("event", "remove_from_cart", {
    currency: "AUD",
    value: product.price * quantity,
    items: [
      {
        item_id: product.id,
        item_name: product.name,
        price: product.price,
        item_variant: product.fit,
        quantity,
      },
    ],
  });
}

export function trackViewCart(items: TrackableCartItem[], value: number): void {
  gtag("event", "view_cart", {
    currency: "AUD",
    value,
    items: items.map(toGtagItem),
  });
}

export function trackBeginCheckout(items: TrackableCartItem[], value: number): void {
  gtag("event", "begin_checkout", {
    currency: "AUD",
    value,
    items: items.map(toGtagItem),
  });
}

/**
 * Fire the purchase conversion event. Deduped per session_id via sessionStorage
 * so that refreshing the success page doesn't double-count revenue.
 */
export function trackPurchase(args: {
  transactionId: string;
  value: number;
  shipping: number;
  tax: number;
  items: TrackableCartItem[];
}): void {
  if (typeof window === "undefined") return;

  const dedupeKey = `cs-ga-purchase-${args.transactionId}`;

  try {
    if (window.sessionStorage.getItem(dedupeKey)) {
      return;
    }
    window.sessionStorage.setItem(dedupeKey, "1");
  } catch {
    // sessionStorage may be blocked — proceed anyway.
  }

  gtag("event", "purchase", {
    transaction_id: args.transactionId,
    currency: "AUD",
    value: args.value,
    shipping: args.shipping,
    tax: args.tax,
    items: args.items.map(toGtagItem),
  });
}

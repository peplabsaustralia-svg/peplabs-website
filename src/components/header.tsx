"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";

import { BrandLogo } from "@/components/brand-logo";
import { navigation } from "@/data/site";
import { useCart } from "@/components/cart-provider";

export function Header() {
  const pathname = usePathname();
  const { totalItems, isHydrated, openCart } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/8 bg-[rgba(247,245,241,0.90)] backdrop-blur-xl">
      <div className="page-shell">
        <div className="flex h-16 items-center justify-between gap-3 sm:gap-6">
          <Link href="/" className="shrink-0 origin-left scale-[0.9] sm:scale-100">
            <BrandLogo showAnnouncement={false} iconSize="sm" />
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navigation.map((link) => {
              const isActive =
                pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[var(--brand-primary)]"
                      : "text-black/55 hover:text-black"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((current) => !current)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-site-nav"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              className="inline-flex items-center justify-center rounded-[10px] border border-black/10 bg-white p-2.5 text-black shadow-sm transition hover:bg-white/80 md:hidden"
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={openCart}
              aria-label={
                isHydrated && totalItems > 0
                  ? `Open cart (${totalItems} ${totalItems === 1 ? "item" : "items"})`
                  : "Open cart"
              }
              className="inline-flex items-center gap-2 rounded-[10px] border border-black/10 bg-white px-3 py-2 text-sm font-medium text-black shadow-sm transition hover:bg-white/80 sm:px-4"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Cart</span>
              {isHydrated && totalItems > 0 && (
                <span className="rounded-[10px] bg-[var(--gold)] px-2 py-0.5 text-xs font-semibold text-[var(--brand-primary)]">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {isMobileMenuOpen ? (
          <nav id="mobile-site-nav" className="border-t border-black/8 py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {navigation.map((link) => {
                const isActive =
                  pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[rgba(201,163,77,0.16)] text-[var(--brand-primary)]"
                        : "text-black/70 hover:bg-white/70 hover:text-black"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
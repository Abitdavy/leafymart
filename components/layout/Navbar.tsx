"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Search, ShoppingCart, User, Leaf, Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const cartCount = 0;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between h-16 gap-4">
          {/* ── Logo ────────────────────────────────────────── */}
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0"
            aria-label="LeafyMart home"
          >
            <div className="w-8 h-8 bg-brand-lightGreen rounded-lg flex items-center justify-center">
              <Leaf className="w-5 h-5 text-brand-green" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold text-brand-text">
              Leafy<span className="text-brand-green">Mart</span>
            </span>
          </Link>

          {/* ── Desktop Nav Links ────────────────────────────── */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150
                      ${
                        isActive
                          ? "text-brand-green border-b-2 border-brand-green"
                          : "text-brand-muted hover:text-brand-green hover:bg-brand-lightGreen"
                      }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* ── Search Bar ──────────────────────────────────── */}
          <div
            role="search"
            className="hidden sm:flex flex-1 max-w-xs lg:max-w-sm items-center bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 gap-2 focus-within:border-brand-greenBorder focus-within:bg-white transition-colors"
          >
            <Search
              className="w-4 h-4 text-gray-400 shrink-0"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Search products..."
              aria-label="Search products"
              className="flex-1 bg-transparent text-sm text-brand-text placeholder-gray-400 outline-none"
            />
          </div>

          {/* ── Icons ───────────────────────────────────────── */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              aria-label="User account"
              className="p-2 rounded-xl text-brand-muted hover:text-brand-green hover:bg-brand-lightGreen transition-colors"
            >
              <User className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              aria-label={
                cartCount > 0 ? `Cart, ${cartCount} items` : "Cart, empty"
              }
              className="relative p-2 rounded-xl text-brand-muted hover:text-brand-green hover:bg-brand-lightGreen transition-colors"
            >
              <ShoppingCart className="w-5 h-5" aria-hidden="true" />
              {cartCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 -right-0.5 bg-brand-green text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center leading-none"
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-xl text-brand-muted hover:text-brand-green hover:bg-brand-lightGreen transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* ── Mobile Menu ─────────────────────────────────────── */}
        {mobileOpen && (
          <div
            id="mobile-menu"
            className="md:hidden border-t border-gray-100 py-4 space-y-1"
          >
            {/* Mobile search */}
            <div
              role="search"
              className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 gap-2 mb-3"
            >
              <Search
                className="w-4 h-4 text-gray-400 shrink-0"
                aria-hidden="true"
              />
              <input
                type="search"
                placeholder="Search products..."
                aria-label="Search products"
                className="flex-1 bg-transparent text-sm text-brand-text placeholder-gray-400 outline-none"
              />
            </div>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "text-brand-green bg-brand-lightGreen"
                      : "text-brand-muted hover:text-brand-green hover:bg-brand-lightGreen"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
}

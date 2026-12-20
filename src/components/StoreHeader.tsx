import React, { useEffect, useRef, useState } from 'react';
import {
  LayoutDashboard,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
  Heart,
  Calendar,
  Package,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { ProductCategory } from '../types';

const NAV_ITEMS: { label: string; category?: ProductCategory }[] = [
  { label: 'Necklaces', category: 'Necklaces' },
  { label: 'Rings', category: 'Rings' },
  { label: 'Earrings', category: 'Earrings' },
  { label: 'Bracelets', category: 'Bracelets' },
  { label: 'Collections' },
];

export function StoreHeader() {
  const {
    route,
    navigate,
    cartCount,
    filters,
    wishlist,
    openBooking,
  } = useStore();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState(filters.searchQuery);
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSearchValue(filters.searchQuery);
  }, [filters.searchQuery]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('shop', { search: searchValue.trim() });
    setSearchOpen(false);
    setMobileMenuOpen(false);
  };

  const handleNavClick = (category?: ProductCategory) => {
    if (category) {
      navigate('shop', { category, search: '' });
    } else {
      navigate('shop', { search: '' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-surface/95 backdrop-blur-sm border-b border-outline-variant no-print">
      <nav
        aria-label="Main Navigation"
        className="flex justify-between items-center w-full max-w-7xl mx-auto px-4 sm:px-8 py-4 gap-4"
      >
        {/* Left: Mobile Menu + Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-1.5 -ml-1.5 text-on-surface-variant hover:text-primary transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-editorial text-[24px] sm:text-[28px] leading-none font-medium text-on-surface tracking-[0.18em] uppercase whitespace-nowrap shrink-0 hover:text-primary transition-colors"
          >
            BAZAAR
          </button>
        </div>

        {/* Center Navigation Links (Desktop) */}
        <div className="hidden md:flex items-center gap-7 lg:gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive =
              route === 'shop' &&
              (item.category
                ? filters.categories.length === 1 && filters.categories[0] === item.category
                : filters.categories.length === 0);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.category)}
                className={`text-[13px] tracking-[0.04em] font-medium whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors duration-200 ${
                  isActive
                    ? 'text-primary border-primary'
                    : 'text-on-surface-variant border-transparent hover:text-primary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Right Search & Actions */}
        <div className="flex items-center gap-4 sm:gap-5 shrink-0">
          <form
            onSubmit={handleSearchSubmit}
            className="hidden lg:flex items-center border-b border-outline-variant focus-within:border-primary-container transition-colors duration-200 pb-1"
          >
            <Search className="w-4 h-4 text-on-surface-variant mr-2 shrink-0 stroke-[1.6]" />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search fine jewelry..."
              aria-label="Search fine jewelry"
              className="bg-transparent border-none p-0 text-[13px] text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none w-36 xl:w-44"
            />
          </form>

          <button
            type="button"
            aria-label="Search"
            onClick={() => setSearchOpen((v) => !v)}
            className="lg:hidden text-on-surface-variant hover:text-primary transition-colors"
          >
            <Search className="w-[20px] h-[20px] stroke-[1.6]" />
          </button>

          {/* Account / Admin Menu */}
          <div className="relative" ref={accountRef}>
            <button
              type="button"
              aria-label="Account and Admin Portal"
              onClick={() => setAccountOpen((v) => !v)}
              className={`text-on-surface-variant hover:text-primary transition-colors flex items-center ${
                accountOpen ? 'text-primary' : ''
              }`}
            >
              <User className="w-[21px] h-[21px] stroke-[1.6]" />
            </button>

            {accountOpen && (
              <div className="absolute right-0 mt-3 w-64 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-lg py-2 z-50 animate-fade-in">
                <div className="px-4 py-2.5 border-b border-outline-variant/50">
                  <p className="font-editorial text-sm text-on-surface">Private Client & Maison</p>
                  <p className="text-[11px] text-on-surface-variant mt-0.5">
                    Saved pieces: <span className="tabular-nums">{wishlist.length}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAccountOpen(false);
                    openBooking();
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-left text-[13px] text-on-surface hover:bg-surface-container-low transition-colors"
                >
                  <Calendar className="w-4 h-4 text-primary stroke-[1.6]" />
                  <span>Book Private Viewing</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAccountOpen(false);
                    navigate('confirmation');
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-left text-[13px] text-on-surface hover:bg-surface-container-low transition-colors"
                >
                  <Package className="w-4 h-4 text-primary stroke-[1.6]" />
                  <span>Latest Order Receipt</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAccountOpen(false);
                    navigate('shop', { search: '' });
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-left text-[13px] text-on-surface hover:bg-surface-container-low transition-colors"
                >
                  <Heart className="w-4 h-4 text-primary stroke-[1.6]" />
                  <span>Explore Collections</span>
                </button>
                <div className="my-1.5 border-t border-outline-variant/50" />
                <button
                  type="button"
                  onClick={() => {
                    setAccountOpen(false);
                    navigate('admin-dashboard');
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-left text-[13px] font-medium text-secondary hover:bg-surface-container-low transition-colors"
                >
                  <LayoutDashboard className="w-4 h-4 stroke-[1.75]" />
                  <span>Open Admin Portal</span>
                </button>
              </div>
            )}
          </div>

          {/* Shopping Bag */}
          <button
            type="button"
            aria-label="Shopping Bag"
            onClick={() => navigate('cart')}
            className={`relative transition-colors ${
              route === 'cart' ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <ShoppingBag className="w-[21px] h-[21px] stroke-[1.6]" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-secondary text-on-secondary text-[10px] font-medium min-w-[17px] h-[17px] px-1 rounded-full flex items-center justify-center tabular-nums leading-none">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Expandable Mobile/Tablet Search Bar */}
      {searchOpen && (
        <div className="lg:hidden border-t border-outline-variant/50 bg-surface px-4 sm:px-8 py-3 animate-fade-in">
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-3 max-w-7xl mx-auto">
            <Search className="w-4 h-4 text-on-surface-variant shrink-0" />
            <input
              autoFocus
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search necklaces, emerald rings, pearls..."
              className="flex-1 bg-transparent border-b border-outline-variant focus:border-primary py-1.5 text-sm text-on-surface focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-1.5 bg-on-surface text-surface text-xs font-medium rounded-lg hover:bg-secondary transition-colors whitespace-nowrap"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-outline-variant/60 bg-surface px-4 py-4 space-y-1 animate-fade-in">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.category)}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium text-on-surface hover:bg-surface-container-low hover:text-primary rounded-lg transition-colors"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 mt-2 border-t border-outline-variant/50">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('admin-dashboard');
              }}
              className="flex items-center gap-2 w-full text-left px-3 py-2.5 text-sm font-medium text-secondary hover:bg-surface-container-low rounded-lg transition-colors"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Admin Portal</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

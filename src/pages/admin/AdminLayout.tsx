import React, { useState } from 'react';
import {
  BarChart3,
  LayoutDashboard,
  Menu,
  Package,
  ReceiptText,
  Settings,
  Store,
  Users,
  X,
} from 'lucide-react';
import { JewelryImage } from '../../components/JewelryImage';
import { useStore } from '../../context/StoreContext';
import { ADMIN_MONOGRAM_IMAGE } from '../../data/seed';
import type { RouteName } from '../../types';

const NAV_ITEMS: { id: RouteName; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'admin-dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'admin-products', label: 'Products', icon: Package },
  { id: 'admin-orders', label: 'Orders', icon: ReceiptText },
  { id: 'admin-customers', label: 'Customers', icon: Users },
  { id: 'admin-analytics', label: 'Analytics', icon: BarChart3 },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const { route, navigate } = useStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNav = (target: RouteName) => {
    navigate(target);
    setSidebarOpen(false);
  };

  return (
    <div className="flex min-h-screen w-full bg-background text-on-background">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-on-surface/25 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SideNavBar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-60 shrink-0 bg-surface-container-low border-r border-outline-variant transform transition-transform duration-200 ease-out no-print ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col justify-between h-full p-6">
          <div>
            {/* Brand Header */}
            <div className="flex items-center justify-between mb-10">
              <button
                type="button"
                onClick={() => handleNav('admin-dashboard')}
                className="flex items-center gap-3 text-left"
              >
                <div className="w-9 h-9 rounded-lg bg-primary-container/30 border border-outline-variant overflow-hidden shrink-0">
                  <JewelryImage
                    src={ADMIN_MONOGRAM_IMAGE}
                    alt="BAZAAR monogram"
                    fallbackLabel="B"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-editorial text-[20px] leading-none text-on-surface tracking-[0.14em] uppercase">
                    BAZAAR
                  </div>
                  <p className="text-[11px] font-medium text-on-surface-variant mt-1">
                    Admin Portal
                  </p>
                </div>
              </button>
              <button
                type="button"
                aria-label="Close sidebar"
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden text-on-surface-variant hover:text-on-surface"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Primary Navigation */}
            <nav aria-label="Admin Navigation" className="space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = route === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`w-full flex items-center gap-3 py-2.5 pr-3 text-[13px] font-medium transition-colors duration-200 rounded-r-lg ${
                      isActive
                        ? 'text-primary border-l-2 border-primary pl-3 bg-surface-container/60'
                        : 'text-on-surface-variant pl-3.5 hover:bg-surface-container hover:text-on-surface rounded-lg'
                    }`}
                  >
                    <Icon className="w-[18px] h-[18px] stroke-[1.7] shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Footer Navigation */}
          <div className="pt-6 border-t border-outline-variant/60 space-y-1.5">
            <button
              type="button"
              onClick={() => handleNav('admin-settings')}
              className={`w-full flex items-center gap-3 py-2 pr-3 pl-3.5 rounded-lg text-[13px] font-medium transition-colors duration-200 ${
                route === 'admin-settings'
                  ? 'text-primary bg-surface-container/60'
                  : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
              }`}
            >
              <Settings className="w-[18px] h-[18px] stroke-[1.7]" />
              <span>Settings</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="w-full flex items-center gap-3 py-2 pr-3 pl-3.5 rounded-lg text-[13px] font-medium text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors duration-200"
            >
              <Store className="w-[18px] h-[18px] stroke-[1.7]" />
              <span>Storefront</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Admin Top Bar */}
        <div className="lg:hidden sticky top-0 z-20 flex items-center justify-between px-4 py-3 bg-surface/95 backdrop-blur-xs border-b border-outline-variant/60 no-print">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setSidebarOpen(true)}
              className="p-1.5 -ml-1.5 text-on-surface hover:bg-surface-container rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-editorial text-[18px] tracking-[0.12em] uppercase text-on-surface">
              BAZAAR Admin
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate('home')}
            className="text-[12px] font-medium text-primary hover:underline"
          >
            Storefront
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}

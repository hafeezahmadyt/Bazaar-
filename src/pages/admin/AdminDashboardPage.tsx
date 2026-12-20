import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  Diamond,
  Package,
  ShoppingBag,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { JewelryImage } from '../../components/JewelryImage';
import { useStore } from '../../context/StoreContext';
import { ADMIN_AVATAR_IMAGE, REVENUE_CHART_DATA } from '../../data/seed';
import type { OrderStatus } from '../../types';
import { formatPKR } from '../../utils/format';

function getOrderBadgeClass(status: OrderStatus): string {
  switch (status) {
    case 'Delivered':
      return 'bg-secondary-container text-on-secondary-fixed-variant';
    case 'Shipped':
    case 'Processing':
      return 'bg-primary-fixed text-on-primary-fixed-variant';
    case 'Cancelled':
      return 'bg-error-container text-on-error-container';
    default:
      return 'bg-surface-container text-on-surface-variant';
  }
}

export function AdminDashboardPage() {
  const { products, orders, navigate } = useStore();
  const [dateRange, setDateRange] = useState<'30d' | '90d' | 'ytd'>('30d');
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  const chart = REVENUE_CHART_DATA[dateRange];

  const lowStockProducts = useMemo(
    () => products.filter((p) => p.stock <= 3).sort((a, b) => a.stock - b.stock),
    [products],
  );

  const recentOrders = orders.slice(0, 5);

  const categoryShares = useMemo(() => {
    const totals: Record<string, number> = {
      Necklaces: 0,
      Rings: 0,
      Earrings: 0,
      Bracelets: 0,
    };
    products.forEach((p) => {
      if (p.category === 'Necklaces' || p.category === 'Bridal') totals.Necklaces += p.price;
      else if (p.category === 'Rings') totals.Rings += p.price;
      else if (p.category === 'Earrings') totals.Earrings += p.price;
      else totals.Bracelets += p.price;
    });
    const sum = Object.values(totals).reduce((a, b) => a + b, 0) || 1;
    return [
      { name: 'Necklaces', pct: Math.round((totals.Necklaces / sum) * 100), color: '#735b25' },
      { name: 'Rings', pct: Math.round((totals.Rings / sum) * 100), color: '#3e665a' },
      { name: 'Earrings', pct: Math.round((totals.Earrings / sum) * 100), color: '#c8a96b' },
      { name: 'Bracelets', pct: Math.max(1, 100 - Math.round((totals.Necklaces / sum) * 100) - Math.round((totals.Rings / sum) * 100) - Math.round((totals.Earrings / sum) * 100)), color: '#d0c5b5' },
    ];
  }, [products]);

  const circumference = 2 * Math.PI * 68;
  let cumulativeOffset = 0;

  return (
    <div className="flex-1 flex flex-col animate-fade-in">
      {/* Top Header */}
      <header className="sticky top-0 z-10 bg-surface/95 backdrop-blur-sm border-b border-outline-variant/60 px-6 lg:px-8 py-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-editorial text-[28px] leading-[34px] font-medium text-on-surface">
              Executive Overview
            </h1>
            <p className="text-[14px] text-on-surface-variant hidden sm:block">
              Elegance in Every Detail — Merchandising & Atelier Performance
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <select
                aria-label="Date Range"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value as '30d' | '90d' | 'ytd')}
                className="appearance-none bg-surface-container-lowest border border-outline-variant rounded-lg pl-3.5 pr-9 py-2 text-[13px] font-medium text-on-surface focus:outline-none focus:border-primary"
              >
                <option value="30d">Last 30 Days</option>
                <option value="90d">This Quarter</option>
                <option value="ytd">Year to Date</option>
              </select>
              <ChevronDown className="w-4 h-4 text-on-surface-variant absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="flex items-center gap-3 pl-4 border-l border-outline-variant/60">
              <div className="w-9 h-9 rounded-full overflow-hidden border border-primary-container/50 shrink-0">
                <JewelryImage
                  src={ADMIN_AVATAR_IMAGE}
                  alt="Amina Tariq"
                  fallbackLabel="AT"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-[13px] font-medium text-on-surface leading-none">Amina Tariq</p>
                <p className="text-[11px] text-on-surface-variant mt-1">Chief Merchandiser</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main 12-Column Canvas */}
      <main className="flex-1 p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
        <div className="grid grid-cols-12 gap-6">
          {/* KPI 1 */}
          <div className="col-span-12 sm:col-span-6 xl:col-span-3 bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-6 hover:border-primary-container transition-colors">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                Total Revenue
              </span>
              <Wallet className="w-5 h-5 text-primary stroke-[1.6]" />
            </div>
            <div className="font-editorial text-[24px] leading-[30px] font-medium text-on-surface tabular-nums">
              {chart.revenueDisplay}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-secondary-container text-on-secondary-fixed-variant text-[11px] font-medium tabular-nums">
                <TrendingUp className="w-3 h-3" />
                {chart.revenueDelta}
              </span>
              <span className="text-[11px] text-on-surface-variant">vs. prior period</span>
            </div>
          </div>

          {/* KPI 2 */}
          <div className="col-span-12 sm:col-span-6 xl:col-span-3 bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-6 hover:border-primary-container transition-colors">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                Total Orders
              </span>
              <ShoppingBag className="w-5 h-5 text-secondary stroke-[1.6]" />
            </div>
            <div className="font-editorial text-[24px] leading-[30px] font-medium text-on-surface tabular-nums">
              {chart.ordersCount + Math.max(0, orders.length - 6)}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-surface-container text-on-surface text-[11px] font-medium tabular-nums">
                {chart.bespokeCount} bespoke pieces
              </span>
            </div>
          </div>

          {/* KPI 3 */}
          <div className="col-span-12 sm:col-span-6 xl:col-span-3 bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-6 hover:border-primary-container transition-colors">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                Average Order Value
              </span>
              <Diamond className="w-5 h-5 text-primary stroke-[1.6]" />
            </div>
            <div className="font-editorial text-[24px] leading-[30px] font-medium text-on-surface tabular-nums">
              {chart.aovDisplay}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-secondary-container text-on-secondary-fixed-variant text-[11px] font-medium tabular-nums">
                +4.2%
              </span>
              <span className="text-[11px] text-on-surface-variant">High-karat mix</span>
            </div>
          </div>

          {/* KPI 4 */}
          <div className="col-span-12 sm:col-span-6 xl:col-span-3 bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-6 hover:border-primary-container transition-colors">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                Low Stock Alerts
              </span>
              <AlertTriangle className="w-5 h-5 text-error stroke-[1.6]" />
            </div>
            <div className="font-editorial text-[24px] leading-[30px] font-medium text-on-surface tabular-nums">
              {lowStockProducts.length}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-error-container text-on-error-container text-[11px] font-medium">
                Requires restock
              </span>
            </div>
          </div>

          {/* Revenue & Sales Performance Chart (8 cols) */}
          <section className="col-span-12 lg:col-span-8 bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-[18px] font-medium text-on-surface">
                  Revenue & Sales Performance
                </h2>
                <p className="text-[13px] text-on-surface-variant">
                  Gross revenue (PKR) vs. certified bespoke volume
                </p>
              </div>
              <div className="flex items-center gap-5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary-container" />
                  <span className="text-[11px] font-medium text-on-surface-variant">
                    Revenue (PKR)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-secondary" />
                  <span className="text-[11px] font-medium text-on-surface-variant">
                    Bespoke Volume
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full h-72 relative">
              <svg
                aria-label="Revenue and Sales Performance Chart"
                className="w-full h-full overflow-visible"
                role="img"
                viewBox="0 0 760 260"
              >
                <defs>
                  <linearGradient id="goldAreaGradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#c8a96b" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#c8a96b" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <g stroke="#d0c5b5" strokeDasharray="3 3" strokeOpacity="0.45" strokeWidth="1">
                  <line x1="48" x2="740" y1="20" y2="20" />
                  <line x1="48" x2="740" y1="75" y2="75" />
                  <line x1="48" x2="740" y1="130" y2="130" />
                  <line x1="48" x2="740" y1="185" y2="185" />
                  <line strokeDasharray="0" x1="48" x2="740" y1="230" y2="230" />
                </g>
                <g className="fill-on-surface-variant text-[11px]" textAnchor="end">
                  <text x="40" y="24">Max</text>
                  <text x="40" y="79">75%</text>
                  <text x="40" y="134">50%</text>
                  <text x="40" y="189">25%</text>
                  <text x="40" y="234">0</text>
                </g>
                <path d={chart.areaPath} fill="url(#goldAreaGradient)" />
                <path
                  d={chart.revenuePath}
                  fill="none"
                  stroke="#735b25"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                />
                <path
                  d={chart.bespokePath}
                  fill="none"
                  stroke="#3e665a"
                  strokeDasharray="5 4"
                  strokeLinecap="round"
                  strokeWidth="2"
                />
                {chart.points.map((pt, idx) => (
                  <g
                    key={idx}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredPoint(idx)}
                    onMouseLeave={() => setHoveredPoint(null)}
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={hoveredPoint === idx ? 6 : 4}
                      fill={idx === chart.points.length - 1 || hoveredPoint === idx ? '#735b25' : '#fcf9f8'}
                      stroke="#735b25"
                      strokeWidth="2"
                    />
                    {hoveredPoint === idx && (
                      <g>
                        <rect
                          x={pt.x - 42}
                          y={pt.y - 32}
                          width="84"
                          height="22"
                          rx="4"
                          fill="#1c1b1b"
                        />
                        <text
                          x={pt.x}
                          y={pt.y - 17}
                          textAnchor="middle"
                          fill="#fcf9f8"
                          fontSize="11"
                          fontWeight="500"
                        >
                          {pt.value}
                        </text>
                      </g>
                    )}
                  </g>
                ))}
                <g className="fill-on-surface-variant text-[11px]" textAnchor="middle">
                  {chart.labels.map((label, idx) => (
                    <text key={label} x={chart.points[idx].x} y="250">
                      {label}
                    </text>
                  ))}
                </g>
              </svg>
            </div>
          </section>

          {/* Category Sales Breakdown Donut (4 cols) */}
          <section className="col-span-12 lg:col-span-4 bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-[18px] font-medium text-on-surface">
                Category Sales Breakdown
              </h2>
              <p className="text-[13px] text-on-surface-variant">
                Share of vault value by collection
              </p>
            </div>

            <div className="my-6 flex items-center justify-center relative">
              <svg
                aria-label="Category Sales Breakdown"
                className="w-44 h-44 -rotate-90"
                role="img"
                viewBox="0 0 180 180"
              >
                {categoryShares.map((slice) => {
                  const dash = (slice.pct / 100) * circumference;
                  const offset = -cumulativeOffset;
                  cumulativeOffset += dash;
                  return (
                    <circle
                      key={slice.name}
                      cx="90"
                      cy="90"
                      r="68"
                      fill="none"
                      stroke={slice.color}
                      strokeWidth="18"
                      strokeDasharray={`${dash} ${circumference}`}
                      strokeDashoffset={offset}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-editorial text-[22px] font-medium text-on-surface tabular-nums">
                  {dateRange === '30d' ? '14.85M' : dateRange === '90d' ? '45.3M' : '72.8M'}
                </span>
                <span className="text-[11px] text-on-surface-variant">PKR Total</span>
              </div>
            </div>

            <div className="space-y-3">
              {categoryShares.map((slice) => (
                <div key={slice.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: slice.color }}
                    />
                    <span className="text-[14px] text-on-surface">{slice.name}</span>
                  </div>
                  <span className="text-[13px] font-medium text-on-surface tabular-nums">
                    {slice.pct}%
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Orders Table (8 cols) */}
          <section className="col-span-12 lg:col-span-8 bg-surface-container-lowest border border-outline-variant/60 rounded-lg overflow-hidden">
            <div className="px-6 py-5 border-b border-outline-variant/60 flex items-center justify-between">
              <div>
                <h2 className="text-[18px] font-medium text-on-surface">Recent Orders</h2>
                <p className="text-[13px] text-on-surface-variant">
                  Latest client acquisitions & atelier dispatches
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('admin-orders')}
                className="text-[13px] font-medium text-primary hover:underline whitespace-nowrap"
              >
                View all orders
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant/60 bg-surface-container-low/60">
                    <th className="py-3.5 px-6 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                      Order ID
                    </th>
                    <th className="py-3.5 px-4 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                      Customer
                    </th>
                    <th className="py-3.5 px-4 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                      Jewelry Item
                    </th>
                    <th className="py-3.5 px-4 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em] text-right">
                      Amount
                    </th>
                    <th className="py-3.5 px-4 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                      Status
                    </th>
                    <th className="py-3.5 px-6 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em] text-right">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/40">
                  {recentOrders.map((ord) => (
                    <tr
                      key={ord.id}
                      onClick={() => navigate('admin-orders')}
                      className="hover:bg-surface-container-low transition-colors cursor-pointer"
                    >
                      <td className="py-4 px-6 text-[13px] font-medium text-on-surface tabular-nums whitespace-nowrap">
                        {ord.id}
                      </td>
                      <td className="py-4 px-4 text-[14px] text-on-surface whitespace-nowrap">
                        {ord.customerName}
                      </td>
                      <td className="py-4 px-4 text-[14px] text-on-surface-variant truncate max-w-[200px]">
                        {ord.items[0]?.name || 'Bespoke Order'}
                      </td>
                      <td className="py-4 px-4 text-[14px] text-on-surface tabular-nums text-right whitespace-nowrap">
                        {formatPKR(ord.total)}
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded text-[11px] font-medium ${getOrderBadgeClass(
                            ord.fulfillmentStatus,
                          )}`}
                        >
                          {ord.fulfillmentStatus}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-[13px] text-on-surface-variant text-right tabular-nums whitespace-nowrap">
                        {ord.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Inventory Alerts (4 cols) */}
          <section className="col-span-12 lg:col-span-4 bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-[18px] font-medium text-on-surface">Inventory Alerts</h2>
                  <p className="text-[13px] text-on-surface-variant tabular-nums">
                    {lowStockProducts.length} pieces below threshold
                  </p>
                </div>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-error-container text-on-error-container text-[13px] font-medium tabular-nums">
                  {lowStockProducts.length}
                </span>
              </div>

              <div className="divide-y divide-outline-variant/40">
                {lowStockProducts.slice(0, 4).map((p) => (
                  <div key={p.id} className="py-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-on-surface truncate">{p.name}</p>
                      <p className="text-[11px] text-on-surface-variant tabular-nums">
                        SKU: {p.sku}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded text-[11px] font-medium tabular-nums shrink-0 ${
                        p.stock <= 1
                          ? 'bg-error-container text-on-error-container'
                          : 'bg-primary-fixed text-on-primary-fixed-variant'
                      }`}
                    >
                      {p.stock === 0 ? 'Out' : `${p.stock} left`}
                    </span>
                  </div>
                ))}
                {lowStockProducts.length === 0 && (
                  <p className="py-6 text-[13px] text-on-surface-variant text-center">
                    All vault pieces are comfortably stocked.
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('admin-products')}
              className="mt-6 w-full py-2.5 px-4 bg-on-surface text-surface rounded-lg text-[13px] font-medium hover:bg-secondary transition-colors flex items-center justify-center gap-2"
            >
              <Package className="w-4 h-4 stroke-[1.75]" />
              <span>Manage Atelier Stock</span>
            </button>
          </section>
        </div>
      </main>
    </div>
  );
}

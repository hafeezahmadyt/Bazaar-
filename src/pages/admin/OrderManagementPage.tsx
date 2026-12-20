import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Download,
  Printer,
  Search,
  X,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type { Order, OrderStatus } from '../../types';
import { formatPKR } from '../../utils/format';

const STATUS_TABS: ('All' | OrderStatus)[] = [
  'All',
  'Pending',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

function getFulfillmentBadge(status: OrderStatus): string {
  switch (status) {
    case 'Delivered':
      return 'bg-secondary text-on-secondary';
    case 'Processing':
    case 'Shipped':
      return 'bg-primary-container text-on-primary-container';
    case 'Cancelled':
      return 'bg-error-container text-on-error-container';
    default:
      return 'bg-surface-container text-on-surface';
  }
}

export function OrderManagementPage() {
  const { orders, updateOrderStatus, showToast } = useStore();

  const [activeTab, setActiveTab] = useState<'All' | OrderStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const selectedOrder: Order | null = useMemo(
    () => orders.find((o) => o.id === selectedOrderId) || null,
    [orders, selectedOrderId],
  );

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: orders.length };
    STATUS_TABS.slice(1).forEach((st) => {
      map[st] = orders.filter((o) => o.fulfillmentStatus === st).length;
    });
    return map;
  }, [orders]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((o) => {
      if (activeTab !== 'All' && o.fulfillmentStatus !== activeTab) return false;
      if (
        q &&
        !`${o.id} ${o.customerName} ${o.city} ${o.customerEmail}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [orders, activeTab, searchQuery]);

  const handleExportCSV = () => {
    const header = ['Order ID', 'Customer', 'City', 'Items', 'Total (PKR)', 'Payment', 'Status', 'Date'];
    const rows = filtered.map((o) => [
      o.id,
      `"${o.customerName}"`,
      `"${o.city}"`,
      o.itemCount,
      o.total,
      o.paymentStatus,
      o.fulfillmentStatus,
      `"${o.date}"`,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bazaar-orders.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${filtered.length} orders to CSV`, 'success');
  };

  return (
    <main className="flex-1 min-h-screen flex flex-col animate-fade-in">
      {/* Header */}
      <header className="px-6 lg:px-8 pt-8 pb-0 border-b border-outline-variant/60 bg-surface">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium text-primary uppercase tracking-[0.12em] mb-1">
              Fulfillment & Logistics
            </p>
            <h1 className="font-editorial text-[32px] lg:text-[40px] leading-[1.2] tracking-[-0.015em] font-normal text-on-surface">
              Order Management
            </h1>
          </div>
          <button
            type="button"
            onClick={handleExportCSV}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-primary-container bg-surface text-on-surface text-[13px] font-medium hover:bg-surface-container-low hover:border-primary transition-colors self-start sm:self-auto"
          >
            <Download className="w-4 h-4" />
            <span>Export Orders</span>
          </button>
        </div>

        {/* Status Tabs */}
        <div
          role="tablist"
          aria-label="Order status filter"
          className="flex items-center gap-6 mt-8 overflow-x-auto"
        >
          {STATUS_TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 border-b-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-200 shrink-0 ${
                  isActive
                    ? 'border-primary text-primary'
                    : 'border-transparent text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab === 'All' ? 'All Orders' : tab}
                <span className="ml-1.5 px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-[11px] tabular-nums">
                  {counts[tab] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Content Canvas */}
      <section className="p-6 lg:p-8 flex-1 space-y-6">
        {/* Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-surface-container-lowest p-4 rounded-lg border border-outline-variant/60">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Order ID, customer name, or city..."
              className="w-full pl-10 pr-4 py-2 bg-surface border border-outline-variant rounded-lg text-[14px] text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary-container"
            />
          </div>
          <div className="inline-flex items-center gap-2 text-[13px] text-on-surface-variant">
            <Calendar className="w-4 h-4" />
            <span>Showing all recorded acquisitions</span>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-surface-container-lowest rounded-lg border border-outline-variant/60 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/60 bg-surface-container-low/60">
                  <th className="py-3.5 px-5 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                    Order ID
                  </th>
                  <th className="py-3.5 px-5 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                    Customer & City
                  </th>
                  <th className="py-3.5 px-5 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                    Items
                  </th>
                  <th className="py-3.5 px-5 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em] text-right">
                    Total (PKR)
                  </th>
                  <th className="py-3.5 px-5 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                    Payment
                  </th>
                  <th className="py-3.5 px-5 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                    Fulfillment
                  </th>
                  <th className="py-3.5 px-5 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                    Order Date
                  </th>
                  <th className="py-3.5 px-5 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em] text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/40">
                {filtered.map((ord) => (
                  <tr
                    key={ord.id}
                    className="hover:bg-surface-container-low transition-colors duration-150"
                  >
                    <td className="py-4 px-5 text-[13px] font-medium text-on-surface tabular-nums whitespace-nowrap">
                      {ord.id}
                    </td>
                    <td className="py-4 px-5 whitespace-nowrap">
                      <div className="text-[14px] font-medium text-on-surface">
                        {ord.customerName}
                      </div>
                      <div className="text-[11px] text-on-surface-variant">{ord.city}</div>
                    </td>
                    <td className="py-4 px-5 text-[14px] text-on-surface tabular-nums whitespace-nowrap">
                      {ord.itemCount} {ord.itemCount === 1 ? 'item' : 'items'}
                    </td>
                    <td className="py-4 px-5 text-[14px] font-medium text-on-surface text-right tabular-nums whitespace-nowrap">
                      {formatPKR(ord.total)}
                    </td>
                    <td className="py-4 px-5 whitespace-nowrap">
                      <span
                        className={`text-[12px] font-medium ${
                          ord.paymentStatus === 'Paid'
                            ? 'text-secondary'
                            : ord.paymentStatus === 'Refunded'
                              ? 'text-error'
                              : 'text-primary'
                        }`}
                      >
                        {ord.paymentStatus}
                      </span>
                    </td>
                    <td className="py-4 px-5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded text-[11px] font-medium ${getFulfillmentBadge(
                          ord.fulfillmentStatus,
                        )}`}
                      >
                        {ord.fulfillmentStatus}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-[13px] text-on-surface-variant tabular-nums whitespace-nowrap">
                      {ord.date}
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedOrderId(ord.id)}
                        className="inline-flex items-center gap-1 text-[13px] font-medium text-primary hover:text-on-primary-container transition-colors"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="py-16 px-6 text-center text-on-surface-variant text-[14px]">
              No orders match the current status or search filter.
            </div>
          )}

          <div className="px-5 py-4 border-t border-outline-variant/60 bg-surface-container-low/40 flex items-center justify-between">
            <p className="text-[12px] text-on-surface-variant">
              Showing <span className="text-on-surface font-medium tabular-nums">{filtered.length}</span>{' '}
              of <span className="text-on-surface font-medium tabular-nums">{orders.length}</span> orders
            </p>
          </div>
        </div>
      </section>

      {/* Slide-over Order Details Drawer */}
      {selectedOrder && (
        <>
          <div
            className="fixed inset-0 bg-on-surface/25 backdrop-blur-[1px] z-40 animate-fade-in no-print"
            onClick={() => setSelectedOrderId(null)}
          />
          <aside className="fixed top-0 right-0 h-full w-full max-w-md bg-surface border-l border-outline-variant z-50 flex flex-col justify-between p-6 shadow-xl overflow-y-auto animate-fade-in">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-outline-variant/60">
                <div>
                  <p className="text-[11px] font-medium text-primary uppercase tracking-[0.1em]">
                    Order Summary
                  </p>
                  <h2 className="font-editorial text-[24px] text-on-surface mt-0.5 tabular-nums">
                    {selectedOrder.id}
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label="Close details"
                  onClick={() => setSelectedOrderId(null)}
                  className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-6 space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[13px] font-medium text-on-surface-variant">
                    Fulfillment Status
                  </span>
                  <select
                    aria-label="Update fulfillment status"
                    value={selectedOrder.fulfillmentStatus}
                    onChange={(e) =>
                      updateOrderStatus(selectedOrder.id, e.target.value as OrderStatus)
                    }
                    className={`px-3 py-1 rounded text-[12px] font-medium border border-outline-variant/40 focus:outline-none ${getFulfillmentBadge(
                      selectedOrder.fulfillmentStatus,
                    )}`}
                  >
                    {STATUS_TABS.slice(1).map((st) => (
                      <option key={st} value={st} className="bg-surface text-on-surface">
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-medium text-on-surface-variant">Customer</span>
                  <span className="text-[14px] font-medium text-on-surface">
                    {selectedOrder.customerName}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-medium text-on-surface-variant">
                    Destination
                  </span>
                  <span className="text-[14px] text-on-surface">{selectedOrder.city}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-medium text-on-surface-variant">
                    Order Date
                  </span>
                  <span className="text-[14px] text-on-surface tabular-nums">
                    {selectedOrder.date}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-medium text-on-surface-variant">Payment</span>
                  <span className="text-[14px] text-on-surface">{selectedOrder.paymentLabel}</span>
                </div>

                <div className="pt-4 border-t border-outline-variant/60 space-y-3">
                  <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-on-surface-variant">
                    Line Items
                  </p>
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-[13px] gap-3">
                      <div className="min-w-0">
                        <p className="font-medium text-on-surface truncate">{item.name}</p>
                        <p className="text-[11px] text-on-surface-variant">
                          {item.spec} · Qty {item.quantity}
                        </p>
                      </div>
                      <span className="tabular-nums text-on-surface whitespace-nowrap">
                        {formatPKR(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-outline-variant/60 flex items-center justify-between">
                  <span className="text-[16px] font-medium text-on-surface">Total Amount</span>
                  <span className="text-[18px] font-medium text-on-surface tabular-nums">
                    {formatPKR(selectedOrder.total)}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-outline-variant/60 flex items-center gap-3 no-print">
              <button
                type="button"
                onClick={() => setSelectedOrderId(null)}
                className="flex-1 py-2.5 px-4 rounded-lg border border-primary-container text-on-surface text-[13px] font-medium hover:bg-surface-container-low transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-on-surface text-surface text-[13px] font-medium hover:bg-secondary transition-colors"
              >
                <Printer className="w-4 h-4" />
                <span>Print Invoice</span>
              </button>
            </div>
          </aside>
        </>
      )}
    </main>
  );
}

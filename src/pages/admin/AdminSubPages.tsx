import { useMemo, useState } from 'react';
import { Calendar, Mail, MapPin, Phone } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPKR } from '../../utils/format';

export function AdminCustomersPage() {
  const { orders, appointments } = useStore();

  const customers = useMemo(() => {
    const map = new Map<
      string,
      {
        name: string;
        email: string;
        city: string;
        phone: string;
        orderCount: number;
        lifetimeSpend: number;
        lastOrderDate: string;
      }
    >();
    orders.forEach((o) => {
      const existing = map.get(o.customerEmail);
      if (existing) {
        existing.orderCount += 1;
        existing.lifetimeSpend += o.fulfillmentStatus === 'Cancelled' ? 0 : o.total;
      } else {
        map.set(o.customerEmail, {
          name: o.customerName,
          email: o.customerEmail,
          city: o.city,
          phone: o.shippingAddress.phone,
          orderCount: 1,
          lifetimeSpend: o.fulfillmentStatus === 'Cancelled' ? 0 : o.total,
          lastOrderDate: o.date,
        });
      }
    });
    return Array.from(map.values()).sort((a, b) => b.lifetimeSpend - a.lifetimeSpend);
  }, [orders]);

  return (
    <main className="flex-1 p-6 lg:p-8 max-w-[1440px] w-full mx-auto space-y-8 animate-fade-in">
      <header>
        <p className="text-[11px] font-medium text-primary uppercase tracking-[0.12em] mb-1">
          Private Clientele
        </p>
        <h1 className="font-editorial text-[32px] lg:text-[40px] leading-[1.2] font-normal text-on-surface">
          Customers & Appointments
        </h1>
      </header>

      <section className="bg-surface-container-lowest border border-outline-variant/60 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-outline-variant/60">
          <h2 className="text-[17px] font-medium text-on-surface">Client Directory</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant/60 bg-surface-container-low/60">
                <th className="py-3.5 px-6 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                  Client
                </th>
                <th className="py-3.5 px-4 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                  Location
                </th>
                <th className="py-3.5 px-4 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                  Contact
                </th>
                <th className="py-3.5 px-4 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em] text-right">
                  Orders
                </th>
                <th className="py-3.5 px-6 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em] text-right">
                  Lifetime Value
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40">
              {customers.map((c) => (
                <tr key={c.email} className="hover:bg-surface-container-low transition-colors">
                  <td className="py-4 px-6">
                    <p className="text-[14px] font-medium text-on-surface">{c.name}</p>
                    <p className="text-[11px] text-on-surface-variant">{c.email}</p>
                  </td>
                  <td className="py-4 px-4 text-[13px] text-on-surface">{c.city}</td>
                  <td className="py-4 px-4 text-[13px] text-on-surface-variant tabular-nums">
                    {c.phone}
                  </td>
                  <td className="py-4 px-4 text-[13px] text-on-surface text-right tabular-nums">
                    {c.orderCount}
                  </td>
                  <td className="py-4 px-6 text-[14px] font-medium text-on-surface text-right tabular-nums">
                    {formatPKR(c.lifetimeSpend)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[17px] font-medium text-on-surface">
            Private Viewing Appointments
          </h2>
          <span className="text-[12px] text-on-surface-variant tabular-nums">
            {appointments.length} scheduled
          </span>
        </div>
        {appointments.length === 0 ? (
          <p className="text-[14px] text-on-surface-variant py-6">
            New appointments submitted via "Book Private Viewing" on the storefront will appear here.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {appointments.map((a) => (
              <div
                key={a.id}
                className="p-4 bg-surface-container-low border border-outline-variant/50 rounded-lg space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[15px] font-medium text-on-surface">{a.name}</p>
                  <span className="text-[11px] font-medium text-secondary">{a.salon}</span>
                </div>
                {a.productName && (
                  <p className="text-[12px] text-primary">Piece: {a.productName}</p>
                )}
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-on-surface-variant">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {a.preferredDate}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5" />
                    {a.phone}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5" />
                    {a.email}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export function AdminAnalyticsPage() {
  const { products, orders } = useStore();

  const cityBreakdown = useMemo(() => {
    const map: Record<string, number> = {};
    orders.forEach((o) => {
      if (o.fulfillmentStatus === 'Cancelled') return;
      map[o.city] = (map[o.city] || 0) + o.total;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [orders]);

  const totalVaultValue = useMemo(
    () => products.reduce((sum, p) => sum + p.price * p.stock, 0),
    [products],
  );

  const maxCity = cityBreakdown[0]?.[1] || 1;

  return (
    <main className="flex-1 p-6 lg:p-8 max-w-[1440px] w-full mx-auto space-y-8 animate-fade-in">
      <header>
        <p className="text-[11px] font-medium text-primary uppercase tracking-[0.12em] mb-1">
          Atelier Intelligence
        </p>
        <h1 className="font-editorial text-[32px] lg:text-[40px] leading-[1.2] font-normal text-on-surface">
          Sales & Vault Analytics
        </h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-on-surface-variant mb-2">
            Total Vault Valuation
          </p>
          <p className="font-editorial text-[28px] text-on-surface tabular-nums">
            {formatPKR(totalVaultValue)}
          </p>
          <p className="text-[13px] text-on-surface-variant mt-1">At current retail valuation</p>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-on-surface-variant mb-2">
            Active SKUs
          </p>
          <p className="font-editorial text-[28px] text-on-surface tabular-nums">
            {products.length}
          </p>
          <p className="text-[13px] text-on-surface-variant mt-1">Cataloged heirloom pieces</p>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-on-surface-variant mb-2">
            Gross Order Volume
          </p>
          <p className="font-editorial text-[28px] text-on-surface tabular-nums">
            {formatPKR(orders.reduce((s, o) => s + (o.fulfillmentStatus === 'Cancelled' ? 0 : o.total), 0))}
          </p>
          <p className="text-[13px] text-on-surface-variant mt-1">Excluding cancelled orders</p>
        </div>
      </div>

      <section className="bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-6 space-y-5">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-primary" />
          <h2 className="text-[18px] font-medium text-on-surface">Revenue by City</h2>
        </div>
        <div className="space-y-4">
          {cityBreakdown.map(([city, total]) => (
            <div key={city} className="space-y-1.5">
              <div className="flex justify-between text-[13px]">
                <span className="font-medium text-on-surface">{city}</span>
                <span className="text-on-surface-variant tabular-nums">{formatPKR(total)}</span>
              </div>
              <div className="h-2 bg-surface-container rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-container rounded-full transition-all duration-300"
                  style={{ width: `${Math.round((total / maxCity) * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export function AdminSettingsPage() {
  const { showToast } = useStore();
  const [maisonName, setMaisonName] = useState('BAZAAR Fine Jewelry (Pvt) Ltd');
  const [conciergeEmail, setConciergeEmail] = useState('concierge@bazaar.pk');
  const [iban, setIban] = useState('PK48 HABB 0004 2970 1123 4501');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Atelier settings saved successfully', 'success');
  };

  return (
    <main className="flex-1 p-6 lg:p-8 max-w-3xl w-full mx-auto space-y-8 animate-fade-in">
      <header>
        <p className="text-[11px] font-medium text-primary uppercase tracking-[0.12em] mb-1">
          Configuration
        </p>
        <h1 className="font-editorial text-[32px] lg:text-[40px] leading-[1.2] font-normal text-on-surface">
          Atelier Settings
        </h1>
      </header>

      <form
        onSubmit={handleSave}
        className="bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-6 sm:p-8 space-y-5"
      >
        <div>
          <label className="block text-[13px] font-medium text-on-surface mb-1.5">
            Maison Legal Name
          </label>
          <input
            type="text"
            value={maisonName}
            onChange={(e) => setMaisonName(e.target.value)}
            className="w-full px-4 py-2.5 bg-surface border border-outline-variant rounded-lg text-[14px] text-on-surface focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-on-surface mb-1.5">
            Concierge Email
          </label>
          <input
            type="email"
            value={conciergeEmail}
            onChange={(e) => setConciergeEmail(e.target.value)}
            className="w-full px-4 py-2.5 bg-surface border border-outline-variant rounded-lg text-[14px] text-on-surface focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-on-surface mb-1.5">
            Settlement IBAN (IBFT / RTGS)
          </label>
          <input
            type="text"
            value={iban}
            onChange={(e) => setIban(e.target.value)}
            className="w-full px-4 py-2.5 bg-surface border border-outline-variant rounded-lg text-[14px] text-on-surface focus:outline-none focus:border-primary tabular-nums"
          />
        </div>
        <div className="pt-3">
          <button
            type="submit"
            className="px-6 py-2.5 bg-on-surface text-surface rounded-lg text-[13px] font-medium hover:bg-secondary transition-colors"
          >
            Save Preferences
          </button>
        </div>
      </form>
    </main>
  );
}

import { Check, CreditCard, Download, ShieldCheck } from 'lucide-react';
import { JewelryImage } from '../components/JewelryImage';
import { useStore } from '../context/StoreContext';
import { formatPKR } from '../utils/format';

export function OrderConfirmationPage() {
  const { orders, lastOrderId, navigate } = useStore();
  const order = orders.find((o) => o.id === lastOrderId) || orders[0];

  if (!order) {
    return (
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-8 py-16 text-center">
        <h1 className="font-editorial text-[32px] text-on-surface mb-3">No recent order found</h1>
        <button
          type="button"
          onClick={() => navigate('shop', { search: '' })}
          className="px-6 py-3 bg-on-surface text-surface rounded-lg text-[13px] font-medium hover:bg-secondary transition-colors"
        >
          Explore Collection
        </button>
      </main>
    );
  }

  return (
    <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-8 py-12 md:py-16 animate-fade-in">
      <section className="bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-6 sm:p-10 md:p-12">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto pb-10 border-b border-outline-variant/50">
          <div className="w-14 h-14 mx-auto mb-6 rounded-full bg-primary-container/20 border border-primary-container flex items-center justify-center">
            <Check className="w-6 h-6 text-primary stroke-[2]" />
          </div>
          <p className="text-[11px] font-medium text-primary uppercase tracking-[0.12em] mb-3">
            Order Confirmed
          </p>
          <h1 className="font-editorial text-[32px] sm:text-[40px] leading-[1.2] tracking-[-0.015em] font-normal text-on-surface mb-4">
            Thank You for Your Order
          </h1>
          <p className="text-[16px] leading-[26px] text-on-surface-variant mb-3">
            Order{' '}
            <span className="font-medium text-on-surface tabular-nums">{order.id}</span> has been
            received and is being prepared with care.
          </p>
          <p className="text-[14px] text-on-surface-variant">
            A confirmation email with your certificate of authenticity and tracking details has been sent to{' '}
            <span className="text-on-surface">{order.customerEmail}</span>.
          </p>
        </div>

        {/* Two-Column Summary */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pt-10">
          {/* Left Column */}
          <div className="md:col-span-5 space-y-8">
            <div>
              <h2 className="text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.1em] mb-3">
                Shipping Address
              </h2>
              <div className="text-[14px] leading-[22px] text-on-surface space-y-0.5">
                <p className="text-[16px] font-medium">{order.shippingAddress.fullName}</p>
                <p className="text-on-surface-variant">{order.shippingAddress.streetAddress}</p>
                <p className="text-on-surface-variant">
                  {order.shippingAddress.city}, {order.shippingAddress.postalCode}
                </p>
                <p className="text-on-surface-variant">{order.shippingAddress.country}</p>
                <p className="text-on-surface-variant pt-1 tabular-nums">
                  {order.shippingAddress.phone}
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-outline-variant/40">
              <h2 className="text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.1em] mb-3">
                Estimated Insured Delivery
              </h2>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-secondary shrink-0 mt-0.5 stroke-[1.6]" />
                <div>
                  <p className="text-[15px] font-medium text-on-surface">
                    {order.estimatedDelivery}
                  </p>
                  <p className="text-[13px] text-on-surface-variant mt-0.5">
                    {order.deliveryMethod === 'boutique'
                      ? 'Private Boutique Pickup at BAZAAR Salon'
                      : 'Complimentary armored courier with signature required'}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-outline-variant/40">
              <h2 className="text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.1em] mb-3">
                Payment Method
              </h2>
              <div className="flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-on-surface-variant shrink-0 stroke-[1.6]" />
                <div>
                  <p className="text-[15px] font-medium text-on-surface">{order.paymentLabel}</p>
                  <p className="text-[13px] text-on-surface-variant">
                    {order.paymentStatus === 'Paid'
                      ? 'Authorized & Settled in PKR'
                      : order.paymentStatus === 'COD'
                        ? 'Payable upon verified delivery in PKR'
                        : 'Awaiting wire confirmation in PKR'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="md:col-span-7 bg-surface-container-low/70 border border-outline-variant/40 rounded-lg p-6 md:p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.1em] mb-6">
                Order Summary
              </h2>
              <div className="space-y-6">
                {order.items.map((item, idx) => (
                  <div
                    key={`${item.productId}-${idx}`}
                    className="flex items-start gap-4 pb-6 border-b border-outline-variant/40"
                  >
                    <div className="w-20 h-24 rounded border border-outline-variant/50 bg-surface-container-lowest overflow-hidden shrink-0">
                      <JewelryImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-4">
                        <h3 className="font-editorial text-[20px] leading-[26px] font-medium text-on-surface">
                          {item.name}
                        </h3>
                        <span className="text-[14px] text-on-surface tabular-nums whitespace-nowrap">
                          {formatPKR(item.price * item.quantity)}
                        </span>
                      </div>
                      <p className="text-[13px] text-on-surface-variant mt-1">{item.spec}</p>
                      <p className="text-[11px] text-on-surface-variant mt-2 tabular-nums">
                        Qty: {item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 space-y-3">
              <div className="flex justify-between items-center text-[14px] text-on-surface-variant">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatPKR(order.subtotal)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between items-center text-[14px] text-secondary">
                  <span>Privilege Discount</span>
                  <span className="tabular-nums">−{formatPKR(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between items-center text-[14px] text-on-surface-variant">
                <span>Insured Delivery</span>
                <span className="text-secondary font-medium">Complimentary</span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-outline-variant/60">
                <span className="text-[18px] font-medium text-on-surface">Total</span>
                <span className="font-editorial text-[24px] font-medium text-on-surface tabular-nums">
                  {formatPKR(order.total)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-10 pt-8 border-t border-outline-variant/50 flex flex-col sm:flex-row items-center justify-center gap-4 no-print">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-on-surface text-surface text-[13px] font-medium hover:bg-secondary transition-colors"
          >
            Continue Shopping
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-transparent border border-primary-container text-on-surface text-[13px] font-medium hover:bg-surface-container-low transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download Invoice</span>
          </button>
        </div>
      </section>
    </main>
  );
}

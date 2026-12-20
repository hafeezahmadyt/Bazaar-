import React, { useState } from 'react';
import {
  BadgeCheck,
  Banknote,
  CreditCard,
  Landmark,
  Lock,
} from 'lucide-react';
import { JewelryImage } from '../components/JewelryImage';
import { useStore } from '../context/StoreContext';
import type { DeliveryMethod, PaymentMethod } from '../types';
import { formatPKR } from '../utils/format';

export function CheckoutPage() {
  const {
    cart,
    products,
    cartSubtotal,
    cartDiscount,
    cartTotal,
    createOrder,
    navigate,
  } = useStore();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('Lahore');
  const [postalCode, setPostalCode] = useState('');

  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('armored');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');

  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = cardNumber.replace(/\D/g, '');
    const last4 = digits.length >= 4 ? digits.slice(-4) : '4821';
    createOrder({
      shippingAddress: {
        fullName: fullName.trim() || 'Zoya Mansoor',
        email: email.trim() || 'zoya.mansoor@example.com',
        phone: phone.trim() || '+92 300 8451290',
        streetAddress: streetAddress.trim() || 'House 14-B, Street 7, Gulberg III',
        city,
        postalCode: postalCode.trim() || '54660',
        country: 'Pakistan',
      },
      deliveryMethod,
      paymentMethod,
      cardLast4: last4,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface animate-fade-in">
      {/* Minimalist Secure Checkout Header */}
      <header className="w-full bg-surface sticky top-0 z-30 shadow-[0_1px_0_0_rgba(208,197,181,0.45)] no-print">
        <div className="flex justify-between items-center w-full max-w-7xl mx-auto px-4 sm:px-8 py-4">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-editorial text-[26px] text-on-surface tracking-[0.18em] uppercase font-medium hover:text-primary transition-colors"
          >
            BAZAAR
          </button>
          <div className="flex items-center gap-2 text-secondary">
            <Lock className="w-4 h-4 stroke-[1.75]" />
            <span className="text-[13px] font-medium text-on-surface">Secure Checkout</span>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-8 lg:py-12">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h1 className="font-editorial text-[32px] lg:text-[40px] leading-[1.2] tracking-[-0.015em] font-normal text-on-surface">
              Checkout
            </h1>
            <p className="text-[14px] text-on-surface-variant mt-1">
              Complimentary insured delivery & white-glove presentation on every acquisition.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('cart')}
            className="text-[13px] font-medium text-primary hover:underline underline-offset-4 self-start sm:self-auto"
          >
            Back to Shopping Bag
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          {/* Left 7 Columns: 3-Step Form */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Contact & Shipping Address */}
            <section className="bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-outline-variant/40">
                <span className="w-7 h-7 rounded-full bg-on-surface text-surface text-[11px] font-medium flex items-center justify-center tabular-nums">
                  1
                </span>
                <h2 className="font-editorial text-[22px] text-on-surface">
                  Contact & Shipping Address
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label className="block text-[13px] font-medium text-on-surface mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Zoya Mansoor"
                    className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-2.5 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-on-surface mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="zoya.mansoor@example.com"
                    className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-2.5 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-on-surface mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+92 300 8451290"
                    className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-2.5 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[13px] font-medium text-on-surface mb-1.5">
                    Street Address
                  </label>
                  <input
                    type="text"
                    required
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    placeholder="House 14-B, Street 7, Gulberg III"
                    className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-2.5 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-on-surface mb-1.5">
                    City
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-2.5 text-[14px] text-on-surface focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors"
                  >
                    <option value="Lahore">Lahore</option>
                    <option value="Karachi">Karachi</option>
                    <option value="Islamabad">Islamabad</option>
                    <option value="Rawalpindi">Rawalpindi</option>
                    <option value="Faisalabad">Faisalabad</option>
                    <option value="Multan">Multan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-on-surface mb-1.5">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="54660"
                    className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-2.5 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors tabular-nums"
                  />
                </div>
              </div>
            </section>

            {/* Step 2: Insured Delivery Method */}
            <section className="bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-outline-variant/40">
                <span className="w-7 h-7 rounded-full bg-on-surface text-surface text-[11px] font-medium flex items-center justify-center tabular-nums">
                  2
                </span>
                <h2 className="font-editorial text-[22px] text-on-surface">
                  Insured Delivery Method
                </h2>
              </div>

              <div className="space-y-4">
                <label
                  className={`flex items-start justify-between gap-4 p-4 rounded-lg border cursor-pointer transition-colors ${
                    deliveryMethod === 'armored'
                      ? 'border-primary-container bg-surface-container-low'
                      : 'border-outline-variant/70 bg-surface hover:bg-surface-container-low'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="deliveryMethod"
                      checked={deliveryMethod === 'armored'}
                      onChange={() => setDeliveryMethod('armored')}
                      className="mt-1 h-4 w-4 accent-secondary"
                    />
                    <div>
                      <span className="block text-[15px] font-medium text-on-surface">
                        Complimentary Armored Courier
                      </span>
                      <span className="block text-[13px] text-on-surface-variant mt-0.5">
                        Signature-required, GPS-tracked armored transit with full Lloyd’s-backed insurance. Estimated 2–3 business days.
                      </span>
                    </div>
                  </div>
                  <span className="text-[12px] font-medium text-secondary whitespace-nowrap">
                    Complimentary
                  </span>
                </label>

                <label
                  className={`flex items-start justify-between gap-4 p-4 rounded-lg border cursor-pointer transition-colors ${
                    deliveryMethod === 'boutique'
                      ? 'border-primary-container bg-surface-container-low'
                      : 'border-outline-variant/70 bg-surface hover:bg-surface-container-low'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="deliveryMethod"
                      checked={deliveryMethod === 'boutique'}
                      onChange={() => setDeliveryMethod('boutique')}
                      className="mt-1 h-4 w-4 accent-secondary"
                    />
                    <div>
                      <span className="block text-[15px] font-medium text-on-surface">
                        Private Boutique Pickup
                      </span>
                      <span className="block text-[13px] text-on-surface-variant mt-0.5">
                        Collect in person at our Lahore Gulberg or Karachi Clifton Salon with private viewing & sizing.
                      </span>
                    </div>
                  </div>
                  <span className="text-[12px] font-medium text-secondary whitespace-nowrap">
                    Complimentary
                  </span>
                </label>
              </div>
            </section>

            {/* Step 3: Payment Method */}
            <section className="bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-outline-variant/40">
                <span className="w-7 h-7 rounded-full bg-on-surface text-surface text-[11px] font-medium flex items-center justify-center tabular-nums">
                  3
                </span>
                <h2 className="font-editorial text-[22px] text-on-surface">Payment Method</h2>
              </div>

              <div className="space-y-4">
                {/* Credit / Debit Card */}
                <div
                  className={`border rounded-lg p-4 transition-colors ${
                    paymentMethod === 'card'
                      ? 'border-primary-container bg-surface-container-low'
                      : 'border-outline-variant/70 bg-surface'
                  }`}
                >
                  <label className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === 'card'}
                        onChange={() => setPaymentMethod('card')}
                        className="h-4 w-4 accent-secondary"
                      />
                      <span className="text-[15px] font-medium text-on-surface">
                        Credit / Debit Card
                      </span>
                    </div>
                    <CreditCard className="w-5 h-5 text-on-surface-variant stroke-[1.5]" />
                  </label>
                  {paymentMethod === 'card' && (
                    <div className="mt-4 pt-4 border-t border-outline-variant/50 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label className="block text-[13px] font-medium text-on-surface mb-1.5">
                          Card Number
                        </label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="4532 •••• •••• 8841"
                          className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-2.5 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container tabular-nums"
                        />
                      </div>
                      <div>
                        <label className="block text-[13px] font-medium text-on-surface mb-1.5">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="08 / 28"
                          className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-2.5 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container tabular-nums"
                        />
                      </div>
                      <div>
                        <label className="block text-[13px] font-medium text-on-surface mb-1.5">
                          Security Code
                        </label>
                        <input
                          type="text"
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value)}
                          placeholder="419"
                          className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-2.5 text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container tabular-nums"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Bank Transfer */}
                <div
                  className={`border rounded-lg p-4 transition-colors ${
                    paymentMethod === 'bank'
                      ? 'border-primary-container bg-surface-container-low'
                      : 'border-outline-variant/70 bg-surface'
                  }`}
                >
                  <label className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === 'bank'}
                        onChange={() => setPaymentMethod('bank')}
                        className="h-4 w-4 accent-secondary"
                      />
                      <span className="text-[15px] font-medium text-on-surface">
                        Bank Transfer (IBFT / RTGS)
                      </span>
                    </div>
                    <Landmark className="w-5 h-5 text-on-surface-variant stroke-[1.5]" />
                  </label>
                  {paymentMethod === 'bank' && (
                    <div className="mt-4 pt-4 border-t border-outline-variant/50 text-[13px] text-on-surface-variant space-y-1">
                      <p className="text-on-surface font-medium">BAZAAR Fine Jewelry (Pvt) Ltd</p>
                      <p>
                        IBAN:{' '}
                        <span className="tabular-nums text-on-surface">
                          PK48 HABB 0004 2970 1123 4501
                        </span>
                      </p>
                      <p>Your piece is reserved for 24 hours pending wire confirmation.</p>
                    </div>
                  )}
                </div>

                {/* Cash on Delivery */}
                <div
                  className={`border rounded-lg p-4 transition-colors ${
                    paymentMethod === 'cod'
                      ? 'border-primary-container bg-surface-container-low'
                      : 'border-outline-variant/70 bg-surface'
                  }`}
                >
                  <label className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="h-4 w-4 accent-secondary"
                      />
                      <span className="text-[15px] font-medium text-on-surface">
                        Cash on Delivery
                      </span>
                    </div>
                    <Banknote className="w-5 h-5 text-on-surface-variant stroke-[1.5]" />
                  </label>
                  {paymentMethod === 'cod' && (
                    <p className="mt-4 pt-4 border-t border-outline-variant/50 text-[13px] text-on-surface-variant">
                      Available for verified addresses in Lahore, Karachi, and Islamabad. Our concierge will call to confirm prior to dispatch.
                    </p>
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* Right 5 Columns: Sticky Order Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-surface-container-low border border-outline-variant/60 rounded-lg p-6 sm:p-8">
            <h2 className="font-editorial text-[22px] text-on-surface pb-4 border-b border-outline-variant/50">
              Order Summary
            </h2>

            {cart.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-[14px] text-on-surface-variant mb-4">Your bag is empty.</p>
                <button
                  type="button"
                  onClick={() => navigate('shop', { search: '' })}
                  className="text-[13px] font-medium text-primary underline underline-offset-4"
                >
                  Browse pieces
                </button>
              </div>
            ) : (
              <>
                <ul className="divide-y divide-outline-variant/40 my-4">
                  {cart.map((item) => {
                    const product = products.find((p) => p.id === item.productId);
                    if (!product) return null;
                    return (
                      <li
                        key={`${item.productId}-${item.selectedMetal}-${item.selectedLength}`}
                        className="py-4 flex items-start gap-4"
                      >
                        <div className="w-20 h-24 rounded-lg overflow-hidden bg-surface-container-lowest border border-outline-variant/40 shrink-0">
                          <JewelryImage
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-editorial text-[17px] leading-[22px] text-on-surface">
                            {product.name}
                          </p>
                          <p className="text-[13px] text-on-surface-variant mt-0.5">
                            {item.selectedMetal} · {item.selectedLength}
                          </p>
                          <p className="text-[11px] text-on-surface-variant mt-1 tabular-nums">
                            Qty: {item.quantity}
                          </p>
                        </div>
                        <div className="text-[14px] text-on-surface tabular-nums whitespace-nowrap">
                          {formatPKR(product.price * item.quantity)}
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="border-t border-outline-variant/50 pt-4 space-y-3">
                  <div className="flex justify-between items-center text-[14px] text-on-surface-variant">
                    <span>Subtotal</span>
                    <span className="tabular-nums text-on-surface">{formatPKR(cartSubtotal)}</span>
                  </div>
                  {cartDiscount > 0 && (
                    <div className="flex justify-between items-center text-[14px] text-secondary">
                      <span>Discount</span>
                      <span className="tabular-nums">−{formatPKR(cartDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center text-[14px] text-on-surface-variant">
                    <span>Insured Shipping</span>
                    <span className="text-secondary font-medium">Complimentary</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-3 border-t border-outline-variant/50">
                    <span className="text-[18px] font-medium text-on-surface">Total</span>
                    <span className="font-editorial text-[24px] text-on-surface tabular-nums">
                      {formatPKR(cartTotal)}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-6 bg-on-surface text-surface hover:bg-secondary transition-colors duration-200 rounded-lg py-3.5 px-6 text-[13px] font-medium tracking-[0.06em] uppercase"
                >
                  Complete Order
                </button>
              </>
            )}

            <div className="mt-5 flex items-center justify-center gap-2 text-on-surface-variant">
              <BadgeCheck className="w-4 h-4 text-secondary stroke-[1.75]" />
              <span className="text-[11px] font-medium">
                GIA & Hallmarked Authenticity Guaranteed
              </span>
            </div>
          </aside>
        </form>
      </main>
    </div>
  );
}

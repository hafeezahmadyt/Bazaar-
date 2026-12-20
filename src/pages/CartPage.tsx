import { useState } from 'react';
import { ArrowLeft, ArrowRight, BadgeCheck, ShoppingBag, Truck } from 'lucide-react';
import { JewelryImage } from '../components/JewelryImage';
import { useStore } from '../context/StoreContext';
import { formatPKR } from '../utils/format';

export function CartPage() {
  const {
    cart,
    products,
    cartCount,
    cartSubtotal,
    cartDiscount,
    cartTotal,
    promoCode,
    promoApplied,
    promoMessage,
    giftWrap,
    giftNote,
    setGiftWrap,
    setGiftNote,
    updateCartQuantity,
    removeCartItem,
    applyPromoCode,
    navigate,
  } = useStore();

  const [promoInput, setPromoInput] = useState(promoCode);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    applyPromoCode(promoInput);
  };

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-10 md:py-16 animate-fade-in">
      {/* Page Header */}
      <div className="mb-10 pb-6 border-b border-outline-variant/50 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium text-primary uppercase tracking-[0.12em] mb-2">
            Private Selection
          </p>
          <h1 className="font-editorial text-[32px] md:text-[40px] leading-[1.2] tracking-[-0.015em] font-normal text-on-surface tabular-nums">
            Your Shopping Bag ({cartCount})
          </h1>
        </div>
        <button
          type="button"
          onClick={() => navigate('shop', { search: '' })}
          className="text-[13px] font-medium text-on-surface-variant hover:text-primary transition-colors inline-flex items-center gap-1.5 self-start sm:self-auto"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Continue Exploring</span>
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="py-20 text-center bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-6">
          <ShoppingBag className="w-10 h-10 text-outline mx-auto mb-4 stroke-[1.25]" />
          <h2 className="font-editorial text-[26px] text-on-surface mb-2">
            Your shopping bag is currently empty
          </h2>
          <p className="text-[14px] text-on-surface-variant max-w-md mx-auto mb-6">
            Explore our curated 18K and 22K gold heirlooms, solitaire diamonds, and Zambian emerald creations.
          </p>
          <button
            type="button"
            onClick={() => navigate('shop', { search: '' })}
            className="px-8 py-3 bg-on-surface text-surface text-[13px] font-medium rounded-lg hover:bg-secondary transition-colors"
          >
            Explore Collection
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Columns: Cart Items & Gift Wrapping */}
          <section aria-label="Shopping Bag Items" className="lg:col-span-8 space-y-6">
            {cart.map((item, idx) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;
              return (
                <article
                  key={`${item.productId}-${item.selectedMetal}-${item.selectedLength}`}
                  className="bg-surface-container-lowest border border-outline-variant/40 rounded-lg p-5 md:p-6 flex flex-col sm:flex-row gap-6 transition-colors duration-200"
                >
                  <button
                    type="button"
                    onClick={() => navigate('product', { productId: product.id })}
                    className="w-full sm:w-32 md:w-36 aspect-[4/5] bg-surface-container-low rounded overflow-hidden shrink-0"
                  >
                    <JewelryImage
                      src={product.image}
                      alt={product.name}
                      fallbackLabel={product.name}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div>
                        <span className="inline-block bg-secondary text-on-secondary text-[11px] font-medium px-2 py-0.5 rounded mb-2">
                          {product.badge || 'In Stock'}
                        </span>
                        <button
                          type="button"
                          onClick={() => navigate('product', { productId: product.id })}
                          className="block text-left"
                        >
                          <h2 className="font-editorial text-[22px] leading-[28px] font-medium text-on-surface hover:text-primary transition-colors">
                            {product.name}
                          </h2>
                        </button>
                        <p className="text-[14px] text-on-surface-variant mt-1">
                          {item.selectedMetal} · {product.gemstone} · {item.selectedLength}
                        </p>
                      </div>
                      <p className="text-[16px] font-medium text-on-surface tabular-nums whitespace-nowrap">
                        {formatPKR(product.price * item.quantity)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-outline-variant/30">
                      {/* Quantity Stepper */}
                      <div className="inline-flex items-center border border-outline-variant rounded bg-surface">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => updateCartQuantity(idx, -1)}
                          className="px-3 py-1.5 text-on-surface-variant hover:text-on-surface transition-colors"
                        >
                          −
                        </button>
                        <span className="px-3 py-1.5 text-[13px] font-medium text-on-surface tabular-nums min-w-[2.25rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => updateCartQuantity(idx, 1)}
                          className="px-3 py-1.5 text-on-surface-variant hover:text-on-surface transition-colors"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeCartItem(idx)}
                        className="text-[13px] font-medium text-on-surface-variant hover:text-error transition-colors underline underline-offset-4"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Complimentary Luxury Gift Wrapping */}
            <div className="bg-surface-container-low border border-outline-variant/40 rounded-lg p-5 md:p-6 space-y-4">
              <label className="flex items-start gap-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded-xs border-on-surface accent-secondary"
                />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[16px] font-medium text-on-surface">
                      Complimentary Luxury Gift Wrapping
                    </span>
                    <span className="text-[11px] font-medium text-secondary uppercase tracking-[0.06em]">
                      Complimentary
                    </span>
                  </div>
                  <p className="text-[14px] text-on-surface-variant mt-1">
                    Presented in our signature champagne-gold embossed keepsake box with silk ribbon and a hand-calligraphed note card.
                  </p>
                </div>
              </label>

              {giftWrap && (
                <div className="pl-8 animate-fade-in">
                  <input
                    type="text"
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Add an optional hand-calligraphed message..."
                    className="w-full bg-surface border border-outline-variant rounded px-3.5 py-2 text-[13px] text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary"
                  />
                </div>
              )}
            </div>
          </section>

          {/* Right 4 Columns: Order Summary */}
          <aside
            aria-label="Order Summary"
            className="lg:col-span-4 bg-surface-container-lowest border border-outline-variant/50 rounded-lg p-6 md:p-8 lg:sticky lg:top-24"
          >
            <h2 className="font-editorial text-[22px] leading-[30px] font-medium text-on-surface pb-4 border-b border-outline-variant/40">
              Order Summary
            </h2>

            <div className="space-y-4 py-6 border-b border-outline-variant/40">
              <div className="flex items-center justify-between text-[14px]">
                <span className="text-on-surface-variant">Subtotal</span>
                <span className="text-on-surface tabular-nums">{formatPKR(cartSubtotal)}</span>
              </div>
              {cartDiscount > 0 && (
                <div className="flex items-center justify-between text-[14px]">
                  <span className="text-secondary">Privilege Discount (10%)</span>
                  <span className="text-secondary tabular-nums">−{formatPKR(cartDiscount)}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-[14px]">
                <span className="text-on-surface-variant">Insured Express Shipping</span>
                <span className="text-secondary font-medium">Complimentary</span>
              </div>
              <div className="flex items-center justify-between text-[14px]">
                <span className="text-on-surface-variant">Estimated Tax</span>
                <span className="text-on-surface tabular-nums">PKR 0</span>
              </div>
            </div>

            <div className="flex items-center justify-between py-6">
              <span className="text-[18px] font-medium text-on-surface">Total</span>
              <span className="font-editorial text-[24px] font-medium text-on-surface tabular-nums">
                {formatPKR(cartTotal)}
              </span>
            </div>

            {/* Promo Code */}
            <form onSubmit={handleApplyPromo} className="mb-6">
              <label
                htmlFor="promo-code"
                className="block text-[13px] font-medium text-on-surface-variant mb-2"
              >
                Promo Code
              </label>
              <div className="flex gap-2">
                <input
                  id="promo-code"
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Try BAZAAR10"
                  className="flex-1 bg-surface border border-outline-variant rounded px-3 py-2.5 text-[14px] text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 border border-primary-container text-on-surface text-[13px] font-medium rounded hover:bg-surface-container-low transition-colors whitespace-nowrap"
                >
                  Apply
                </button>
              </div>
              {promoApplied && promoMessage && (
                <p className="text-[11px] font-medium text-secondary mt-2">{promoMessage}</p>
              )}
            </form>

            <button
              type="button"
              onClick={() => navigate('checkout')}
              className="w-full bg-on-surface text-surface py-3.5 px-6 rounded text-[13px] font-medium tracking-[0.06em] uppercase hover:bg-secondary transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="mt-8 pt-6 border-t border-outline-variant/40 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <BadgeCheck className="w-5 h-5 text-primary shrink-0 stroke-[1.5]" />
                <span className="text-[11px] font-medium text-on-surface-variant">
                  Certified Authenticity
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-primary shrink-0 stroke-[1.5]" />
                <span className="text-[11px] font-medium text-on-surface-variant">
                  Insured Delivery
                </span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}

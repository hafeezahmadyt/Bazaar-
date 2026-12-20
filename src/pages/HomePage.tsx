import { useState, type PointerEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { JewelryImage } from '../components/JewelryImage';
import { useStore } from '../context/StoreContext';
import {
  BRIDAL_BANNER_IMAGE,
  CATEGORY_CARDS,
  HERO_IMAGE,
  TESTIMONIALS,
} from '../data/seed';
import type { Product } from '../types';
import { formatPKR } from '../utils/format';

interface HeroRipple {
  id: number;
  x: number;
  y: number;
}

export function HomePage() {
  const { products, navigate, addToCart, openBooking } = useStore();
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [ripples, setRipples] = useState<HeroRipple[]>([]);

  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);

  const handleQuickAdd = (product: Product) => {
    addToCart(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1000);
  };

  const handleHeroPointerDown = (e: PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const id = Date.now() + Math.random();
    setRipples((prev) => [...prev.slice(-4), { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 2500);
  };

  return (
    <main className="animate-fade-in">
      {/* Hero Section with Soft Animated Water */}
      <section
        onPointerDown={handleHeroPointerDown}
        className="relative w-full min-h-[600px] lg:min-h-[760px] flex items-center overflow-hidden bg-surface-container-low"
      >
        <div className="absolute inset-0 z-0 overflow-hidden">
          <JewelryImage
            src={HERO_IMAGE}
            alt="22k champagne gold, diamond, and emerald necklace resting on sunlit ivory travertine partially submerged in calm rippling water"
            className="w-full h-full object-cover object-center animate-water-drift"
          />

          {/* Soft Sunlit Caustic Water Shimmer Layers */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-soft-light"
          >
            <div className="animate-caustic-a absolute -inset-x-[20%] top-[42%] h-[70%] bg-[radial-gradient(ellipse_48%_36%_at_64%_55%,rgba(255,252,244,0.85),rgba(232,217,188,0.35)_45%,transparent_75%)]" />
            <div className="animate-caustic-b absolute -inset-x-[20%] top-[10%] h-[85%] bg-[radial-gradient(ellipse_42%_28%_at_58%_48%,rgba(214,238,232,0.55),rgba(255,250,240,0.22)_50%,transparent_75%)]" />
          </div>

          {/* Ambient Concentric Ripples Aligned Under the Emerald Pendant */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            {[0, 2.25, 4.5].map((delay) => (
              <span
                key={delay}
                style={{ animationDelay: `${delay}s`, left: '63.5%', top: '71%' }}
                className="animate-water-ripple absolute w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] rounded-full border border-white/70 shadow-[0_0_22px_rgba(255,255,255,0.45),inset_0_0_16px_rgba(200,169,107,0.18)]"
              />
            ))}
            {[1.1, 3.4].map((delay) => (
              <span
                key={delay}
                style={{ animationDelay: `${delay}s`, left: '63.5%', top: '71%' }}
                className="animate-water-ripple absolute w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] rounded-full border border-primary-fixed/55 shadow-[0_0_14px_rgba(255,255,255,0.35)]"
              />
            ))}

            {/* Gentle Interactive Tap/Click Ripples */}
            {ripples.map((r) => (
              <span
                key={r.id}
                style={{ left: `${r.x}%`, top: `${r.y}%` }}
                className="animate-water-click-ripple absolute w-56 h-56 rounded-full border border-white/80 shadow-[0_0_18px_rgba(255,255,255,0.5)]"
              />
            ))}
          </div>

          {/* Measured Ivory Scrim for High Text Legibility */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-surface/92 via-surface/55 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 py-20 lg:py-24">
          <div className="max-w-xl space-y-6">
            <p className="text-[11px] font-medium text-primary uppercase tracking-[0.14em]">
              Haute Joaillerie Collection
            </p>
            <h1 className="font-editorial text-[40px] sm:text-[48px] lg:text-[56px] leading-[1.12] tracking-[-0.02em] font-normal text-on-surface text-balance">
              Elegance in Every Detail
            </h1>
            <p className="text-[16px] leading-[26px] text-on-surface-variant max-w-md">
              Handcrafted heirlooms in 22k gold, conflict-free diamonds, and Colombian emeralds—designed to endure across generations.
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('shop', { search: '' })}
                className="inline-flex items-center justify-center px-8 py-3.5 bg-on-surface text-surface text-[13px] font-medium tracking-[0.04em] rounded-lg hover:bg-secondary transition-colors duration-200 whitespace-nowrap"
              >
                Explore Collection
              </button>
              <a
                href="#bridal"
                className="inline-flex items-center justify-center px-8 py-3.5 bg-transparent border border-primary-container text-on-surface text-[13px] font-medium tracking-[0.04em] rounded-lg hover:bg-primary-container/10 transition-colors duration-200 whitespace-nowrap"
              >
                Bridal Atelier
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="w-full max-w-7xl mx-auto px-6 sm:px-8 py-20" id="categories">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-[11px] font-medium text-primary uppercase tracking-[0.12em] mb-2">
              Curated Silhouettes
            </p>
            <h2 className="font-editorial text-[30px] md:text-[40px] leading-[1.2] tracking-[-0.015em] font-normal text-on-surface">
              Shop by Category
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('shop', { search: '' })}
            className="text-[13px] font-medium tracking-[0.04em] text-on-surface-variant hover:text-primary border-b border-outline-variant pb-1 transition-colors duration-200 self-start md:self-auto"
          >
            View All Pieces
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORY_CARDS.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => navigate('shop', { category: cat.name, search: '' })}
              className="group block text-left"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-surface-container-low border border-outline-variant/30 mb-4">
                <JewelryImage
                  src={cat.image}
                  alt={cat.alt}
                  fallbackLabel={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-editorial text-[22px] leading-[30px] font-medium text-on-surface group-hover:text-primary transition-colors">
                  {cat.name}
                </h3>
                <ArrowRight className="w-4 h-4 text-on-surface-variant group-hover:translate-x-1 transition-transform stroke-[1.6]" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Jewelry */}
      <section className="w-full bg-surface-container-low py-20 border-y border-outline-variant/40" id="featured">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-[11px] font-medium text-primary uppercase tracking-[0.12em] mb-2">
                New Arrivals
              </p>
              <h2 className="font-editorial text-[30px] md:text-[40px] leading-[1.2] tracking-[-0.015em] font-normal text-on-surface">
                Featured Jewelry
              </h2>
            </div>
            <p className="text-[12px] tracking-[0.06em] uppercase text-on-surface-variant">
              22k Gold · VVS Diamonds · Certified Origins
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <article
                key={product.id}
                className="group bg-surface border border-primary-container/25 p-4 flex flex-col justify-between transition-colors duration-200 hover:border-primary-container"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => navigate('product', { productId: product.id })}
                    className="block w-full text-left"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-surface-container-low mb-4">
                      <JewelryImage
                        src={product.image}
                        alt={product.name}
                        fallbackLabel={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {product.badge && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 bg-secondary text-on-secondary text-[11px] font-medium tracking-[0.04em] rounded">
                          {product.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em] mb-1">
                      {product.shortSpec}
                    </p>
                    <h3 className="font-editorial text-[21px] leading-[28px] font-medium text-on-surface mb-3 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                  </button>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-outline-variant/30">
                  <span className="text-[15px] font-medium text-on-surface tabular-nums">
                    {formatPKR(product.price)}
                  </span>
                  <button
                    type="button"
                    disabled={product.stock <= 0}
                    onClick={() => handleQuickAdd(product)}
                    className="text-[13px] font-medium tracking-[0.04em] text-primary hover:text-secondary disabled:text-outline disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                  >
                    {product.stock <= 0
                      ? 'Sold Out'
                      : recentlyAddedId === product.id
                        ? 'Added'
                        : '+ Add'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="w-full max-w-7xl mx-auto px-6 sm:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-[11px] font-medium text-primary uppercase tracking-[0.12em] mb-2">
              Collector Favorites
            </p>
            <h2 className="font-editorial text-[30px] md:text-[40px] leading-[1.2] tracking-[-0.015em] font-normal text-on-surface">
              Best Sellers
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('shop', { search: '' })}
            className="text-[13px] font-medium tracking-[0.04em] text-on-surface-variant hover:text-primary border-b border-outline-variant pb-1 transition-colors duration-200 self-start md:self-auto"
          >
            Shop All Best Sellers
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <article
              key={product.id}
              className="group bg-surface border border-outline-variant/40 p-4 flex flex-col justify-between hover:border-primary-container transition-colors duration-200"
            >
              <div>
                <button
                  type="button"
                  onClick={() => navigate('product', { productId: product.id })}
                  className="block w-full text-left"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-surface-container-low mb-4">
                    <JewelryImage
                      src={product.image}
                      alt={product.name}
                      fallbackLabel={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.badge && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-surface-container-low text-on-surface text-[11px] font-medium tracking-[0.04em] rounded border border-outline-variant/40">
                        {product.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em] mb-1">
                    {product.shortSpec}
                  </p>
                  <h3 className="font-editorial text-[21px] leading-[28px] font-medium text-on-surface mb-3 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                </button>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-outline-variant/30">
                <span className="text-[15px] font-medium text-on-surface tabular-nums">
                  {formatPKR(product.price)}
                </span>
                <button
                  type="button"
                  disabled={product.stock <= 0}
                  onClick={() => handleQuickAdd(product)}
                  className="text-[13px] font-medium tracking-[0.04em] text-primary hover:text-secondary disabled:text-outline transition-colors whitespace-nowrap"
                >
                  {recentlyAddedId === product.id ? 'Added' : '+ Add'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bridal Collection Editorial Split Banner */}
      <section className="w-full bg-on-secondary-fixed text-surface" id="bridal">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-8 md:p-16 flex flex-col justify-center space-y-6">
            <p className="text-[11px] font-medium text-primary-container uppercase tracking-[0.14em]">
              The Bridal Atelier
            </p>
            <h2 className="font-editorial text-[32px] md:text-[40px] leading-[1.2] tracking-[-0.015em] font-normal text-surface text-balance">
              Heirlooms for Your Forever
            </h2>
            <p className="text-[16px] leading-[26px] text-surface/80 max-w-md">
              From bespoke polki chokers to certified solitaire engagement rings, our master artisans craft one-of-a-kind bridal suites tailored to your story.
            </p>
            <div className="pt-3 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate('shop', { category: 'Bridal', search: '' })}
                className="inline-flex items-center justify-center px-8 py-3.5 bg-primary-container text-on-primary-fixed text-[13px] font-medium tracking-[0.04em] rounded-lg hover:bg-primary-fixed transition-colors duration-200 whitespace-nowrap"
              >
                Explore Bridal Suite
              </button>
              <button
                type="button"
                onClick={() => openBooking('Bridal Suite Consultation')}
                className="inline-flex items-center justify-center px-8 py-3.5 border border-primary-container text-primary-container text-[13px] font-medium tracking-[0.04em] rounded-lg hover:bg-primary-container/10 transition-colors duration-200 whitespace-nowrap"
              >
                Book Private Viewing
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[380px] lg:min-h-[540px]">
            <JewelryImage
              src={BRIDAL_BANNER_IMAGE}
              alt="South Asian bridal jewelry set featuring 22k gold, uncut polki diamonds, and emerald choker on deep emerald velvet"
              fallbackLabel="Bridal Atelier"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="w-full max-w-7xl mx-auto px-6 sm:px-8 py-20" id="testimonials">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-[11px] font-medium text-primary uppercase tracking-[0.12em] mb-2">
            Clientele
          </p>
          <h2 className="font-editorial text-[30px] md:text-[40px] leading-[1.2] tracking-[-0.015em] font-normal text-on-surface">
            Words of Appreciation
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.author}
              className="bg-surface-container-low border border-outline-variant/40 p-8 flex flex-col justify-between"
            >
              <p className="font-editorial text-[20px] leading-[30px] text-on-surface italic mb-6">
                "{item.quote}"
              </p>
              <footer className="text-[13px] font-medium tracking-[0.03em] text-on-surface-variant">
                — {item.author}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </main>
  );
}

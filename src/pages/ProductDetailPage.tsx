import { useEffect, useState } from 'react';
import { Check, ChevronDown, ShoppingBag, Star, X } from 'lucide-react';
import { JewelryImage } from '../components/JewelryImage';
import { useStore } from '../context/StoreContext';
import { formatPKR } from '../utils/format';

export function ProductDetailPage() {
  const { products, selectedProductId, navigate, addToCart, openBooking } = useStore();
  const product = products.find((p) => p.id === selectedProductId) || products[0];

  const [activeImage, setActiveImage] = useState(product.gallery[0] || product.image);
  const [selectedMetal, setSelectedMetal] = useState(product.availableMetals[0] || product.metal);
  const [selectedLength, setSelectedLength] = useState(
    product.availableLengths[0] || 'Standard',
  );
  const [openAccordion, setOpenAccordion] = useState<string>('craftsmanship');
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    setActiveImage(product.gallery[0] || product.image);
    setSelectedMetal(product.availableMetals[0] || product.metal);
    setSelectedLength(product.availableLengths[0] || 'Standard');
    setOpenAccordion('craftsmanship');
  }, [product.id]);

  const related = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => (a.category === product.category ? -1 : b.category === product.category ? 1 : 0))
    .slice(0, 4);

  const handleAdd = () => {
    addToCart(product, { metal: selectedMetal, length: selectedLength });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1500);
  };

  const toggleAccordion = (key: string) => {
    setOpenAccordion((prev) => (prev === key ? '' : key));
  };

  const galleryThumbs =
    product.gallery.length >= 4 ? product.gallery.slice(0, 4) : product.gallery;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8 animate-fade-in">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-on-surface-variant">
          <li>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="hover:text-primary transition-colors"
            >
              Home
            </button>
          </li>
          <li className="text-outline">/</li>
          <li>
            <button
              type="button"
              onClick={() => navigate('shop', { category: product.category, search: '' })}
              className="hover:text-primary transition-colors"
            >
              {product.category}
            </button>
          </li>
          <li className="text-outline">/</li>
          <li aria-current="page" className="text-on-surface truncate max-w-xs sm:max-w-none">
            {product.name}
          </li>
        </ol>
      </nav>

      {/* 12-Column Split Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left 7 Columns: Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-[4/5] w-full bg-surface-container-low overflow-hidden border border-outline-variant/40">
            <JewelryImage
              src={activeImage}
              alt={product.name}
              fallbackLabel={product.name}
              className="w-full h-full object-cover transition-opacity duration-300"
            />
          </div>

          {galleryThumbs.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {galleryThumbs.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`aspect-[4/5] bg-surface-container-low overflow-hidden transition-all ${
                    activeImage === img
                      ? 'border-2 border-primary'
                      : 'border border-outline-variant hover:border-primary-container'
                  }`}
                >
                  <JewelryImage
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right 5 Columns: Sticky Purchase Module */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <div className="space-y-3 border-b border-outline-variant pb-6">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-block bg-secondary text-on-secondary text-[11px] font-medium px-2.5 py-1 rounded uppercase tracking-[0.06em]">
                {product.stock <= 0 ? 'Out of Stock' : product.badge || 'Certified'}
              </span>
              <div
                aria-label={`${product.rating} out of 5 stars`}
                className="flex items-center gap-0.5"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-primary fill-primary stroke-[1.5]"
                  />
                ))}
                <span className="text-[11px] text-on-surface-variant ml-1.5 tabular-nums">
                  ({product.reviewsCount})
                </span>
              </div>
            </div>

            <h1 className="font-editorial text-[28px] sm:text-[32px] leading-[1.22] font-medium text-on-surface">
              {product.name}
            </h1>
            <p className="text-[19px] font-medium text-on-surface tabular-nums">
              {formatPKR(product.price)}
            </p>
            <p className="text-[14px] leading-[22px] text-on-surface-variant pt-1">
              {product.description}
            </p>
          </div>

          {/* Metal Selector */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <span className="text-[13px] font-medium text-on-surface">Metal</span>
              <span className="text-[14px] text-on-surface-variant">{selectedMetal}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {product.availableMetals.map((metal) => {
                const isSelected = selectedMetal === metal;
                const swatchClass = metal.includes('White') || metal.includes('Platinum')
                  ? 'bg-surface-container-highest'
                  : metal.includes('Rose')
                    ? 'bg-[#d9a79c]'
                    : 'bg-primary-container';
                return (
                  <button
                    key={metal}
                    type="button"
                    onClick={() => setSelectedMetal(metal)}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-[13px] font-medium transition-all ${
                      isSelected
                        ? 'border border-primary bg-surface-container-low text-on-surface'
                        : 'border border-outline-variant bg-surface text-on-surface-variant hover:border-primary-container'
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full border border-outline ${swatchClass}`} />
                    <span className="truncate">{metal}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Length / Size Selector */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <span className="text-[13px] font-medium text-on-surface">{product.lengthLabel}</span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="text-[11px] font-medium text-primary underline underline-offset-4 hover:text-on-primary-fixed-variant"
              >
                Size Guide
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {product.availableLengths.map((len) => {
                const isSelected = selectedLength === len;
                return (
                  <button
                    key={len}
                    type="button"
                    onClick={() => setSelectedLength(len)}
                    className={`py-2.5 px-3 rounded-lg text-[13px] font-medium transition-all ${
                      isSelected
                        ? 'border border-primary bg-surface-container-low text-on-surface'
                        : 'border border-outline-variant bg-surface text-on-surface-variant hover:border-primary-container'
                    }`}
                  >
                    {len}
                  </button>
                );
              })}
            </div>
          </div>

          {/* CTAs */}
          <div className="space-y-3 pt-2">
            <button
              type="button"
              disabled={product.stock <= 0}
              onClick={handleAdd}
              className={`w-full py-3.5 px-6 rounded-lg text-[13px] font-medium tracking-[0.04em] transition-colors duration-200 flex items-center justify-center gap-2 ${
                addedFeedback
                  ? 'bg-secondary text-on-secondary'
                  : 'bg-on-surface text-surface hover:bg-secondary disabled:bg-outline disabled:cursor-not-allowed'
              }`}
            >
              {product.stock <= 0 ? (
                <span>Currently Out of Stock</span>
              ) : addedFeedback ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 stroke-[1.75]" />
                  <span>Add to Bag</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => openBooking(product.name)}
              className="w-full py-3.5 px-6 rounded-lg bg-transparent border border-primary-container text-on-surface text-[13px] font-medium tracking-[0.04em] hover:bg-surface-container-low transition-colors duration-200"
            >
              Book Private Viewing
            </button>
          </div>

          {/* Accordions */}
          <div className="border-t border-outline-variant pt-2 divide-y divide-outline-variant">
            {[
              {
                key: 'craftsmanship',
                title: 'Craftsmanship & Materials',
                body: product.craftsmanship,
              },
              {
                key: 'certification',
                title: 'Hallmarking & Certification',
                body: product.certification,
              },
              {
                key: 'delivery',
                title: 'Complimentary Delivery & Returns',
                body: 'Insured, signature-required courier delivery across Pakistan within 3–5 business days. Enjoy complimentary 14-day returns and lifetime ultrasonic cleaning at any BAZAAR salon.',
              },
            ].map((acc) => {
              const isOpen = openAccordion === acc.key;
              return (
                <div key={acc.key} className="py-3.5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleAccordion(acc.key)}
                    className="w-full flex justify-between items-center text-left text-[13px] font-medium text-on-surface"
                  >
                    <span>{acc.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-on-surface-variant transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pt-3 text-[14px] leading-[22px] text-on-surface-variant animate-fade-in">
                      {acc.body}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* You May Also Like */}
      <section className="mt-20 pt-12 border-t border-outline-variant">
        <div className="flex justify-between items-end mb-8">
          <h2 className="font-editorial text-[28px] leading-[36px] font-medium text-on-surface">
            You May Also Like
          </h2>
          <button
            type="button"
            onClick={() => navigate('shop', { category: product.category, search: '' })}
            className="text-[13px] font-medium text-primary hover:underline underline-offset-4"
          >
            View All {product.category}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate('product', { productId: item.id })}
              className="group block text-left space-y-3"
            >
              <div className="aspect-[4/5] bg-surface-container-low overflow-hidden border border-primary-container/20">
                <JewelryImage
                  src={item.image}
                  alt={item.name}
                  fallbackLabel={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="space-y-1">
                <h3 className="font-editorial text-[20px] leading-[26px] font-medium text-on-surface group-hover:text-primary transition-colors">
                  {item.name}
                </h3>
                <p className="text-[14px] text-on-surface-variant tabular-nums">
                  {formatPKR(item.price)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-xs p-4 animate-fade-in"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            className="bg-surface-container-lowest border border-outline-variant rounded-xl max-w-md w-full p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-outline-variant/60">
              <h3 className="font-editorial text-[22px] text-on-surface">BAZAAR Size Guide</h3>
              <button
                type="button"
                aria-label="Close size guide"
                onClick={() => setSizeGuideOpen(false)}
                className="text-on-surface-variant hover:text-on-surface"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="py-4 text-[13px] text-on-surface-variant space-y-3">
              <p>Complimentary bespoke resizing is included with every fine jewelry acquisition.</p>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant/60 text-[11px] uppercase text-on-surface">
                    <th className="py-2">Measurement</th>
                    <th className="py-2">Standard Fit</th>
                    <th className="py-2 text-right">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/40 tabular-nums">
                  <tr>
                    <td className="py-2.5">Choker</td>
                    <td className="py-2.5">15" – 16"</td>
                    <td className="py-2.5 text-right">Collarbone drape</td>
                  </tr>
                  <tr>
                    <td className="py-2.5">Princess</td>
                    <td className="py-2.5">17" – 18"</td>
                    <td className="py-2.5 text-right">Everyday pendant</td>
                  </tr>
                  <tr>
                    <td className="py-2.5">Ring US 6</td>
                    <td className="py-2.5">16.5 mm</td>
                    <td className="py-2.5 text-right">Inner diameter</td>
                  </tr>
                  <tr>
                    <td className="py-2.5">Bracelet</td>
                    <td className="py-2.5">6.5" – 7.0"</td>
                    <td className="py-2.5 text-right">Tailored wrist</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <button
              type="button"
              onClick={() => setSizeGuideOpen(false)}
              className="w-full py-2.5 bg-on-surface text-surface rounded-lg text-[13px] font-medium hover:bg-secondary transition-colors"
            >
              Close Guide
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

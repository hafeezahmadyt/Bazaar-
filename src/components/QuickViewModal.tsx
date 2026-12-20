import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPKR } from '../utils/format';
import { JewelryImage } from './JewelryImage';

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addToCart, navigate } = useStore();

  if (!quickViewProduct) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-xs p-4 animate-fade-in"
      onClick={closeQuickView}
      role="dialog"
      aria-modal="true"
      aria-labelledby="qv-title"
    >
      <div
        className="bg-surface border border-outline-variant rounded-xl max-w-2xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-2 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-surface-container-low aspect-[4/5] md:aspect-auto md:min-h-[420px]">
          <JewelryImage
            src={quickViewProduct.image}
            alt={quickViewProduct.name}
            fallbackLabel={quickViewProduct.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start gap-4 mb-4">
              <span className="text-[11px] font-medium tracking-[0.08em] text-primary uppercase">
                {quickViewProduct.metal} · {quickViewProduct.gemstone}
              </span>
              <button
                type="button"
                aria-label="Close quick view"
                onClick={closeQuickView}
                className="text-on-surface-variant hover:text-on-surface transition-colors -mt-1 -mr-1 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <h2
              id="qv-title"
              className="font-editorial text-[26px] leading-[34px] font-medium text-on-surface mb-2"
            >
              {quickViewProduct.name}
            </h2>
            <p className="text-[18px] font-medium text-on-surface-variant tabular-nums mb-5">
              {formatPKR(quickViewProduct.price)}
            </p>
            <p className="text-[14px] leading-[22px] text-on-surface-variant mb-6">
              {quickViewProduct.description}
            </p>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              disabled={quickViewProduct.stock <= 0}
              onClick={() => {
                addToCart(quickViewProduct);
                closeQuickView();
              }}
              className="w-full py-3 px-4 rounded-lg bg-on-surface text-surface text-[13px] font-medium tracking-[0.04em] hover:bg-secondary disabled:bg-outline disabled:cursor-not-allowed transition-colors"
            >
              {quickViewProduct.stock <= 0 ? 'Currently Out of Stock' : 'Add to Shopping Bag'}
            </button>
            <button
              type="button"
              onClick={() => {
                const id = quickViewProduct.id;
                closeQuickView();
                navigate('product', { productId: id });
              }}
              className="w-full py-3 px-4 rounded-lg border border-primary-container text-on-surface text-[13px] font-medium tracking-[0.04em] hover:bg-surface-container-low transition-colors"
            >
              View Full Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

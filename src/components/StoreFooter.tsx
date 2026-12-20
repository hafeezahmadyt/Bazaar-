import { useStore } from '../context/StoreContext';

export function StoreFooter() {
  const { navigate, openBooking } = useStore();

  return (
    <footer className="w-full bg-surface-container-low border-t border-outline-variant mt-auto no-print">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-outline-variant/50">
          <div className="md:col-span-5 space-y-3">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-editorial text-[22px] text-on-surface tracking-[0.18em] uppercase block hover:text-primary transition-colors"
            >
              BAZAAR
            </button>
            <p className="text-[14px] leading-[22px] text-on-surface-variant max-w-sm">
              Fine jewelry crafted in 18k and 22k gold with ethically sourced gemstones. Designed for quiet permanence.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6">
            <div className="space-y-2.5">
              <p className="text-[11px] font-medium text-on-surface uppercase tracking-[0.08em]">
                Maison
              </p>
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('home')}
                    className="text-[14px] text-on-surface-variant hover:text-primary transition-colors"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('shop', { search: '' })}
                    className="text-[14px] text-on-surface-variant hover:text-primary transition-colors"
                  >
                    Collections
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('admin-dashboard')}
                    className="text-[14px] text-on-surface-variant hover:text-primary transition-colors"
                  >
                    Admin Portal
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="text-[11px] font-medium text-on-surface uppercase tracking-[0.08em]">
                Client Care
              </p>
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() => openBooking()}
                    className="text-[14px] text-on-surface-variant hover:text-primary transition-colors"
                  >
                    Private Viewings
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('cart')}
                    className="text-[14px] text-on-surface-variant hover:text-primary transition-colors"
                  >
                    Shopping Bag
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="text-[11px] font-medium text-on-surface uppercase tracking-[0.08em]">
                Salons
              </p>
              <ul className="space-y-2 text-[14px] text-on-surface-variant">
                <li>Lahore · Gulberg III</li>
                <li>Karachi · Clifton</li>
                <li>Islamabad · F-7/2</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] tracking-[0.05em] text-on-surface-variant">
            © 2025 BAZAAR. Elegance in Every Detail.
          </p>
          <p className="text-[11px] tracking-[0.05em] text-on-surface-variant">
            All prices in Pakistani Rupee (PKR)
          </p>
        </div>
      </div>
    </footer>
  );
}

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Archive,
  CheckCircle2,
  Diamond,
  FilterX,
  Pencil,
  Plus,
  Search,
  X,
  XCircle,
} from 'lucide-react';
import { JewelryImage } from '../../components/JewelryImage';
import { useStore } from '../../context/StoreContext';
import type { Product, ProductCategory, StockStatus } from '../../types';
import { formatPKR, getStockStatus } from '../../utils/format';

interface FormState {
  name: string;
  sku: string;
  collection: string;
  category: ProductCategory;
  metal: string;
  gemstone: string;
  price: string;
  stock: string;
  description: string;
}

const EMPTY_FORM: FormState = {
  name: '',
  sku: '',
  collection: 'Royal Heritage',
  category: 'Necklaces',
  metal: '22K Gold',
  gemstone: 'Emerald',
  price: '',
  stock: '5',
  description: '',
};

const PLACEHOLDER_PRODUCT_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC8wZ33Mr7iSgR1JFBW7Iisqieek12EsKSWRr6WIPB756EumFB63mKKqETt226wP_Zo3YiCQKKW2h1IEsGKo3wwh83jG2WN_QzNcNXzWu0xgxGNYPMnmzR9jGRDqziubr3j5n591dl14JNrVnQa7SQNpSskNT61_h5bAz_lT-ef1PJAfN6Fjr2RtkPQiNjFKCqPU0vVFPD0nRBXp-NJLG8BrtCfGpu10f0XIDJ8vD1g';

export function ProductManagementPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);

  const stats = useMemo(() => {
    let inStock = 0;
    let lowStock = 0;
    let outOfStock = 0;
    products.forEach((p) => {
      const st = getStockStatus(p.stock);
      if (st === 'In Stock') inStock++;
      else if (st === 'Low Stock') lowStock++;
      else outOfStock++;
    });
    return { total: products.length, inStock, lowStock, outOfStock };
  }, [products]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const status = getStockStatus(p.stock);
      if (q && !p.name.toLowerCase().includes(q) && !p.sku.toLowerCase().includes(q)) return false;
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      if (statusFilter !== 'all' && status !== statusFilter) return false;
      return true;
    });
  }, [products, searchQuery, categoryFilter, statusFilter]);

  const openAddModal = () => {
    setEditingProduct(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setForm({
      name: product.name,
      sku: product.sku,
      collection: product.collection,
      category: product.category,
      metal: product.metal,
      gemstone: product.gemstone,
      price: String(product.price),
      stock: String(product.stock),
      description: product.description,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Math.max(0, Number(form.price) || 0);
    const numericStock = Math.max(0, Math.floor(Number(form.stock) || 0));

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        name: form.name.trim(),
        sku: form.sku.trim(),
        collection: form.collection.trim() || 'Royal Heritage',
        category: form.category,
        metal: form.metal,
        gemstone: form.gemstone,
        shortSpec: `${form.metal} · ${form.gemstone}`,
        price: numericPrice,
        stock: numericStock,
        maxStock: Math.max(editingProduct.maxStock, numericStock, 8),
        description: form.description.trim() || editingProduct.description,
      });
    } else {
      addProduct({
        sku: form.sku.trim() || `BZR-NEW-${Date.now().toString().slice(-3)}`,
        name: form.name.trim(),
        collection: form.collection.trim() || 'Royal Heritage',
        category: form.category,
        metal: form.metal,
        gemstone: form.gemstone,
        shortSpec: `${form.metal} · ${form.gemstone}`,
        price: numericPrice,
        stock: numericStock,
        maxStock: Math.max(numericStock, 10),
        badge: numericStock > 0 ? 'In Stock' : undefined,
        featured: false,
        bestSeller: false,
        rating: 5,
        reviewsCount: 0,
        description:
          form.description.trim() ||
          'Handcrafted by master artisans with hallmarked precious metals and ethically sourced gemstones.',
        craftsmanship:
          'Individually hand-finished at our Lahore atelier with precision gemstone setting.',
        certification: 'Accompanied by BAZAAR purity hallmark and authenticity dossier.',
        image: PLACEHOLDER_PRODUCT_IMG,
        gallery: [PLACEHOLDER_PRODUCT_IMG],
        availableMetals: [form.metal, '18K White Gold'],
        availableLengths: ['Standard'],
        lengthLabel: 'Size',
      });
    }
    setModalOpen(false);
  };

  const renderStatusBadge = (status: StockStatus) => {
    if (status === 'In Stock') {
      return (
        <span className="inline-flex items-center px-2.5 py-1 rounded bg-secondary text-on-secondary text-[11px] font-medium whitespace-nowrap">
          In Stock
        </span>
      );
    }
    if (status === 'Low Stock') {
      return (
        <span className="inline-flex items-center px-2.5 py-1 rounded bg-primary-fixed text-on-primary-fixed-variant text-[11px] font-medium whitespace-nowrap">
          Low Stock
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2.5 py-1 rounded bg-error-container text-on-error-container text-[11px] font-medium whitespace-nowrap">
        Out of Stock
      </span>
    );
  };

  return (
    <main className="flex-1 min-w-0 bg-surface animate-fade-in">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-8 py-8 space-y-6">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2">
          <div>
            <p className="text-[11px] font-medium text-primary uppercase tracking-[0.12em] mb-1">
              Catalog & Vault
            </p>
            <h1 className="font-editorial text-[32px] lg:text-[40px] leading-[1.2] tracking-[-0.015em] font-normal text-on-surface">
              Product & Inventory Management
            </h1>
          </div>
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-2 bg-on-surface text-surface-container-lowest hover:bg-secondary transition-colors duration-200 px-5 py-3 rounded-lg text-[13px] font-medium shrink-0 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Jewelry</span>
          </button>
        </header>

        {/* Summary KPI Strip */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-5">
            <div className="flex items-center justify-between text-on-surface-variant mb-2">
              <span className="text-[11px] font-medium uppercase tracking-[0.06em]">
                Total Vault Pieces
              </span>
              <Diamond className="w-4 h-4 text-primary stroke-[1.6]" />
            </div>
            <div className="font-editorial text-[28px] leading-[34px] text-on-surface tabular-nums">
              {stats.total}
            </div>
            <p className="text-[13px] text-on-surface-variant mt-1">Across 5 collections</p>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-5">
            <div className="flex items-center justify-between text-on-surface-variant mb-2">
              <span className="text-[11px] font-medium uppercase tracking-[0.06em]">In Stock</span>
              <CheckCircle2 className="w-4 h-4 text-secondary stroke-[1.6]" />
            </div>
            <div className="font-editorial text-[28px] leading-[34px] text-on-surface tabular-nums">
              {stats.inStock}
            </div>
            <p className="text-[13px] text-secondary mt-1">Ready for dispatch</p>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-5">
            <div className="flex items-center justify-between text-on-surface-variant mb-2">
              <span className="text-[11px] font-medium uppercase tracking-[0.06em]">Low Stock</span>
              <AlertTriangle className="w-4 h-4 text-primary stroke-[1.6]" />
            </div>
            <div className="font-editorial text-[28px] leading-[34px] text-on-surface tabular-nums">
              {stats.lowStock}
            </div>
            <p className="text-[13px] text-primary mt-1">Requires atelier restock</p>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-5">
            <div className="flex items-center justify-between text-on-surface-variant mb-2">
              <span className="text-[11px] font-medium uppercase tracking-[0.06em]">
                Out of Stock
              </span>
              <XCircle className="w-4 h-4 text-error stroke-[1.6]" />
            </div>
            <div className="font-editorial text-[28px] leading-[34px] text-on-surface tabular-nums">
              {stats.outOfStock}
            </div>
            <p className="text-[13px] text-error mt-1">Awaiting craftsmanship</p>
          </div>
        </section>

        {/* Filter & Search Bar */}
        <section className="bg-surface-container-low border border-outline-variant/60 rounded-lg p-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-5">
              <label className="block text-[12px] font-medium text-on-surface-variant mb-1.5">
                Search by SKU / Name
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g. BZR-NCK-014 or Zoya..."
                  className="w-full pl-9 pr-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="md:col-span-3">
              <label className="block text-[12px] font-medium text-on-surface-variant mb-1.5">
                Category
              </label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-3 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-[14px] text-on-surface focus:outline-none focus:border-primary"
              >
                <option value="all">All Categories</option>
                <option value="Necklaces">Necklaces</option>
                <option value="Rings">Rings</option>
                <option value="Earrings">Earrings</option>
                <option value="Bracelets">Bracelets</option>
                <option value="Bridal">Bridal</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <label className="block text-[12px] font-medium text-on-surface-variant mb-1.5">
                Stock Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-[14px] text-on-surface focus:outline-none focus:border-primary"
              >
                <option value="all">All Statuses</option>
                <option value="In Stock">In Stock</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>

            <div className="md:col-span-1 flex justify-end">
              <button
                type="button"
                title="Reset Filters"
                aria-label="Reset filters"
                onClick={() => {
                  setSearchQuery('');
                  setCategoryFilter('all');
                  setStatusFilter('all');
                }}
                className="w-full md:w-auto px-3 py-2 border border-outline-variant rounded-lg bg-surface-container-lowest hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors flex items-center justify-center"
              >
                <FilterX className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Data Table */}
        <section className="bg-surface-container-lowest border border-outline-variant/70 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low">
                  <th className="py-3.5 px-5 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                    Product
                  </th>
                  <th className="py-3.5 px-4 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                    SKU
                  </th>
                  <th className="py-3.5 px-4 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                    Category
                  </th>
                  <th className="py-3.5 px-4 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                    Metal / Gemstone
                  </th>
                  <th className="py-3.5 px-4 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em] text-right">
                    Price (PKR)
                  </th>
                  <th className="py-3.5 px-4 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                    Stock Level
                  </th>
                  <th className="py-3.5 px-4 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em]">
                    Status
                  </th>
                  <th className="py-3.5 px-5 text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.06em] text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/50">
                {filtered.map((product) => {
                  const status = getStockStatus(product.stock);
                  const pct = Math.min(100, Math.round((product.stock / Math.max(1, product.maxStock)) * 100));
                  const barColor =
                    status === 'In Stock'
                      ? 'bg-secondary'
                      : status === 'Low Stock'
                        ? 'bg-primary-container'
                        : 'bg-error';
                  return (
                    <tr
                      key={product.id}
                      className="hover:bg-surface-container-low transition-colors duration-150"
                    >
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3.5 min-w-[220px]">
                          <div className="w-12 h-12 rounded-lg overflow-hidden border border-outline-variant/60 shrink-0 bg-surface-container-low">
                            <JewelryImage
                              src={product.image}
                              alt={product.name}
                              fallbackLabel="B"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <div className="text-[14px] font-medium text-on-surface">
                              {product.name}
                            </div>
                            <div className="text-[11px] text-on-surface-variant">
                              {product.collection}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-[13px] text-on-surface-variant tabular-nums whitespace-nowrap">
                        {product.sku}
                      </td>
                      <td className="py-4 px-4 text-[14px] text-on-surface whitespace-nowrap">
                        {product.category}
                      </td>
                      <td className="py-4 px-4 text-[13px] text-on-surface-variant whitespace-nowrap">
                        {product.metal}, {product.gemstone}
                      </td>
                      <td className="py-4 px-4 text-[14px] font-medium text-on-surface text-right tabular-nums whitespace-nowrap">
                        {formatPKR(product.price)}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-20 h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${barColor}`} style={{ width: `${pct}%` }} />
                          </div>
                          <span
                            className={`text-[13px] font-medium tabular-nums ${
                              status === 'Out of Stock' ? 'text-error' : 'text-on-surface'
                            }`}
                          >
                            {product.stock}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4">{renderStatusBadge(status)}</td>
                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            title="Edit piece"
                            aria-label={`Edit ${product.name}`}
                            onClick={() => openEditModal(product)}
                            className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            title="Archive piece"
                            aria-label={`Archive ${product.name}`}
                            onClick={() => deleteProduct(product.id)}
                            className="p-1.5 rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container/40 transition-colors"
                          >
                            <Archive className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="py-16 px-6 text-center">
              <p className="font-editorial text-[22px] text-on-surface">
                No jewelry pieces match your filters
              </p>
              <p className="text-[14px] text-on-surface-variant mt-1">
                Try adjusting your SKU search, category, or stock status.
              </p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-5 py-4 border-t border-outline-variant bg-surface-container-low">
            <p className="text-[13px] text-on-surface-variant">
              Showing <span className="font-medium text-on-surface tabular-nums">{filtered.length}</span>{' '}
              of <span className="font-medium text-on-surface tabular-nums">{products.length}</span> vault pieces
            </p>
          </div>
        </section>
      </div>

      {/* Add / Edit Jewelry Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-xs p-4 animate-fade-in"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-surface-container-lowest border border-outline-variant rounded-xl w-full max-w-lg p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-outline-variant">
              <h2 className="font-editorial text-[22px] text-on-surface">
                {editingProduct ? 'Edit Jewelry Piece' : 'Add New Jewelry Piece'}
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 pt-4">
              <div>
                <label className="block text-[12px] font-medium text-on-surface-variant mb-1">
                  Piece Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="e.g. Zarina Ruby Bangle"
                  className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg text-[14px] text-on-surface focus:outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-medium text-on-surface-variant mb-1">
                    SKU
                  </label>
                  <input
                    type="text"
                    required
                    value={form.sku}
                    onChange={(e) => setForm((f) => ({ ...f, sku: e.target.value }))}
                    placeholder="BZR-BRC-099"
                    className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg text-[14px] text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-on-surface-variant mb-1">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, category: e.target.value as ProductCategory }))
                    }
                    className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg text-[14px] text-on-surface focus:outline-none focus:border-primary"
                  >
                    <option value="Necklaces">Necklaces</option>
                    <option value="Rings">Rings</option>
                    <option value="Earrings">Earrings</option>
                    <option value="Bracelets">Bracelets</option>
                    <option value="Bridal">Bridal</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-medium text-on-surface-variant mb-1">
                    Metal
                  </label>
                  <select
                    value={form.metal}
                    onChange={(e) => setForm((f) => ({ ...f, metal: e.target.value }))}
                    className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg text-[14px] text-on-surface focus:outline-none focus:border-primary"
                  >
                    <option value="22K Gold">22K Gold</option>
                    <option value="18K White Gold">18K White Gold</option>
                    <option value="Rose Gold">Rose Gold</option>
                    <option value="Platinum">Platinum</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-on-surface-variant mb-1">
                    Gemstone
                  </label>
                  <select
                    value={form.gemstone}
                    onChange={(e) => setForm((f) => ({ ...f, gemstone: e.target.value }))}
                    className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg text-[14px] text-on-surface focus:outline-none focus:border-primary"
                  >
                    <option value="Diamond">Diamond</option>
                    <option value="Emerald">Emerald</option>
                    <option value="Ruby">Ruby</option>
                    <option value="Pearl">Pearl</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-medium text-on-surface-variant mb-1">
                    Price (PKR)
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={form.price}
                    onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                    placeholder="550000"
                    className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg text-[14px] text-on-surface focus:outline-none focus:border-primary tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-on-surface-variant mb-1">
                    Stock Count
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={form.stock}
                    onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))}
                    placeholder="5"
                    className="w-full px-3 py-2 bg-surface border border-outline-variant rounded-lg text-[14px] text-on-surface focus:outline-none focus:border-primary tabular-nums"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-outline-variant">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-outline-variant text-[13px] font-medium text-on-surface hover:bg-surface-container transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-on-surface text-surface-container-lowest hover:bg-secondary text-[13px] font-medium transition-colors"
                >
                  {editingProduct ? 'Save Changes' : 'Save to Vault'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

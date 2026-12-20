import type { Product, StockStatus } from '../types';

export function formatPKR(amount: number): string {
  return `PKR ${Math.round(amount).toLocaleString('en-US')}`;
}

export function getStockStatus(stock: number): StockStatus {
  if (stock <= 0) return 'Out of Stock';
  if (stock <= 3) return 'Low Stock';
  return 'In Stock';
}

export function getProductCategoryLabel(product: Product): string {
  return `${product.metal} · ${product.gemstone}`;
}

export function generateOrderId(): string {
  const num = Math.floor(8500 + Math.random() * 1400);
  return `#BZ-2025-${num}`;
}

export function getEstimatedDeliveryDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 4);
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatShortDate(date: Date = new Date()): string {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

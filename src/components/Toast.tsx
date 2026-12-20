import { Check, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Toast() {
  const { toast, dismissToast } = useStore();
  if (!toast) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-50 max-w-sm bg-on-surface text-surface px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-fade-in no-print"
      role="status"
      aria-live="polite"
    >
      {toast.tone === 'success' && (
        <span className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center shrink-0">
          <Check className="w-3 h-3 text-on-secondary" />
        </span>
      )}
      <p className="text-[13px] leading-[18px]">{toast.text}</p>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="text-surface/70 hover:text-surface ml-1 shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

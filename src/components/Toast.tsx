import { useEffect } from 'react';
import { X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'warning';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(onDismiss, 4500);
    return () => window.clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-md"
    >
      <div
        className={`paper-sheet flex items-center justify-between gap-3 rounded-[4px] px-4 py-3 text-sm shadow-lg ${
          toast.tone === 'warning'
            ? 'border-wine-800/45 text-wine-900'
            : 'border-paper-border text-ink-900'
        }`}
      >
        <p className="leading-snug font-medium">{toast.text}</p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Закрыть уведомление"
          className="inline-flex items-center justify-center w-8 h-8 rounded-[3px] text-ink-500 hover:text-ink-900 hover:bg-paper-200/70 transition-colors shrink-0 cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

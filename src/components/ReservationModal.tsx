import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Loader2, X } from 'lucide-react';
import type { WishItem } from '../data/wishes';
import type { ReservationActionResult } from '../hooks/useReservations';

export type ModalMode = 'reserve' | 'cancel';

interface ReservationModalProps {
  mode: ModalMode;
  gift: WishItem;
  isSubmitting: boolean;
  onClose: () => void;
  onConfirm: (secretCode: string) => Promise<ReservationActionResult>;
}

export function ReservationModal({
  mode,
  gift,
  isSubmitting,
  onClose,
  onConfirm,
}: ReservationModalProps) {
  const [code, setCode] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isSubmitting, onClose]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;

    const trimmed = code.trim();
    if (mode === 'reserve' && trimmed.length < 2) {
      setErrorMessage('Придумайте кодовое слово хотя бы из 2 символов.');
      inputRef.current?.focus();
      return;
    }

    if (mode === 'cancel' && trimmed.length === 0) {
      setErrorMessage('Введите кодовое слово, чтобы снять бронь.');
      inputRef.current?.focus();
      return;
    }

    setErrorMessage(null);
    const result = await onConfirm(code);
    if (!result.ok) {
      if (result.reason === 'already_reserved' || result.reason === 'not_found') {
        onClose();
        return;
      }
      setErrorMessage(result.message);
      inputRef.current?.focus();
    }
  };

  const isReserve = mode === 'reserve';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-[#260d10]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) {
          onClose();
        }
      }}
    >
      <div className="paper-sheet relative w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-[4px] p-5 sm:p-7">
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onClose}
          aria-label="Закрыть окно"
          className="absolute top-3.5 right-3.5 inline-flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 rounded-[3px] text-ink-500 hover:text-ink-900 hover:bg-paper-200/70 transition-colors cursor-pointer disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-wine-800"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <h3
          id="reservation-modal-title"
          className="font-serif text-[22px] sm:text-2xl font-semibold text-wine-800 pr-10"
        >
          {isReserve ? 'Занять подарок' : 'Снять бронь'}
        </h3>

        <p className="mt-2 text-sm font-medium text-ink-900 leading-snug">
          {gift.title}
        </p>

        <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink-500">
          {isReserve
            ? 'Придумайте кодовое слово — оно понадобится, если вы передумаете и захотите снять бронь.'
            : 'Введите кодовое слово, которое вы указали при бронировании. Регистр и лишние пробелы не учитываются.'}
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="secret-code-input"
              className="block text-xs font-semibold uppercase tracking-[0.06em] text-ink-700 mb-1.5"
            >
              Кодовое слово
            </label>
            <input
              ref={inputRef}
              id="secret-code-input"
              type="text"
              autoComplete="off"
              disabled={isSubmitting}
              value={code}
              onChange={(event) => {
                setCode(event.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              placeholder={isReserve ? 'Например: мандарин2026' : 'Ваше кодовое слово'}
              className="w-full h-12 sm:h-11 px-3.5 rounded-[3px] border border-paper-border bg-white text-base sm:text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none focus:border-wine-800 focus:ring-2 focus:ring-wine-800/15 transition-colors disabled:opacity-60"
            />
            {errorMessage && (
              <p
                role="alert"
                className="mt-2 text-[13px] font-medium text-wine-800 leading-snug"
              >
                {errorMessage}
              </p>
            )}
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5 pt-1">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onClose}
              className="inline-flex items-center justify-center w-full sm:w-auto min-h-[46px] sm:min-h-[42px] px-4 rounded-[3px] border border-paper-border bg-paper-50 text-sm font-medium text-ink-700 hover:bg-paper-200/70 transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[46px] sm:min-h-[42px] px-5 rounded-[3px] bg-wine-800 text-sm font-semibold text-paper-50 hover:bg-wine-900 transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>{isReserve ? 'Сохраняем…' : 'Проверяем…'}</span>
                </>
              ) : isReserve ? (
                'Подтвердить бронь'
              ) : (
                'Снять бронь'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

import { useMemo, useState, type ReactNode } from 'react';
import { WISHES, WISH_SECTIONS, type WishCategory, type WishItem } from './data/wishes';
import { useReservations, type ReservationActionResult } from './hooks/useReservations';
import { WishSection } from './components/WishSection';
import { ReservationModal, type ModalMode } from './components/ReservationModal';
import { Toast, type ToastMessage } from './components/Toast';

interface ActiveModalState {
  mode: ModalMode;
  gift: WishItem;
}

const STICKER_SHADOW =
  'pointer-events-none select-none object-contain drop-shadow-[0_6px_12px_rgba(48,12,16,0.24)]';

function getSectionStickers(category: WishCategory): ReactNode {
  if (category === 'wb') {
    return (
      <>
        <img
          src="/assets/stickers/ornament-red.png"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className={`${STICKER_SHADOW} hidden lg:block absolute -left-16 top-16 w-24 -rotate-6 z-20`}
        />
        <img
          src="/assets/stickers/gifts.png"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className={`${STICKER_SHADOW} absolute -bottom-6 right-2 sm:-bottom-8 sm:-right-6 w-16 sm:w-24 rotate-6 z-20`}
        />
      </>
    );
  }

  if (category === 'ozon') {
    return (
      <>
        <img
          src="/assets/stickers/disco-ball.png"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className={`${STICKER_SHADOW} hidden lg:block absolute -right-16 top-14 w-24 rotate-12 z-20`}
        />
        <img
          src="/assets/stickers/cocoa.png"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className={`${STICKER_SHADOW} absolute -bottom-6 left-2 sm:-bottom-8 sm:-left-6 w-16 sm:w-24 -rotate-6 z-20`}
        />
      </>
    );
  }

  return (
    <>
      <img
        src="/assets/stickers/skate.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className={`${STICKER_SHADOW} hidden lg:block absolute -left-18 top-12 w-28 -rotate-12 z-20`}
      />
      <img
        src="/assets/stickers/merry-booked.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className={`${STICKER_SHADOW} hidden xl:block absolute -right-20 top-20 w-24 rotate-8 z-20`}
      />
      <img
        src="/assets/stickers/cracker.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className={`${STICKER_SHADOW} absolute -bottom-6 right-2 sm:-bottom-8 sm:-right-6 w-20 sm:w-28 -rotate-6 z-20`}
      />
    </>
  );
}

export default function App() {
  const {
    reservedIds,
    isLoading,
    loadError,
    pendingGiftId,
    reserveGift,
    cancelReservation,
    refreshReservations,
  } = useReservations();

  const [activeModal, setActiveModal] = useState<ActiveModalState | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = (text: string, tone: ToastMessage['tone'] = 'success') => {
    setToast({ id: Date.now(), text, tone });
  };

  const wishesByCategory = useMemo(() => {
    return WISH_SECTIONS.map((section) => ({
      section,
      items: WISHES.filter((item) => item.category === section.id),
    }));
  }, []);

  const totalCount = WISHES.length;
  const reservedCount = WISHES.filter((item) => reservedIds.has(item.id)).length;
  const freeCount = totalCount - reservedCount;

  const handleConfirmModal = async (
    secretCode: string
  ): Promise<ReservationActionResult> => {
    if (!activeModal) {
      return {
        ok: false,
        reason: 'network_error',
        message: 'Окно бронирования закрыто.',
      };
    }

    const { mode, gift } = activeModal;

    if (mode === 'reserve') {
      const result = await reserveGift(gift.id, secretCode);
      if (result.ok) {
        setActiveModal(null);
        showToast('Подарок забронирован! Не забудьте своё кодовое слово.', 'success');
      } else if (result.reason === 'already_reserved') {
        showToast(result.message, 'warning');
      }
      return result;
    }

    const result = await cancelReservation(gift.id, secretCode);
    if (result.ok) {
      setActiveModal(null);
      showToast('Бронь снята — подарок снова свободен.', 'success');
    } else if (result.reason === 'not_found') {
      showToast(result.message, 'warning');
    }
    return result;
  };

  return (
    <div className="relative min-h-screen overflow-x-clip py-7 px-3 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-4xl space-y-10 sm:space-y-14 pb-10">
        {/* Header & Instruction Paper Sheet */}
        <header className="paper-sheet relative rounded-[4px] px-5 pt-7 pb-6 sm:px-11 sm:py-10">
          {/* Chaotic vintage scrapbook stickers around the header */}
          <img
            src="/assets/stickers/holly.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className={`${STICKER_SHADOW} absolute -top-5 -right-2 sm:-top-9 sm:-right-7 w-16 sm:w-28 rotate-12 z-20`}
          />
          <img
            src="/assets/stickers/star-eyes.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className={`${STICKER_SHADOW} hidden sm:block absolute -bottom-7 -left-8 w-20 -rotate-12 z-20`}
          />

          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0 pr-8 sm:pr-0">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-ink-500">
                Новогодний вишлист
              </p>

              <h1 className="mt-1.5 sm:mt-2 font-serif text-[32px] sm:text-[52px] font-semibold leading-[1.06] tracking-[-0.015em] text-wine-800 [text-wrap:balance]">
                MY WISHLIST
              </h1>
            </div>

            {/* Collage cluster: compact on mobile, full on desktop */}
            <div
              className="flex items-center justify-end shrink-0 pr-2 sm:pr-6"
              aria-hidden="true"
            >
              <img
                src="/assets/stickers/stamp-tree.png"
                alt=""
                referrerPolicy="no-referrer"
                className={`${STICKER_SHADOW} hidden sm:block w-20 -rotate-6 -mr-3 relative z-10`}
              />
              <img
                src="/assets/stickers/reindeer.png"
                alt=""
                referrerPolicy="no-referrer"
                className={`${STICKER_SHADOW} w-14 sm:w-24 rotate-6 translate-y-1 sm:translate-y-2`}
              />
            </div>
          </div>

          {/* Instruction & section navigation */}
          <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-paper-border flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl space-y-1 text-[13.5px] leading-relaxed text-ink-500">
              <p className="font-semibold text-ink-900">Как занять подарок:</p>
              <p>
                Нажмите «Занять» напротив выбранного подарка и придумайте любое
                кодовое слово — оно пригодится, если вы передумаете и решите снять
                бронь. Статус обновляется у всех сразу, без регистрации.
              </p>
            </div>

            <nav
              aria-label="Разделы вишлиста"
              className="flex flex-col sm:items-end gap-1.5 sm:gap-2 shrink-0 pt-2 sm:pt-0 border-t border-paper-border/60 sm:border-t-0"
            >
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] sm:text-xs font-semibold text-wine-800">
                {WISH_SECTIONS.map((section, index) => (
                  <span key={section.id} className="inline-flex items-center gap-2.5">
                    {index > 0 && (
                      <span aria-hidden="true" className="text-ink-400 font-normal">
                        ·
                      </span>
                    )}
                    <a
                      href={`#section-${section.id}`}
                      className="inline-flex items-center min-h-[36px] sm:min-h-0 hover:underline underline-offset-4 whitespace-nowrap"
                    >
                      {section.title}
                    </a>
                  </span>
                ))}
              </div>
              <p className="text-xs text-ink-500 tabular-nums whitespace-nowrap">
                {isLoading
                  ? 'Синхронизация списка…'
                  : `Всего ${totalCount} · свободно ${freeCount} · занято ${reservedCount}`}
              </p>
            </nav>
          </div>

          {loadError && (
            <div
              role="alert"
              className="mt-5 pt-4 border-t border-paper-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-wine-800"
            >
              <span>{loadError}</span>
              <button
                type="button"
                onClick={() => void refreshReservations()}
                className="inline-flex items-center justify-center min-h-[42px] sm:min-h-0 sm:h-9 px-4 rounded-[3px] border border-wine-800/35 text-xs font-semibold text-wine-800 hover:bg-wine-100/60 transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
              >
                Попробовать снова
              </button>
            </div>
          )}
        </header>

        {/* Three Pinned Wishlist Sections with playful cutout stickers */}
        <main className="space-y-12 sm:space-y-16">
          {wishesByCategory.map(({ section, items }) => (
            <WishSection
              key={section.id}
              section={section}
              items={items}
              reservedIds={reservedIds}
              isLoading={isLoading}
              pendingGiftId={pendingGiftId}
              decorations={getSectionStickers(section.id)}
              onReserveClick={(item) => setActiveModal({ mode: 'reserve', gift: item })}
              onCancelClick={(item) => setActiveModal({ mode: 'cancel', gift: item })}
            />
          ))}
        </main>
      </div>

      {/* Reservation / Release Modal */}
      {activeModal && (
        <ReservationModal
          mode={activeModal.mode}
          gift={activeModal.gift}
          isSubmitting={pendingGiftId === activeModal.gift.id}
          onClose={() => setActiveModal(null)}
          onConfirm={handleConfirmModal}
        />
      )}

      {/* Toast feedback */}
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

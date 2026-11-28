import type { ReactNode } from 'react';
import { ArrowUpRight, Check, Loader2 } from 'lucide-react';
import type { WishItem, WishSectionMeta } from '../data/wishes';
import { ExclamationSticker, PinSticker } from './Stickers';

interface WishSectionProps {
  section: WishSectionMeta;
  items: WishItem[];
  reservedIds: Set<string>;
  isLoading: boolean;
  pendingGiftId: string | null;
  decorations?: ReactNode;
  onReserveClick: (item: WishItem) => void;
  onCancelClick: (item: WishItem) => void;
}

export function WishSection({
  section,
  items,
  reservedIds,
  isLoading,
  pendingGiftId,
  decorations,
  onReserveClick,
  onCancelClick,
}: WishSectionProps) {
  const reservedCount = items.filter((item) => reservedIds.has(item.id)).length;
  const freeCount = items.length - reservedCount;

  return (
    <section
      id={`section-${section.id}`}
      aria-labelledby={`heading-${section.id}`}
      className="paper-sheet relative scroll-mt-6 rounded-[4px] px-4 pt-7 pb-14 sm:px-9 sm:pt-9 sm:pb-11"
    >
      {decorations}
      {/* Decorative red pushpins holding the paper sheet */}
      <PinSticker
        position="left"
        className="w-8 h-9 sm:w-11 sm:h-12 absolute -top-3.5 left-3 sm:-top-5 sm:left-7 z-10"
      />
      <PinSticker
        position="right"
        className="w-8 h-9 sm:w-11 sm:h-12 absolute -top-3.5 right-3 sm:-top-5 sm:right-7 z-10"
      />

      {/* Section header */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between border-b border-paper-border pb-3.5 sm:pb-4 mb-1 sm:mb-2">
        <div className="px-1 sm:px-0">
          <h2
            id={`heading-${section.id}`}
            className="font-serif text-[23px] sm:text-[28px] font-semibold tracking-tight text-wine-800"
          >
            {section.title}
          </h2>
          <p className="mt-1 text-[13px] sm:text-sm text-ink-500 leading-snug">
            {section.subtitle}
          </p>
        </div>

        <div className="px-1 sm:px-0 text-xs font-medium text-ink-500 tabular-nums whitespace-nowrap shrink-0 pt-1 sm:pt-0">
          {isLoading ? (
            <span>Загружаем статусы…</span>
          ) : (
            <span>
              {freeCount} свободно
              <span aria-hidden="true" className="mx-1.5 text-ink-400">
                ·
              </span>
              {reservedCount} занято
            </span>
          )}
        </div>
      </div>

      {/* Desktop editorial table */}
      <div className="hidden md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-paper-border/80 text-xs font-semibold uppercase tracking-[0.08em] text-ink-500">
              <th scope="col" className="py-3 pr-4 font-semibold">
                Товар
              </th>
              <th scope="col" className="py-3 px-4 w-[132px] font-semibold">
                Ссылка
              </th>
              <th scope="col" className="py-3 pl-4 w-[240px] text-right font-semibold">
                Статус
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-paper-border/75">
            {items.map((item) => {
              const isReserved = reservedIds.has(item.id);
              const isPending = pendingGiftId === item.id;

              return (
                <tr
                  key={item.id}
                  className={`transition-colors duration-150 ${
                    isReserved
                      ? 'bg-paper-200/55 text-ink-500'
                      : 'hover:bg-paper-100/75'
                  }`}
                >
                  {/* Column 1: Product title + priority sticker + optional note */}
                  <td className="py-4 pr-4 align-middle">
                    <div className="flex items-start gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`text-[15px] font-medium leading-snug ${
                              isReserved
                                ? 'text-ink-500 line-through decoration-ink-400/70'
                                : 'text-ink-900'
                            }`}
                          >
                            {item.title}
                          </span>
                          {item.isPriority && (
                            <span
                              className={`inline-flex items-center gap-1 ${
                                isReserved ? 'opacity-55' : ''
                              }`}
                            >
                              <ExclamationSticker />
                              <span className="text-[11px] font-semibold text-wine-800 tracking-wide">
                                Очень хочу!
                              </span>
                            </span>
                          )}
                        </div>
                        {item.note && (
                          <p
                            className={`mt-1 text-[13px] leading-relaxed ${
                              isReserved ? 'text-ink-400' : 'text-ink-500'
                            }`}
                          >
                            {item.note}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Column 2: Link */}
                  <td className="py-4 px-4 align-middle whitespace-nowrap">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 text-sm font-medium transition-colors duration-150 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-800 ${
                          isReserved
                            ? 'text-ink-500 hover:text-ink-700'
                            : 'text-wine-800 hover:text-wine-900'
                        }`}
                      >
                        <span>Открыть</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-sm text-ink-400 select-none">—</span>
                    )}
                  </td>

                  {/* Column 3: Status & action */}
                  <td className="py-4 pl-4 align-middle">
                    <div className="flex items-center justify-end gap-3">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap shrink-0 ${
                          isReserved ? 'text-ink-500' : 'text-pine-700'
                        }`}
                      >
                        {isReserved && (
                          <Check className="w-3.5 h-3.5 text-ink-500" aria-hidden="true" />
                        )}
                        {isReserved ? 'Занято' : 'Свободно'}
                      </span>

                      {isReserved ? (
                        <button
                          type="button"
                          disabled={isLoading || isPending}
                          onClick={() => onCancelClick(item)}
                          className="inline-flex items-center justify-center gap-1.5 min-w-[116px] h-9 px-3.5 rounded-[3px] border border-paper-border bg-paper-50 text-xs font-semibold text-ink-700 hover:border-wine-800/40 hover:text-wine-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-800"
                        >
                          {isPending ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                              <span>Секунду…</span>
                            </>
                          ) : (
                            'Снять бронь'
                          )}
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={isLoading || isPending}
                          onClick={() => onReserveClick(item)}
                          className="inline-flex items-center justify-center gap-1.5 min-w-[116px] h-9 px-4 rounded-[3px] bg-wine-800 text-xs font-semibold text-paper-50 hover:bg-wine-900 active:translate-y-[0.5px] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-800"
                        >
                          {isPending ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                              <span>Секунду…</span>
                            </>
                          ) : (
                            'Занять'
                          )}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile responsive list layout (thumb-friendly, zero horizontal overflow) */}
      <ul className="md:hidden divide-y divide-paper-border/80 -mx-4">
        {items.map((item) => {
          const isReserved = reservedIds.has(item.id);
          const isPending = pendingGiftId === item.id;

          return (
            <li
              key={item.id}
              className={`px-5 py-3.5 transition-colors duration-150 ${
                isReserved ? 'bg-paper-200/55' : ''
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span
                    className={`text-[15px] font-medium leading-snug ${
                      isReserved
                        ? 'text-ink-500 line-through decoration-ink-400/70'
                        : 'text-ink-900'
                    }`}
                  >
                    {item.title}
                  </span>
                  {item.isPriority && (
                    <span
                      className={`inline-flex items-center gap-1 ${
                        isReserved ? 'opacity-55' : ''
                      }`}
                    >
                      <ExclamationSticker />
                      <span className="text-[11px] font-semibold text-wine-800">
                        Очень хочу!
                      </span>
                    </span>
                  )}
                </div>
                {item.note && (
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-500">
                    {item.note}
                  </p>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0 text-[13px]">
                  <span
                    className={`inline-flex items-center gap-1 font-semibold whitespace-nowrap ${
                      isReserved ? 'text-ink-500' : 'text-pine-700'
                    }`}
                  >
                    {isReserved && (
                      <Check className="w-3.5 h-3.5 text-ink-500 shrink-0" aria-hidden="true" />
                    )}
                    {isReserved ? 'Занято' : 'Свободно'}
                  </span>

                  {item.url && (
                    <>
                      <span aria-hidden="true" className="text-ink-400">
                        ·
                      </span>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-0.5 min-h-[40px] font-semibold whitespace-nowrap underline-offset-4 hover:underline ${
                          isReserved ? 'text-ink-500' : 'text-wine-800'
                        }`}
                      >
                        <span>Открыть</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </>
                  )}
                </div>

                {isReserved ? (
                  <button
                    type="button"
                    disabled={isLoading || isPending}
                    onClick={() => onCancelClick(item)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-[3px] border border-paper-border bg-paper-50 text-[13px] font-semibold text-ink-700 active:bg-paper-200/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                        <span>Секунду…</span>
                      </>
                    ) : (
                      'Снять бронь'
                    )}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={isLoading || isPending}
                    onClick={() => onReserveClick(item)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[104px] px-4 rounded-[3px] bg-wine-800 text-[13px] font-semibold text-paper-50 active:bg-wine-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                        <span>Секунду…</span>
                      </>
                    ) : (
                      'Занять'
                    )}
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

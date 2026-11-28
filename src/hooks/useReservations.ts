import { useCallback, useEffect, useRef, useState } from 'react';
import {
  isSupabaseConfigured,
  normalizeSecretCode,
  supabase,
} from '../lib/supabase';

const LOCAL_STORAGE_KEY = 'ny_wishlist_reservations_v1';
const BROADCAST_CHANNEL_NAME = 'ny_wishlist_reservations_sync';

export type ReservationActionResult =
  | { ok: true }
  | {
      ok: false;
      reason: 'already_reserved' | 'wrong_code' | 'not_found' | 'network_error';
      message: string;
    };

type LocalStoreMap = Record<string, { secret_code: string; created_at: string }>;

function readLocalReservations(): LocalStoreMap {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as LocalStoreMap;
  } catch {
    return {};
  }
}

function writeLocalReservations(map: LocalStoreMap) {
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors in restricted iframe environments
  }
}

export function useReservations() {
  const [reservedIds, setReservedIds] = useState<Set<string>>(() => new Set());
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [pendingGiftId, setPendingGiftId] = useState<string | null>(null);

  const inFlightRef = useRef<Set<string>>(new Set());
  const channelRef = useRef<BroadcastChannel | null>(null);

  const fetchReservations = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) {
      const localMap = readLocalReservations();
      setReservedIds(new Set(Object.keys(localMap)));
      setLoadError(null);
      setIsLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('reservations')
        .select('gift_id');

      if (error) {
        throw error;
      }

      const nextSet = new Set<string>(
        (data ?? []).map((row: { gift_id: string }) => row.gift_id)
      );
      setReservedIds(nextSet);
      setLoadError(null);
    } catch {
      setLoadError(
        'Не удалось загрузить статусы подарков. Проверьте подключение к интернету и обновите страницу.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchReservations();

    // Local preview sync across tabs when Supabase env vars are not set yet
    if (!isSupabaseConfigured || !supabase) {
      const syncFromStorage = () => {
        const localMap = readLocalReservations();
        setReservedIds(new Set(Object.keys(localMap)));
      };

      window.addEventListener('storage', syncFromStorage);

      if (typeof BroadcastChannel !== 'undefined') {
        const bc = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
        bc.onmessage = syncFromStorage;
        channelRef.current = bc;
      }

      return () => {
        window.removeEventListener('storage', syncFromStorage);
        channelRef.current?.close();
        channelRef.current = null;
      };
    }

    const client = supabase;

    // Real-time Supabase Postgres Changes subscription
    const realtimeChannel = client
      .channel('wishlist-reservations-realtime')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'reservations',
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            const newGiftId = (payload.new as { gift_id?: string } | null)?.gift_id;
            if (newGiftId) {
              setReservedIds((prev) => {
                if (prev.has(newGiftId)) return prev;
                const next = new Set(prev);
                next.add(newGiftId);
                return next;
              });
            }
          } else if (payload.eventType === 'DELETE') {
            const oldGiftId = (payload.old as { gift_id?: string } | null)?.gift_id;
            if (oldGiftId) {
              setReservedIds((prev) => {
                if (!prev.has(oldGiftId)) return prev;
                const next = new Set(prev);
                next.delete(oldGiftId);
                return next;
              });
            } else {
              void fetchReservations();
            }
          } else {
            void fetchReservations();
          }
        }
      )
      .subscribe();

    return () => {
      void client.removeChannel(realtimeChannel);
    };
  }, [fetchReservations]);

  const reserveGift = useCallback(
    async (giftId: string, rawSecretCode: string): Promise<ReservationActionResult> => {
      const normalized = normalizeSecretCode(rawSecretCode);
      if (normalized.length < 2) {
        return {
          ok: false,
          reason: 'network_error',
          message: 'Введите кодовое слово (минимум 2 символа).',
        };
      }

      if (inFlightRef.current.has(giftId)) {
        return {
          ok: false,
          reason: 'network_error',
          message: 'Запрос уже выполняется, подождите секунду.',
        };
      }

      inFlightRef.current.add(giftId);
      setPendingGiftId(giftId);

      try {
        if (!isSupabaseConfigured || !supabase) {
          const current = readLocalReservations();
          if (current[giftId]) {
            setReservedIds(new Set(Object.keys(current)));
            return {
              ok: false,
              reason: 'already_reserved',
              message:
                'Ой, этот подарок только что успел занять кто-то другой! Список уже обновлён.',
            };
          }

          current[giftId] = {
            secret_code: normalized,
            created_at: new Date().toISOString(),
          };
          writeLocalReservations(current);
          setReservedIds(new Set(Object.keys(current)));
          channelRef.current?.postMessage({ type: 'sync' });
          return { ok: true };
        }

        const { error } = await supabase.from('reservations').insert({
          gift_id: giftId,
          secret_code: normalized,
        });

        if (error) {
          // PostgreSQL unique_violation (23505): gift was reserved a moment ago
          if (error.code === '23505') {
            setReservedIds((prev) => {
              const next = new Set(prev);
              next.add(giftId);
              return next;
            });
            return {
              ok: false,
              reason: 'already_reserved',
              message:
                'Ой, этот подарок только что успел занять кто-то другой! Список уже обновлён.',
            };
          }

          return {
            ok: false,
            reason: 'network_error',
            message:
              'Не удалось сохранить бронь. Попробуйте ещё раз через пару секунд.',
          };
        }

        setReservedIds((prev) => {
          const next = new Set(prev);
          next.add(giftId);
          return next;
        });

        return { ok: true };
      } catch {
        return {
          ok: false,
          reason: 'network_error',
          message: 'Произошла ошибка соединения. Попробуйте ещё раз.',
        };
      } finally {
        inFlightRef.current.delete(giftId);
        setPendingGiftId((current) => (current === giftId ? null : current));
      }
    },
    []
  );

  const cancelReservation = useCallback(
    async (giftId: string, rawSecretCode: string): Promise<ReservationActionResult> => {
      const normalizedInput = normalizeSecretCode(rawSecretCode);
      if (!normalizedInput) {
        return {
          ok: false,
          reason: 'wrong_code',
          message: 'Пожалуйста, введите кодовое слово.',
        };
      }

      if (inFlightRef.current.has(giftId)) {
        return {
          ok: false,
          reason: 'network_error',
          message: 'Запрос уже выполняется, подождите секунду.',
        };
      }

      inFlightRef.current.add(giftId);
      setPendingGiftId(giftId);

      try {
        if (!isSupabaseConfigured || !supabase) {
          const current = readLocalReservations();
          const record = current[giftId];

          if (!record) {
            setReservedIds(new Set(Object.keys(current)));
            return {
              ok: false,
              reason: 'not_found',
              message: 'Этот подарок уже свободен.',
            };
          }

          if (normalizeSecretCode(record.secret_code) !== normalizedInput) {
            return {
              ok: false,
              reason: 'wrong_code',
              message:
                'Кодовое слово не подошло. Проверьте написание и попробуйте снова.',
            };
          }

          delete current[giftId];
          writeLocalReservations(current);
          setReservedIds(new Set(Object.keys(current)));
          channelRef.current?.postMessage({ type: 'sync' });
          return { ok: true };
        }

        const { data, error: selectError } = await supabase
          .from('reservations')
          .select('gift_id, secret_code')
          .eq('gift_id', giftId)
          .maybeSingle();

        if (selectError) {
          return {
            ok: false,
            reason: 'network_error',
            message: 'Не удалось проверить кодовое слово. Попробуйте ещё раз.',
          };
        }

        if (!data) {
          setReservedIds((prev) => {
            const next = new Set(prev);
            next.delete(giftId);
            return next;
          });
          return {
            ok: false,
            reason: 'not_found',
            message: 'Бронь уже была снята — подарок снова свободен.',
          };
        }

        const storedNormalized = normalizeSecretCode(
          (data as { secret_code: string }).secret_code
        );

        if (storedNormalized !== normalizedInput) {
          return {
            ok: false,
            reason: 'wrong_code',
            message:
              'Кодовое слово не подошло. Проверьте раскладку или попробуйте другое слово.',
          };
        }

        const { error: deleteError } = await supabase
          .from('reservations')
          .delete()
          .eq('gift_id', giftId);

        if (deleteError) {
          return {
            ok: false,
            reason: 'network_error',
            message: 'Не удалось снять бронь. Попробуйте ещё раз.',
          };
        }

        setReservedIds((prev) => {
          const next = new Set(prev);
          next.delete(giftId);
          return next;
        });

        return { ok: true };
      } catch {
        return {
          ok: false,
          reason: 'network_error',
          message: 'Произошла ошибка соединения. Попробуйте ещё раз.',
        };
      } finally {
        inFlightRef.current.delete(giftId);
        setPendingGiftId((current) => (current === giftId ? null : current));
      }
    },
    []
  );

  return {
    reservedIds,
    isLoading,
    loadError,
    pendingGiftId,
    reserveGift,
    cancelReservation,
    refreshReservations: fetchReservations,
  };
}

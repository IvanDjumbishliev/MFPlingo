import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { Photo, StyleId } from './types';
import { dayKey } from './lib/date';

const DEFAULT_DAY = (() => {
  const date = new Date();
  date.setFullYear(date.getFullYear() - 1);
  return dayKey(date);
})();

export const MAX_PHOTOS = 6;

/** Day keys are YYYY-MM-DD, so sorting descending gives newest first. */
export const normalizeDays = (days: string[]) => [...new Set(days)].filter(Boolean).sort().reverse();

export const primaryDay = (days: string[]) => days[0] ?? DEFAULT_DAY;

export const spreadSelection = (photos: Photo[], count = 4) => {
  if (photos.length <= count) return photos.map((photo) => photo.id);
  const step = (photos.length - 1) / (count - 1);
  const indexes = new Set<number>();
  for (let i = 0; i < count; i++) indexes.add(Math.round(i * step));
  return [...indexes].map((index) => photos[index].id);
};

type AppState = {
  /** All chosen day keys (YYYY-MM-DD), newest first. */
  selectedDays: string[];
  styleId: StyleId;
  variant: number;
  dayPhotos: Photo[];
  selectedIds: string[];
  caption: string;
  handle: string;
  showHandle: boolean;
  seed: number;
  setDays: (days: string[]) => void;
  setDayPhotos: (photos: Photo[]) => void;
  togglePhoto: (id: string) => void;
  selectAll: () => void;
  clearPhotos: () => void;
  setStyle: (style: StyleId) => void;
  setVariant: (variant: number) => void;
  setCaption: (caption: string) => void;
  setHandle: (handle: string) => void;
  setShowHandle: (show: boolean) => void;
  shuffle: () => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      selectedDays: [DEFAULT_DAY],
      styleId: 'editorial',
      variant: 0,
      dayPhotos: [],
      selectedIds: [],
      caption: '',
      handle: '',
      showHandle: true,
      seed: 1,

      setDays: (days) => {
        const next = normalizeDays(days);
        set({ selectedDays: next.length > 0 ? next : [DEFAULT_DAY], selectedIds: [], dayPhotos: [] });
      },

      setDayPhotos: (dayPhotos) => {
        const available = new Set(dayPhotos.map((photo) => photo.id));
        const current = get().selectedIds.filter((id) => available.has(id));
        set({
          dayPhotos,
          selectedIds: current.length > 0 ? current : spreadSelection(dayPhotos, 4),
        });
      },

      togglePhoto: (id) => {
        const { selectedIds } = get();
        if (selectedIds.includes(id)) {
          set({ selectedIds: selectedIds.filter((photoId) => photoId !== id) });
          return;
        }
        if (selectedIds.length >= MAX_PHOTOS) return;
        set({ selectedIds: [...selectedIds, id] });
      },

      selectAll: () =>
        set((state) => ({
          selectedIds: state.dayPhotos.slice(0, MAX_PHOTOS).map((photo) => photo.id),
        })),

      clearPhotos: () => set({ selectedIds: [] }),
      setStyle: (styleId) => set({ styleId, variant: 0 }),
      setVariant: (variant) => set({ variant }),
      setCaption: (caption) => set({ caption }),
      setHandle: (handle) => set({ handle }),
      setShowHandle: (showHandle) => set({ showHandle }),
      shuffle: () => set((state) => ({ seed: state.seed + 1 })),
    }),
    {
      name: 'that-day-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        handle: state.handle,
        showHandle: state.showHandle,
        styleId: state.styleId,
      }),
    },
  ),
);

export const selectSelectedPhotos = (state: AppState) => {
  const byId = new Map(state.dayPhotos.map((photo) => [photo.id, photo]));
  return state.selectedIds.map((id) => byId.get(id)).filter((photo): photo is Photo => !!photo);
};

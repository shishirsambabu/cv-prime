'use client';

import { create } from 'zustand';
import { temporal } from 'zundo';
import type { CVData, SectionId, TemplateId } from '@/types/cv.types';
import {
  createDefaultCVData,
  moveSectionOrder,
  sanitizeCVData,
  setNestedValue,
} from '@/lib/cv';

interface CVStore {
  cvId: string | null;
  data: CVData;
  templateId: TemplateId;
  isDirty: boolean;
  lastSaved: Date | null;
  /**
   * True once a save was refused because the stored CV changed since this
   * copy was loaded (another tab or device saved in between). Autosave stops
   * until the user chooses to load the newer copy or keep this one.
   */
  saveConflict: boolean;

  setCVId: (id: string) => void;
  hydrate: (payload: { cvId: string; data: CVData; templateId: TemplateId }) => void;
  setData: (data: CVData) => void;
  updateField: (path: string, value: unknown) => void;
  updateArrayField: (path: string, value: string[]) => void;
  setTemplateId: (id: TemplateId) => void;
  setSectionOrder: (order: SectionId[]) => void;
  moveSection: (fromIndex: number, toIndex: number) => void;
  markSaved: (snapshot?: { data: CVData; templateId: TemplateId }) => void;
  clearDirty: () => void;
  setSaveConflict: (conflict: boolean) => void;
  undo: () => void;
  redo: () => void;
  clearHistory: () => void;
}

export const useCVStore = create<CVStore>()(
  temporal(
    (set) => ({
      cvId: null,
      data: createDefaultCVData(),
      templateId: 'classic',
      isDirty: false,
      lastSaved: null,
      saveConflict: false,

      setCVId: (id) => set({ cvId: id }),
      hydrate: ({ cvId, data, templateId }) =>
        set({
          cvId,
          // Deep-backfills every nested field, not just missing top-level
          // keys — see sanitizeCVData's own comment for why a shallow merge
          // here isn't enough to keep the template renderers from crashing.
          data: sanitizeCVData(data),
          templateId,
          isDirty: false,
          lastSaved: new Date(),
          saveConflict: false,
        }),
      setData: (data) => set({ data, isDirty: true }),
      updateField: (path, value) =>
        set((state) => ({
          data: setNestedValue(
            state.data as unknown as Record<string, unknown>,
            path,
            value
          ) as unknown as CVData,
          isDirty: true,
        })),
      updateArrayField: (path, value) =>
        set((state) => ({
          data: setNestedValue(
            state.data as unknown as Record<string, unknown>,
            path,
            value
          ) as unknown as CVData,
          isDirty: true,
        })),
      setTemplateId: (id) => set({ templateId: id, isDirty: true }),
      setSectionOrder: (order) =>
        set((state) => ({
          data: { ...state.data, sectionOrder: order },
          isDirty: true,
        })),
      moveSection: (fromIndex, toIndex) =>
        set((state) => ({
          data: {
            ...state.data,
            sectionOrder: moveSectionOrder(state.data.sectionOrder, fromIndex, toIndex),
          },
          isDirty: true,
        })),
      markSaved: (snapshot) =>
        set((state) => {
          // A save resolving only proves the *snapshot* it was sent with
          // reached the server, not the current store state. If the user
          // typed again while the request was in flight, `data`/`templateId`
          // are new object references (both are always replaced, never
          // mutated) and clearing isDirty here would hide unsaved edits from
          // the "Saved" indicator and the beforeunload warning until another
          // keystroke happens to re-dirty it.
          if (
            snapshot &&
            (state.data !== snapshot.data || state.templateId !== snapshot.templateId)
          ) {
            return { lastSaved: new Date() };
          }
          return { isDirty: false, lastSaved: new Date() };
        }),
      clearDirty: () => set({ isDirty: false }),
      setSaveConflict: (conflict) => set({ saveConflict: conflict }),
      undo: () => {
        const temporalState = useCVStore.temporal.getState();
        temporalState.undo();
        // zundo restores {cvId, data, templateId} directly and never touches
        // isDirty, so without this an undo/redo could leave state that
        // diverges from what's on the server while the UI still shows
        // "saved" and autosave has nothing to persist it.
        set({ isDirty: true });
      },
      redo: () => {
        const temporalState = useCVStore.temporal.getState();
        temporalState.redo();
        set({ isDirty: true });
      },
      clearHistory: () => {
        const temporalState = useCVStore.temporal.getState();
        temporalState.clear();
      },
    }),
    {
      limit: 20,
      partialize: (state) => ({
        cvId: state.cvId,
        data: state.data,
        templateId: state.templateId,
      }),
      // Without this every set() was recorded, including ones that change only
      // isDirty or lastSaved: undo() records itself, so a second undo (and any
      // redo) did nothing, and each autosave used up a step of the history.
      // `data` is always replaced, never mutated, so identity is enough.
      equality: (past, current) =>
        past.cvId === current.cvId &&
        past.data === current.data &&
        past.templateId === current.templateId,
    }
  )
);

export function getCVState(): CVStore {
  return useCVStore.getState();
}

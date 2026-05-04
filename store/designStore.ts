// store/designStore.ts
import { create } from "zustand";
import { DesignVariation, DesignSpec } from "../types/design";

interface DesignStore {
  // State
  prompt: string;
  format: string;
  style: string;
  audience: string;
  variations: DesignVariation[];
  selectedId: string | null;
  isGenerating: boolean;
  error: string | null;

  // Actions
  setPrompt: (p: string) => void;
  setFormat: (f: string) => void;
  setStyle: (s: string) => void;
  setAudience: (a: string) => void;
  setVariations: (v: DesignVariation[]) => void;
  selectVariation: (id: string) => void;
  setGenerating: (b: boolean) => void;
  setError: (e: string | null) => void;
  updateSpec: (id: string, updates: Partial<DesignSpec>) => void;
  clearAll: () => void;
}

export const useDesignStore = create<DesignStore>((set) => ({
  prompt: "",
  format: "Instagram Post 1080x1080",
  style: "Bold",
  audience: "General",
  variations: [],
  selectedId: null,
  isGenerating: false,
  error: null,

  setPrompt: (prompt) => set({ prompt }),
  setFormat: (format) => set({ format }),
  setStyle: (style) => set({ style }),
  setAudience: (audience) => set({ audience }),
  setVariations: (variations) => set({ variations }),
  selectVariation: (selectedId) => set({ selectedId }),
  setGenerating: (isGenerating) => set({ isGenerating }),
  setError: (error) => set({ error }),
  clearAll: () => set({ variations: [], selectedId: null, error: null }),

  updateSpec: (id, updates) =>
    set((state) => ({
      variations: state.variations.map((v) =>
        v.id === id ? { ...v, spec: { ...v.spec, ...updates } } : v
      ),
    })),
}));
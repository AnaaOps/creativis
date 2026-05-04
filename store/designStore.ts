import { create } from "zustand";

export interface DesignColors {
  background: string;
  text: string;
  accent: string;
}

export interface DesignSpec {
  headline: string;
  subtext: string;
  cta: string;
  colors: DesignColors;
  layout: "centered" | "left-aligned" | "editorial" | "split";
  mood: "bold" | "minimal" | "playful" | "luxury" | "corporate";
  fontPairing: { heading: string; body: string };
  keywords: string[];
  visualElements?: string[];
  occasion?: string;
  decorativeElements?: string[];
  uploadedBackground?: string | null;
  uploadedLogo?: string | null;
  uploadedProduct?: string | null;
}

export interface DesignVariation {
  id: string;
  spec: DesignSpec;
  theme: string;
}

interface DesignStore {
  // Wizard
  wizardStep: number;
  setWizardStep: (s: number) => void;

  // Inputs
  prompt: string;
  format: string;
  style: string;
  audience: string;
  selectedColors: { background: string; text: string; accent: string } | null;

  setPrompt: (p: string) => void;
  setFormat: (f: string) => void;
  setStyle: (s: string) => void;
  setAudience: (a: string) => void;
  setSelectedColors: (c: { background: string; text: string; accent: string }) => void;

  // Generations
  variations: DesignVariation[];
  selectedId: string | null;
  isGenerating: boolean;
  error: string | null;

  setVariations: (v: DesignVariation[]) => void;
  selectVariation: (id: string) => void;
  setGenerating: (b: boolean) => void;
  setError: (e: string | null) => void;
  updateSpec: (id: string, updates: Partial<DesignSpec>) => void;
  clearAll: () => void;
}

export const useDesignStore = create<DesignStore>((set) => ({
  wizardStep: 1,
  setWizardStep: (wizardStep) => set({ wizardStep }),

  prompt: "",
  format: "Instagram Post 1080x1080",
  style: "Bold",
  audience: "General",
  selectedColors: null,

  setPrompt: (prompt) => set({ prompt }),
  setFormat: (format) => set({ format }),
  setStyle: (style) => set({ style }),
  setAudience: (audience) => set({ audience }),
  setSelectedColors: (selectedColors) => set({ selectedColors }),

  variations: [],
  selectedId: null,
  isGenerating: false,
  error: null,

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
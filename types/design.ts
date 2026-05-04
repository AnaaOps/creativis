// types/design.ts

export interface DesignColors {
  background: string;
  text: string;
  accent: string;
}

export interface FontPairing {
  heading: string;
  body: string;
}

export interface DesignSpec {
  headline: string;
  subtext: string;
  cta: string;
  colors: DesignColors;
  layout: "centered" | "left-aligned" | "editorial" | "split";
  mood: "bold" | "minimal" | "playful" | "luxury" | "corporate";
  fontPairing: FontPairing;
  keywords: string[];
}

export interface DesignVariation {
  id: string;
  spec: DesignSpec;
  theme: string;
}

export interface GenerateRequest {
  prompt: string;
  format: string;
  style: string;
  audience: string;
}
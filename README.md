# ✦ Creativis — AI Design Studio

> Generate professional marketing creatives in seconds using AI. Describe your idea, pick your style, and let the AI do the rest.

🔗 **Live App:** [creativis.vercel.app](https://creativis.vercel.app)

---

## What is Creativis?

Creativis is an AI-powered design generation platform inspired by Gamma and Canva. It uses a conversational wizard flow to understand your design intent through prompts and preferences, then generates multiple high-quality marketing creatives instantly — no design skills needed.

---

## Features

- **4-step wizard flow** — Prompt → Style → Colors → Generate
- **6 design variations** per generation, each visually distinct
- **Live editor** — edit headline, subtext, CTA, fonts, colors, and layout in real time
- **Mini live preview** — see changes instantly as you edit
- **Color palette picker** — 12 presets + custom color controls
- **Image search** — search Unsplash photos directly inside the app
- **Upload your own images** — background, logo, and product image support
- **Download as PNG** — 1080×1080 high-resolution export using Canvas API
- **Export JSON spec** — save the raw design spec for developers
- **Remix button** — regenerate any single variation without losing the others
- **Dual AI fallback** — Gemini primary, Groq as automatic fallback
- **6 layout styles** — centered, left-aligned, editorial, split, bold, and more
- **Occasion detection** — birthday, wedding, sale, festival, launch auto-detected from prompt

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| AI — Primary | Google Gemini 2.0 Flash (free) |
| AI — Fallback | Groq + Llama 3.3 70B (free) |
| State | Zustand |
| Canvas Editor | Fabric.js |
| Image Export | HTML5 Canvas API |
| Image Search | Unsplash Source API |
| Database | Supabase (PostgreSQL) |
| Auth | Clerk |
| Styling | Inline CSS with CSS variables |
| Deployment | Vercel |

---

## Getting Started

### Prerequisites

- Node.js v18 or higher
- A free Gemini API key from [aistudio.google.com](https://aistudio.google.com)
- A free Groq API key from [console.groq.com](https://console.groq.com)

### Installation

```bash
# Clone the repository
git clone https://github.com/AnaaOps/creativis.git
cd creativis

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local
```

### Environment Variables

Create a `.env.local` file in the root with:

```env
# AI APIs (both free)
GEMINI_API_KEY=your_gemini_api_key
GROQ_API_KEY=your_groq_api_key

# Clerk Auth (free tier)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

# Supabase (free tier)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
DATABASE_URL=your_postgresql_connection_string
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## How It Works

```
User types a prompt
        ↓
Step 1 — Describe: Enter prompt, select format and audience
        ↓
Step 2 — Style: Choose visual direction (Bold, Minimal, Luxury, Playful, Corporate, Retro)
        ↓
Step 3 — Colors: Pick a palette or set custom colors
        ↓
Step 4 — Generate: Review brief and generate
        ↓
Gemini API (primary) → returns JSON design spec
        ↓ (if Gemini quota hit)
Groq API (fallback) → returns JSON design spec
        ↓
6 design variations rendered as interactive cards
        ↓
User selects a card → Editor panel opens
        ↓
Edit text / colors / layout / upload images
        ↓
Download as PNG (1080×1080)
```

---

## Project Structure

```
creativis/
├── app/
│   ├── api/generate/route.ts     ← AI generation endpoint
│   ├── layout.tsx
│   └── page.tsx                  ← Main app entry
├── components/
│   ├── Wizard/                   ← 4-step wizard flow
│   │   ├── WizardFlow.tsx
│   │   ├── StepPrompt.tsx
│   │   ├── StepStyle.tsx
│   │   ├── StepColors.tsx
│   │   └── StepGenerate.tsx
│   ├── Results/
│   │   └── ResultsGrid.tsx       ← Design variation cards
│   ├── Editor/
│   │   └── EditorPanel.tsx       ← Live design editor
│   └── Canvas/
│       ├── FabricCanvas.tsx      ← Fabric.js canvas
│       └── ImageSearch.tsx       ← Unsplash image search
├── lib/
│   ├── ai.ts                     ← Gemini + Groq orchestration
│   ├── groq.ts                   ← Groq API client
│   └── prompts.ts                ← System prompts
├── store/
│   └── designStore.ts            ← Zustand global state
├── types/
│   └── design.ts                 ← TypeScript interfaces
└── prisma/
    └── schema.prisma             ← Database schema
```

---

## AI Prompt Engineering

The system uses structured JSON output prompting. Each generation sends a detailed system prompt that instructs the model to return a specific JSON schema:

```json
{
  "headline": "max 5 words",
  "subtext": "max 12 words",
  "cta": "max 3 words",
  "colors": { "background": "#hex", "text": "#hex", "accent": "#hex" },
  "layout": "centered | left-aligned | editorial | split",
  "mood": "bold | minimal | playful | luxury | corporate",
  "fontPairing": { "heading": "font name", "body": "font name" },
  "keywords": ["word1", "word2", "word3"],
  "visualElements": ["element1", "element2"],
  "occasion": "birthday | wedding | sale | festival | launch | general",
  "decorativeElements": ["decoration1"],
  "backgroundDescription": "description"
}
```

Six variation configs are sent in parallel, each with a distinct theme instruction — Bold Vibrant, Clean Minimal, Dark Luxury, Gradient Pop, Retro Vintage, and Neon Glow — ensuring visually diverse outputs from a single prompt.

---

## Design System

The app uses a nature-inspired color palette:

| Token | Hex | Usage |
|---|---|---|
| Dark Green | `#0A3323` | Primary, header, buttons |
| Moss Green | `#839958` | Accents, muted text, borders |
| Beige | `#F7F4D5` | Background, light surfaces |
| Rosy Brown | `#D3968C` | Highlight accents |
| Midnight Green | `#105666` | Secondary accents |

---

## Free Tier Limits

Everything used in this project is free:

| Service | Free Limit |
|---|---|
| Gemini API | 15 requests/min, 1M tokens/day |
| Groq API | 14,400 requests/day |
| Vercel | Unlimited hobby deployments |
| Supabase | 500MB database, 1GB storage |
| Clerk | 10,000 monthly active users |
| Unsplash Source | No key needed for basic usage |

---

## Deployment

The app is deployed on Vercel. To deploy your own instance:

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

Add all environment variables in your Vercel project dashboard under **Settings → Environment Variables**.

---

## Roadmap

- [ ] Real-time collaborative editing
- [ ] Template library with saved designs
- [ ] Animated design export (MP4/GIF)
- [ ] Brand kit — save colors, fonts, logos
- [ ] Multi-page design support
- [ ] Text-to-image integration for AI-generated visuals
- [ ] Social media direct publishing

---

## Author

Built by **Anushka** — [@AnaaOps](https://github.com/AnaaOps)

---

## License

MIT License — free to use, modify, and distribute.

---

*Built with Next.js, Gemini, Groq, and a lot of chai ☕*

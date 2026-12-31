"use client";
import { useDesignStore } from "@/store/designStore";

// name, background, text, accent, art direction
const STYLES = [
  ["Festive gold", "#4A0E2E", "#FFF4D6", "#F2B632", "Indian festive look with diyas, marigolds and rangoli borders"],
  ["Neo brutal", "#FFE14D", "#111111", "#FF4D8D", "neo-brutalist, thick black borders, hard shadows, huge type"],
  ["Soft pastel", "#FDE2E4", "#3D2C4A", "#8EC5C0", "soft pastel, rounded blobs, gentle and friendly"],
  ["Cyber neon", "#0B0620", "#E8F9FF", "#00F0C8", "cyberpunk neon grid, glowing lines"],
  ["Editorial", "#F1EDE6", "#161616", "#C8102E", "magazine cover, elegant serif, strong asymmetric grid"],
  ["Y2K chrome", "#B8C6FF", "#1B1464", "#FF6AD5", "Y2K, chrome sparkles, stars, bubbly shapes"],
  ["Earthy craft", "#D9C5A0", "#3A2A1A", "#5B7F4B", "handmade paper texture, botanical elements, stamp badge"],
  ["Sports bold", "#101820", "#FFFFFF", "#FEE715", "athletic, diagonal slashes, condensed uppercase headline"],
];

export default function Styles() {
  const { prompt, setPrompt, setSelectedColors, setWizardStep } = useDesignStore();

  function pick(background: string, text: string, accent: string, look: string) {
    const idea = prompt.split(". Style: ")[0].trim() || "A launch poster for my business";
    setPrompt(`${idea}. Style: ${look}`);
    setSelectedColors({ background, text, accent });
    setWizardStep(1);
    document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="section">
      <h2>Pick a look to start with</h2>
      <div className="grid">
        {STYLES.map(([name, bg, text, accent, look]) => (
          <button key={name} className="card" onClick={() => pick(bg, text, accent, look)}>
            <span className="swatches" aria-hidden="true">
              {[bg, text, accent].map((c, i) => <i key={i} style={{ background: c }} />)}
            </span>
            {name}
          </button>
        ))}
      </div>
      <h2>From idea to poster</h2>
      <ol className="grid">
        <li>Describe what you’re promoting.</li>
        <li>Choose your style and colours.</li>
        <li>Compare the designs, then edit your favourite.</li>
      </ol>
    </section>
  );
}

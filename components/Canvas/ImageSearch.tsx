"use client";
import { useState } from "react";

interface Props {
  onSelectImage: (url: string, type: "background" | "element") => void;
}

const QUICK_SEARCHES = [
  "birthday cake", "balloons", "flowers", "confetti",
  "party", "sunset", "abstract", "texture",
];

export default function ImageSearch({ onSelectImage }: Props) {
  const [query, setQuery] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [addType, setAddType] = useState<"background" | "element">("background");

  function getImages(q: string) {
    if (!q.trim()) return;
    setLoading(true);
    setQuery(q);
    // Generate Unsplash source URLs (no API key needed)
    const imgs = Array.from({ length: 9 }, (_, i) =>
      `https://source.unsplash.com/200x200/?${encodeURIComponent(q)}&sig=${Date.now()}-${i}`
    );
    setImages(imgs);
    setLoading(false);
  }

  return (
    <div>
      <div style={{ fontSize: 10, fontWeight: 700, color: "#999",
        textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 8 }}>
        Search Real Photos
      </div>

      {/* Type toggle */}
      <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
        {(["background", "element"] as const).map((t) => (
          <div key={t} onClick={() => setAddType(t)} style={{
            flex: 1, padding: "5px 0", textAlign: "center",
            fontSize: 11, fontWeight: 600, borderRadius: 6,
            cursor: "pointer",
            background: addType === t ? "#6C47FF" : "#f5f5f5",
            color: addType === t ? "#fff" : "#555",
            border: `1px solid ${addType === t ? "#6C47FF" : "#eee"}`,
          }}>
            {t === "background" ? "🖼 Background" : "✦ Add Element"}
          </div>
        ))}
      </div>

      {/* Search */}
      <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
        <input value={query} onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && getImages(query)}
          placeholder="Search photos..."
          style={{ flex: 1, padding: "7px 10px", border: "1px solid #e5e5e5",
            borderRadius: 7, fontSize: 12, outline: "none", background: "#fafafa" }} />
        <button onClick={() => getImages(query)} style={{
          background: "#6C47FF", color: "#fff", border: "none",
          borderRadius: 7, padding: "7px 12px", fontSize: 12,
          fontWeight: 600, cursor: "pointer" }}>
          {loading ? "..." : "Go"}
        </button>
      </div>

      {/* Quick searches */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 10 }}>
        {QUICK_SEARCHES.map((s) => (
          <div key={s} onClick={() => getImages(s)} style={{
            fontSize: 10, padding: "3px 8px", borderRadius: 10,
            background: "#f0eeff", color: "#6C47FF",
            cursor: "pointer", border: "1px solid #ddd9ff",
          }}>
            {s}
          </div>
        ))}
      </div>

      {/* Image grid */}
      {images.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 5 }}>
          {images.map((url, i) => (
            <div key={i} onClick={() => onSelectImage(url, addType)}
              style={{ borderRadius: 6, overflow: "hidden", cursor: "pointer",
                aspectRatio: "1", border: "2px solid transparent",
                transition: "all 0.15s" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#6C47FF";
                e.currentTarget.style.transform = "scale(1.03)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "transparent";
                e.currentTarget.style.transform = "scale(1)";
              }}>
              <img src={url} alt={query}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
            </div>
          ))}
        </div>
      )}

      {images.length === 0 && (
        <div style={{ textAlign: "center", padding: "16px 0",
          color: "#bbb", fontSize: 12 }}>
          Search photos to add to your design
        </div>
      )}
    </div>
  );
}
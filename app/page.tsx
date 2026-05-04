"use client";
import { useDesignStore } from "@/store/designStore";
import WizardFlow from "@/components/Wizard/WizardFlow";
import ResultsGrid from "@/components/Results/ResultsGrid";
import EditorPanel from "@/components/Editor/EditorPanel";

export default function Home() {
  const { variations, selectedId } = useDesignStore();
  const hasResults = variations.length > 0;
  const selectedVariation = variations.find((v) => v.id === selectedId);

  return (
    <div style={{ minHeight: "100vh", background: "var(--beige)", fontFamily: "sans-serif" }}>
      {/* Header */}
      <div style={{
        background: "var(--dark-green)",
        padding: "0 28px", height: 58,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        boxShadow: "0 2px 16px rgba(10,51,35,0.18)",
      }}>
        <div style={{ fontWeight: 900, fontSize: 22, color: "var(--beige)",
          letterSpacing: -0.5, display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 28, height: 28, background: "var(--moss-green)",
            borderRadius: 8, display: "flex", alignItems: "center",
            justifyContent: "center", fontSize: 14 }}>✦</div>
          Creativis
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {hasResults && (
            <button onClick={() => useDesignStore.getState().clearAll()}
              style={{ fontSize: 12, color: "var(--beige)", background: "rgba(247,244,213,0.12)",
                border: "1px solid rgba(247,244,213,0.25)", borderRadius: 8,
                padding: "6px 14px", cursor: "pointer", fontWeight: 600 }}>
              ← New Design
            </button>
          )}
          <div style={{ fontSize: 12, color: "rgba(247,244,213,0.5)", fontWeight: 500 }}>
            AI Design Studio
          </div>
        </div>
      </div>

      {!hasResults ? (
        <WizardFlow />
      ) : (
        <div style={{ display: "flex", height: "calc(100vh - 58px)", overflow: "hidden" }}>
          <div style={{ flex: 1, overflowY: "auto", padding: 28 }}>
            <ResultsGrid />
          </div>
          {selectedVariation && <EditorPanel variation={selectedVariation} />}
        </div>
      )}
    </div>
  );
}
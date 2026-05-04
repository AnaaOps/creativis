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
    <div style={{ minHeight: "100vh", background: "#f7f6fb", fontFamily: "sans-serif" }}>
      {/* Header */}
      <div style={{
        background: "#fff", borderBottom: "1px solid #eee",
        padding: "0 24px", height: 56,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ fontWeight: 800, fontSize: 20, color: "#6C47FF", letterSpacing: -0.5 }}>
          ✦ Creativis
        </div>
        {hasResults && (
          <button onClick={() => useDesignStore.getState().clearAll()}
            style={{ fontSize: 12, color: "#999", background: "none",
              border: "1px solid #eee", borderRadius: 8, padding: "5px 12px",
              cursor: "pointer" }}>
            ← New Design
          </button>
        )}
      </div>

      {!hasResults ? (
        // WIZARD FLOW
        <WizardFlow />
      ) : (
        // RESULTS + EDITOR
        <div style={{ display: "flex", height: "calc(100vh - 56px)", overflow: "hidden" }}>
          <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
            <ResultsGrid />
          </div>
          {selectedVariation && (
            <EditorPanel variation={selectedVariation} />
          )}
        </div>
      )}
    </div>
  );
}
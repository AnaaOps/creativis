"use client";
import { useDesignStore } from "@/store/designStore";
import WizardFlow from "@/components/Wizard/WizardFlow";
import ResultsGrid from "@/components/Results/ResultsGrid";
import AuthBar from "@/components/AuthBar";
import MyDesigns from "@/components/MyDesigns";
import Hero from "@/components/Hero";
import EditorPanel from "@/components/Editor/EditorPanel";

export default function Home() {
  const { variations, selectedId } = useDesignStore();
  const hasResults = variations.length > 0;
  const selectedVariation = variations.find((v) => v.id === selectedId);

  return (
    <div style={{ minHeight: "100vh", background: "var(--beige)" }}>
      <header className="topbar">
        <div className="logo">creativis.</div>
        <div className="actions">
          {hasResults && (
            <button className="chip" onClick={() => useDesignStore.getState().clearAll()}>← New design</button>
          )}
          <MyDesigns />
          <AuthBar />
        </div>
      </header>

      {!hasResults ? (
        <Hero><WizardFlow /></Hero>
      ) : (
        <div style={{ display: "flex", height: "calc(100vh - 120px)", overflow: "hidden" }}>
          <div style={{ flex: 1, overflowY: "auto", padding: 28 }}>
            <ResultsGrid />
          </div>
          {selectedVariation && <EditorPanel variation={selectedVariation} />}
        </div>
      )}
    </div>
  );
}
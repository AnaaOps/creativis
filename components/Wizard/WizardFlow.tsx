"use client";
import { useDesignStore } from "@/store/designStore";
import StepPrompt from "./StepPrompt";
import StepStyle from "./StepStyle";
import StepColors from "./StepColors";
import StepGenerate from "./StepGenerate";

const STEPS = ["Describe", "Style", "Colors", "Generate"];

export default function WizardFlow() {
  const { wizardStep, setWizardStep } = useDesignStore();

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "40px 24px" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#6C47FF",
          background: "#EEE9FF", padding: "4px 14px", borderRadius: 20,
          display: "inline-block", marginBottom: 16 }}>
          AI-Powered Design Studio
        </div>
        <h1 style={{ fontSize: 40, fontWeight: 900, color: "#111",
          margin: "0 0 12px", lineHeight: 1.15, letterSpacing: -1 }}>
          Create stunning designs<br />in seconds
        </h1>
        <p style={{ fontSize: 16, color: "#666", margin: 0, lineHeight: 1.6 }}>
          Describe your idea, pick your style, and let AI generate<br />
          professional marketing creatives instantly.
        </p>
      </div>

      <div style={{ display: "flex", alignItems: "center",
        justifyContent: "center", marginBottom: 40 }}>
        {STEPS.map((step, i) => {
          const num = i + 1;
          const isActive = wizardStep === num;
          const isDone = wizardStep > num;
          return (
            <div key={step} style={{ display: "flex", alignItems: "center" }}>
              <div onClick={() => isDone && setWizardStep(num)}
                style={{ display: "flex", flexDirection: "column",
                  alignItems: "center", gap: 6,
                  cursor: isDone ? "pointer" : "default" }}>
                <div style={{
                  width: 36, height: 36, borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 14, fontWeight: 700,
                  background: isDone || isActive ? "#6C47FF" : "#f0f0f0",
                  color: isDone || isActive ? "#fff" : "#aaa",
                  border: isActive ? "3px solid #c5b8ff" : "3px solid transparent",
                  transition: "all 0.2s",
                }}>
                  {isDone ? "✓" : num}
                </div>
                <div style={{ fontSize: 11, fontWeight: isActive ? 700 : 400,
                  color: isActive ? "#6C47FF" : isDone ? "#333" : "#aaa" }}>
                  {step}
                </div>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{ width: 60, height: 2, margin: "0 8px",
                  marginBottom: 22,
                  background: wizardStep > num ? "#6C47FF" : "#eee",
                  transition: "background 0.3s" }} />
              )}
            </div>
          );
        })}
      </div>

      <div style={{ background: "#fff", borderRadius: 16,
        border: "1px solid #eee", padding: 32,
        boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
        {wizardStep === 1 && <StepPrompt />}
        {wizardStep === 2 && <StepStyle />}
        {wizardStep === 3 && <StepColors />}
        {wizardStep === 4 && <StepGenerate />}
      </div>
    </div>
  );
}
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
    <div style={{ maxWidth: 680, margin: "0 auto", padding: "48px 24px" }}>
      {/* Hero */}
      <div style={{ textAlign: "center", marginBottom: 52 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "var(--midnight)",
          background: "rgba(16,86,102,0.1)", padding: "5px 16px", borderRadius: 20,
          display: "inline-block", marginBottom: 18, letterSpacing: "0.08em",
          textTransform: "uppercase" }}>
          AI-Powered Design Studio
        </div>
        <h1 style={{ fontSize: 44, fontWeight: 900, color: "var(--dark-green)",
          margin: "0 0 14px", lineHeight: 1.1, letterSpacing: -1.5 }}>
          Create stunning designs<br />
          <span style={{ color: "var(--moss-green)" }}>in seconds</span>
        </h1>
        <p style={{ fontSize: 16, color: "var(--muted)", margin: 0, lineHeight: 1.7 }}>
          Describe your idea, pick your style, and let AI generate<br />
          professional marketing creatives instantly.
        </p>
      </div>

      {/* Stepper */}
      <div style={{ display: "flex", alignItems: "center",
        justifyContent: "center", marginBottom: 44 }}>
        {STEPS.map((step, i) => {
          const num = i + 1;
          const isActive = wizardStep === num;
          const isDone = wizardStep > num;
          return (
            <div key={step} style={{ display: "flex", alignItems: "center" }}>
              <div onClick={() => isDone && setWizardStep(num)}
                style={{ display: "flex", flexDirection: "column",
                  alignItems: "center", gap: 7,
                  cursor: isDone ? "pointer" : "default" }}>
                <div style={{
                  width: 38, height: 38, borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 14, fontWeight: 800,
                  background: isDone ? "var(--moss-green)"
                    : isActive ? "var(--dark-green)" : "rgba(10,51,35,0.08)",
                  color: isDone || isActive ? "var(--beige)" : "var(--muted)",
                  border: isActive ? "3px solid var(--moss-green)" : "3px solid transparent",
                  transition: "all 0.25s",
                }}>
                  {isDone ? "✓" : num}
                </div>
                <div style={{ fontSize: 11, fontWeight: isActive ? 700 : 500,
                  color: isActive ? "var(--dark-green)"
                    : isDone ? "var(--moss-green)" : "var(--muted)" }}>
                  {step}
                </div>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{ width: 64, height: 2, margin: "0 10px",
                  marginBottom: 26,
                  background: wizardStep > num ? "var(--moss-green)" : "rgba(10,51,35,0.1)",
                  borderRadius: 2, transition: "background 0.3s" }} />
              )}
            </div>
          );
        })}
      </div>

      {/* Card */}
      <div style={{ background: "var(--card)", borderRadius: 20,
        border: "1px solid var(--border)", padding: 36,
        boxShadow: "0 8px 40px rgba(10,51,35,0.08)" }}>
        {wizardStep === 1 && <StepPrompt />}
        {wizardStep === 2 && <StepStyle />}
        {wizardStep === 3 && <StepColors />}
        {wizardStep === 4 && <StepGenerate />}
      </div>
    </div>
  );
}
"use client";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { useDesignStore } from "@/store/designStore";
import Styles from "./Styles";

const IDEAS = [
  "Diwali sale for a sweet shop with diyas and gold",
  "Grand opening of a cosy cafe, free coffee for a day",
  "College fest poster with neon lights and a DJ",
  "Gym membership offer, bold and high energy",
  "Handmade jewellery launch, elegant and minimal",
  "Birthday invite for a 5 year old, space theme",
];
const WORDS = ["sale posters", "invites", "launch ads", "fest flyers"];
const TILES = [
  ["grand opening", "#E3E8A6", "#4F3222"],
  ["the summer sale", "#C5D2D2", "#4F3222"],
  ["you’re invited", "#B7372F", "#FFFDEB"],
];

export default function Hero({ children }: { children: ReactNode }) {
  const { setPrompt, setWizardStep } = useDesignStore();
  const [word, setWord] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setWord((w) => (w + 1) % WORDS.length), 2200);
    return () => clearInterval(t);
  }, []);

  function use(idea: string) {
    setPrompt(idea);
    setWizardStep(1);
    document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
  }

  const ribbon = (list: string[], cls: string) => (
    <div className="ribbon">
      <div className={`track ${cls}`}>
        {[...list, ...list].map((idea, i) => (
          <button key={i} className="chip" onClick={() => use(idea)}>{idea}</button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="stage">
      <p className="kicker">Your idea, thoughtfully designed</p>
      <h1 className="headline">Make {WORDS[word]}</h1>
      <div className="collage" aria-hidden="true">
        {TILES.map(([text, bg, color], i) => (
          <div key={text} className="tile"
            style={{ background: bg, color, "--r": `${(i - 1) * 5}deg`, animationDelay: `-${i * 2}s` } as CSSProperties}>
            {text}
          </div>
        ))}
      </div>
      <h2 className="headline">in seconds.</h2>
      <p className="sub">Type an idea, get six design directions, then edit your favourite.</p>
      <button className="surprise" onClick={() => use(IDEAS[Math.floor(Math.random() * IDEAS.length)])}>
        Surprise me
      </button>
      <div id="studio">{children}</div>
      <Styles />
      {ribbon(IDEAS, "")}
    </div>
  );
}

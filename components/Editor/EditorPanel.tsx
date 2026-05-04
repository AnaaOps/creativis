"use client";
import { useState } from "react";
import { useDesignStore, DesignVariation } from "@/store/designStore";
import ImageSearch from "@/components/Canvas/ImageSearch";

const FONTS = ["Arial Black","Inter","Playfair Display","Space Grotesk",
  "Bebas Neue","Montserrat","Raleway","Oswald","Poppins"];
const LAYOUTS = ["centered","left-aligned","editorial","split"];
const MOODS = ["bold","minimal","playful","luxury","corporate"];
const COLOR_PRESETS = [
  { name: "Ocean", bg: "#0A2342", text: "#FFFFFF", accent: "#00D4FF" },
  { name: "Sunset", bg: "#FF6B35", text: "#FFFFFF", accent: "#FFD700" },
  { name: "Forest", bg: "#1B4332", text: "#FFFFFF", accent: "#52B788" },
  { name: "Rose", bg: "#FFF0F3", text: "#2D2D2D", accent: "#FF4D6D" },
  { name: "Midnight", bg: "#0D0D0D", text: "#FFFFFF", accent: "#6C47FF" },
  { name: "Cream", bg: "#FFFBF0", text: "#2D2D2D", accent: "#E8A62A" },
  { name: "Purple", bg: "#2D1B69", text: "#FFFFFF", accent: "#C77DFF" },
  { name: "Teal", bg: "#0D3B3E", text: "#FFFFFF", accent: "#2EC4B6" },
];

function isLight(hex: string) {
  try {
    const r = parseInt(hex.slice(1,3),16);
    const g = parseInt(hex.slice(3,5),16);
    const b = parseInt(hex.slice(5,7),16);
    return (r*299+g*587+b*114)/1000 > 128;
  } catch { return false; }
}

export default function EditorPanel({ variation }: { variation: DesignVariation }) {
  const { updateSpec } = useDesignStore();
  const [activeTab, setActiveTab] = useState("text");
  const { spec, id, theme } = variation;

  function handleUpload(key: string, pid: string) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      updateSpec(id, { [key]: url } as any);
      const el = document.getElementById(pid) as HTMLImageElement;
      if (el) { el.src = url; el.style.display = "block"; }
    };
  }

  function downloadDesign() {
    const bg = spec?.colors?.background || "#6C47FF";
    const textColor = spec?.colors?.text || "#fff";
    const accent = spec?.colors?.accent || "#FFD700";
    const isLeft = spec?.layout === "left-aligned";
    const html = `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1080px;overflow:hidden;background:${bg};
display:flex;flex-direction:column;
align-items:${isLeft?"flex-start":"center"};
justify-content:center;
text-align:${isLeft?"left":"center"};
padding:80px;font-family:'Arial Black',Arial,sans-serif;position:relative}
.circle{position:absolute;top:-120px;right:-120px;width:480px;height:480px;
border-radius:50%;background:rgba(255,255,255,0.06)}
.mood{font-size:14px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;
color:${textColor};opacity:.55;margin-bottom:24px;
background:rgba(255,255,255,.1);padding:6px 16px;border-radius:30px;display:inline-block}
h1{font-size:72px;font-weight:900;color:${textColor};
line-height:1.1;margin-bottom:24px;letter-spacing:-1px;
font-family:'${spec?.fontPairing?.heading||"Arial Black"}',Arial,sans-serif}
p{font-size:28px;color:${textColor};opacity:.8;margin-bottom:48px;
line-height:1.5;font-family:Arial,sans-serif;font-weight:400}
.cta{background:${accent};
color:${isLight(accent)?"#111":"#fff"};
font-size:24px;font-weight:800;padding:20px 50px;border-radius:50px;display:inline-block}
</style></head>
<body>
<div class="circle"></div>
<div class="mood">${spec?.mood}</div>
<h1>${spec?.headline}</h1>
<p>${spec?.subtext}</p>
<div class="cta">${spec?.cta} →</div>
</body></html>`;
    const blob = new Blob([html],{type:"text/html"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `creativis-${theme.replace(/\s/g,"-").toLowerCase()}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(a.href);
  }

  const tabs = [
    {id:"text",label:"✏ Text"},
    {id:"colors",label:"🎨 Colors"},
    {id:"layout",label:"⊞ Layout"},
    {id:"images",label:"🖼 Images"},
  ];

  return (
    <div style={{ width: 280, background: "#fff", borderLeft: "1px solid #eee",
      display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>

      <div style={{ padding: "14px 16px", borderBottom: "1px solid #f0f0f0",
        background: "#fafafa" }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: "#111" }}>
          Edit: {theme}
        </div>
        <div style={{ fontSize: 11, color: "#999", marginTop: 2 }}>
          Changes apply live
        </div>
      </div>

      {/* Mini preview */}
      <div style={{ padding: "12px 14px", borderBottom: "1px solid #f0f0f0" }}>
        <div style={{ borderRadius: 10, overflow: "hidden",
          background: spec?.colors?.background, padding: "16px",
          minHeight: 90, display: "flex", flexDirection: "column",
          alignItems: spec?.layout === "left-aligned" ? "flex-start" : "center",
          justifyContent: "center",
          textAlign: spec?.layout === "left-aligned" ? "left" : "center",
          position: "relative" }}>
          {spec?.uploadedBackground && (
            <img src={spec.uploadedBackground} alt="" style={{
              position:"absolute",inset:0,width:"100%",
              height:"100%",objectFit:"cover",opacity:0.3}} />
          )}
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 900,
              color: spec?.colors?.text, marginBottom: 4, lineHeight: 1.2 }}>
              {spec?.headline}
            </div>
            <div style={{ fontSize: 10, color: spec?.colors?.text,
              opacity: 0.75, marginBottom: 8 }}>
              {spec?.subtext}
            </div>
            <div style={{ background: spec?.colors?.accent,
              color: isLight(spec?.colors?.accent||"#fff") ? "#111" : "#fff",
              fontSize: 9, fontWeight: 800, padding: "4px 10px",
              borderRadius: 15, display: "inline-block" }}>
              {spec?.cta} →
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", borderBottom: "1px solid #f0f0f0" }}>
        {tabs.map((t) => (
          <div key={t.id} onClick={() => setActiveTab(t.id)} style={{
            flex: 1, padding: "9px 3px", textAlign: "center",
            fontSize: 10, fontWeight: activeTab === t.id ? 700 : 400,
            color: activeTab === t.id ? "#6C47FF" : "#888",
            borderBottom: "2px solid " + (activeTab === t.id ? "#6C47FF" : "transparent"),
            cursor: "pointer", whiteSpace: "nowrap" }}>
            {t.label}
          </div>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: 14 }}>

        {activeTab === "text" && (
          <div>
            {[
              {label:"Headline",key:"headline",value:spec?.headline,multi:false},
              {label:"Subtext",key:"subtext",value:spec?.subtext,multi:true},
              {label:"CTA Button",key:"cta",value:spec?.cta,multi:false},
            ].map(({label,key,value,multi}) => (
              <div key={key} style={{marginBottom:13}}>
                <div style={fl}>{label}</div>
                {multi
                  ? <textarea defaultValue={value||""}
                      onChange={(e) => updateSpec(id,{[key]:e.target.value} as any)}
                      rows={2} style={{...inp,resize:"none"}} />
                  : <input defaultValue={value||""}
                      onChange={(e) => updateSpec(id,{[key]:e.target.value} as any)}
                      style={inp} />
                }
              </div>
            ))}
            <div style={{marginBottom:13}}>
              <div style={fl}>Heading Font</div>
              <select onChange={(e) => updateSpec(id,{fontPairing:{...spec?.fontPairing,heading:e.target.value}})} style={inp}>
                {FONTS.map(f=><option key={f}>{f}</option>)}
              </select>
            </div>
            <div>
              <div style={fl}>Body Font</div>
              <select onChange={(e) => updateSpec(id,{fontPairing:{...spec?.fontPairing,body:e.target.value}})} style={inp}>
                {FONTS.map(f=><option key={f}>{f}</option>)}
              </select>
            </div>
          </div>
        )}

        {activeTab === "colors" && (
          <div>
            <div style={{marginBottom:14}}>
              <div style={fl}>Design Colors</div>
              {spec?.colors && Object.entries(spec.colors).map(([k,v]) => (
                <div key={k} style={{display:"flex",alignItems:"center",
                  gap:10,marginBottom:9,padding:"8px 10px",
                  background:"#fafafa",borderRadius:8,border:"1px solid #eee"}}>
                  <input type="color" defaultValue={v as string}
                    onChange={(e) => updateSpec(id,{colors:{...spec.colors,[k]:e.target.value}})}
                    style={{width:30,height:30,border:"none",
                      borderRadius:6,cursor:"pointer",padding:0}} />
                  <div>
                    <div style={{fontSize:11,fontWeight:600,color:"#333",
                      textTransform:"capitalize"}}>{k}</div>
                    <div style={{fontSize:10,color:"#aaa",fontFamily:"monospace"}}>
                      {v as string}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={fl}>Quick Palettes</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7}}>
              {COLOR_PRESETS.map(p => (
                <div key={p.name} onClick={() => updateSpec(id,{colors:{background:p.bg,text:p.text,accent:p.accent}})}
                  style={{padding:"8px",borderRadius:8,cursor:"pointer",
                    background:p.bg,border:"2px solid transparent",transition:"border .15s"}}
                  onMouseEnter={e=>(e.currentTarget.style.borderColor="#6C47FF")}
                  onMouseLeave={e=>(e.currentTarget.style.borderColor="transparent")}>
                  <div style={{fontSize:11,fontWeight:700,color:p.text}}>{p.name}</div>
                  <div style={{display:"flex",gap:3,marginTop:4}}>
                    {[p.bg,p.text,p.accent].map((c,i)=>(
                      <div key={i} style={{width:10,height:10,borderRadius:3,
                        background:c,border:"1px solid rgba(255,255,255,0.3)"}} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "layout" && (
          <div>
            <div style={{marginBottom:14}}>
              <div style={fl}>Layout</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
                {LAYOUTS.map(l => (
                  <div key={l} onClick={() => updateSpec(id,{layout:l as any})}
                    style={{padding:"9px 6px",borderRadius:8,cursor:"pointer",
                      textAlign:"center",
                      border:"2px solid "+(spec?.layout===l?"#6C47FF":"#eee"),
                      background:spec?.layout===l?"#EEE9FF":"#fafafa",
                      fontSize:11,fontWeight:spec?.layout===l?700:400,
                      color:spec?.layout===l?"#6C47FF":"#555"}}>
                    {l}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={fl}>Mood</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
                {MOODS.map(m => (
                  <div key={m} onClick={() => updateSpec(id,{mood:m as any})}
                    style={{padding:"5px 10px",borderRadius:20,cursor:"pointer",
                      border:"1.5px solid "+(spec?.mood===m?"#6C47FF":"#ddd"),
                      background:spec?.mood===m?"#EEE9FF":"#fff",
                      fontSize:11,fontWeight:spec?.mood===m?700:400,
                      color:spec?.mood===m?"#6C47FF":"#555"}}>
                    {m}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "images" && (
          <div>
            <ImageSearch onSelectImage={(url,type) => {
              updateSpec(id,{[type==="background"?"uploadedBackground":"uploadedElement"]:url} as any);
            }} />
            <div style={{height:1,background:"#f0f0f0",margin:"14px 0"}} />
            <div style={fl}>Upload Your Own</div>
            {[
              {label:"🖼 Background",key:"uploadedBackground",pid:`bg-ep-${id}`},
              {label:"✦ Logo",key:"uploadedLogo",pid:`logo-ep-${id}`},
              {label:"📦 Product",key:"uploadedProduct",pid:`prod-ep-${id}`},
            ].map(({label,key,pid}) => (
              <div key={key} style={{marginBottom:10}}>
                <label style={{display:"flex",alignItems:"center",gap:8,padding:"10px",
                  borderRadius:8,border:"2px dashed #c5b8ff",background:"#f9f7ff",
                  cursor:"pointer",transition:"border .15s"}}
                  onMouseEnter={e=>(e.currentTarget.style.borderColor="#6C47FF")}
                  onMouseLeave={e=>(e.currentTarget.style.borderColor="#c5b8ff")}>
                  <input type="file" accept="image/*" style={{display:"none"}}
                    onChange={handleUpload(key,pid)} />
                  <span style={{fontSize:12}}>{label}</span>
                  <span style={{fontSize:11,color:"#6C47FF",
                    fontWeight:600,marginLeft:"auto"}}>Upload</span>
                </label>
                <img id={pid} style={{display:"none",width:"100%",height:50,
                  objectFit:"cover",borderRadius:6,marginTop:5,
                  border:"1px solid #eee"}} alt="" />
                {(spec as any)?.[key] && (
                  <button onClick={() => updateSpec(id,{[key]:null} as any)}
                    style={{marginTop:4,width:"100%",background:"#fff5f5",
                      color:"#cc2222",border:"1px solid #ffcccc",
                      borderRadius:6,padding:"4px",fontSize:11,
                      fontWeight:600,cursor:"pointer"}}>
                    ✕ Remove
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{padding:12,borderTop:"1px solid #f0f0f0",
        display:"flex",flexDirection:"column",gap:7}}>
        <button onClick={downloadDesign}
          style={{width:"100%",background:"#0D0D0D",color:"#fff",
            border:"none",borderRadius:8,padding:"11px",
            fontSize:13,fontWeight:700,cursor:"pointer"}}>
          ↓ Download Design
        </button>
        <button onClick={() => {
          const json = JSON.stringify(spec,null,2);
          const blob = new Blob([json],{type:"application/json"});
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = `spec-${theme}.json`;
          a.click();
        }} style={{width:"100%",background:"#fff",color:"#6C47FF",
          border:"1.5px solid #6C47FF",borderRadius:8,padding:"9px",
          fontSize:12,fontWeight:700,cursor:"pointer"}}>
          ↓ Export JSON
        </button>
      </div>
    </div>
  );
}

const fl: React.CSSProperties = {
  fontSize:10,fontWeight:700,color:"#999",
  textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:6,
};
const inp: React.CSSProperties = {
  width:"100%",padding:"8px 10px",border:"1px solid #e5e5e5",
  borderRadius:8,fontSize:12,fontFamily:"sans-serif",
  outline:"none",boxSizing:"border-box",background:"#fafafa",color:"#111",
};
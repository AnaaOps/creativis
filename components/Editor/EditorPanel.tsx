"use client";
import { useState } from "react";
import { useDesignStore, DesignVariation } from "@/store/designStore";

const FONTS = ["Arial Black","Inter","Playfair Display","Space Grotesk",
  "Bebas Neue","Montserrat","Raleway","Oswald","Poppins"];
const LAYOUTS = ["centered","left-aligned","editorial","split"];
const MOODS = ["bold","minimal","playful","luxury","corporate"];
const COLOR_PRESETS = [
  { name: "Dark Forest", bg: "#0A3323", text: "#F7F4D5", accent: "#839958" },
  { name: "Moss & Beige", bg: "#F7F4D5", text: "#0A3323", accent: "#839958" },
  { name: "Midnight Sea", bg: "#105666", text: "#F7F4D5", accent: "#D3968C" },
  { name: "Rosy Earth", bg: "#D3968C", text: "#0A3323", accent: "#F7F4D5" },
  { name: "Midnight", bg: "#0D0D0D", text: "#FFFFFF", accent: "#6C47FF" },
  { name: "Ocean", bg: "#0A2342", text: "#FFFFFF", accent: "#00D4FF" },
  { name: "Sunset", bg: "#FF6B35", text: "#FFFFFF", accent: "#FFD700" },
  { name: "Electric", bg: "#2D1B69", text: "#FFFFFF", accent: "#C77DFF" },
];

function isLight(hex: string) {
  try {
    const r = parseInt(hex.slice(1,3),16);
    const g = parseInt(hex.slice(3,5),16);
    const b = parseInt(hex.slice(5,7),16);
    return (r*299+g*587+b*114)/1000 > 128;
  } catch { return false; }
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number,
  w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x+r,y); ctx.lineTo(x+w-r,y);
  ctx.quadraticCurveTo(x+w,y,x+w,y+r);
  ctx.lineTo(x+w,y+h-r);
  ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
  ctx.lineTo(x+r,y+h);
  ctx.quadraticCurveTo(x,y+h,x,y+h-r);
  ctx.lineTo(x,y+r);
  ctx.quadraticCurveTo(x,y,x+r,y);
  ctx.closePath();
}

function wrapText(ctx: CanvasRenderingContext2D, text: string,
  x: number, y: number, maxW: number, lineH: number) {
  const words = (text || "").split(" ");
  let line = "", cy = y;
  for (const word of words) {
    const test = line + word + " ";
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line.trim(), x, cy);
      line = word + " "; cy += lineH;
    } else line = test;
  }
  ctx.fillText(line.trim(), x, cy);
}

const QUICK_SEARCHES = ["birthday cake","balloons","flowers","confetti",
  "party","sunset","abstract","forest","texture","celebration"];

function ImageSearchPanel({ onSelect }: { onSelect: (url: string, type: "background"|"element") => void }) {
  const [query, setQuery] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [addType, setAddType] = useState<"background"|"element">("background");
  const [loading, setLoading] = useState(false);

  function search(q: string) {
    if (!q.trim()) return;
    setQuery(q);
    setLoading(true);
    // Use picsum for reliable images, unsplash for themed
    const imgs = Array.from({length:9}, (_,i) =>
      `https://source.unsplash.com/200x200/?${encodeURIComponent(q)}&random=${Date.now()+i}`
    );
    setImages(imgs);
    setTimeout(() => setLoading(false), 800);
  }

  return (
    <div>
      <div style={fl}>Search Photos (Unsplash)</div>
      <div style={{ display: "flex", gap: 5, marginBottom: 8 }}>
        {(["background","element"] as const).map(t => (
          <div key={t} onClick={() => setAddType(t)}
            style={{ flex:1, padding:"5px 0", textAlign:"center", fontSize:10,
              fontWeight:600, borderRadius:7, cursor:"pointer",
              background: addType===t ? "var(--dark-green)" : "rgba(10,51,35,0.06)",
              color: addType===t ? "var(--beige)" : "var(--muted)",
              border: "1px solid " + (addType===t ? "var(--dark-green)" : "transparent"),
              transition:"all .15s" }}>
            {t==="background" ? "🖼 BG" : "✦ Element"}
          </div>
        ))}
      </div>
      <div style={{ display:"flex", gap:6, marginBottom:8 }}>
        <input value={query} onChange={e=>setQuery(e.target.value)}
          onKeyDown={e=>e.key==="Enter"&&search(query)}
          placeholder="Search photos..."
          style={{ flex:1, padding:"7px 10px", border:"1.5px solid rgba(10,51,35,0.12)",
            borderRadius:8, fontSize:12, outline:"none", background:"#FAFAF2",
            color:"var(--dark-green)" }} />
        <button onClick={()=>search(query)}
          style={{ background:"var(--dark-green)", color:"var(--beige)", border:"none",
            borderRadius:8, padding:"7px 12px", fontSize:11, fontWeight:700,
            cursor:"pointer" }}>
          {loading ? "..." : "Go"}
        </button>
      </div>
      <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginBottom:10 }}>
        {QUICK_SEARCHES.map(s => (
          <div key={s} onClick={()=>search(s)}
            style={{ fontSize:10, padding:"3px 8px", borderRadius:10, cursor:"pointer",
              background:"rgba(131,153,88,0.12)", color:"var(--moss-green)",
              border:"1px solid rgba(131,153,88,0.2)" }}>
            {s}
          </div>
        ))}
      </div>
      {images.length > 0 && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:5 }}>
          {images.map((url,i) => (
            <div key={i} onClick={()=>onSelect(url,addType)}
              style={{ borderRadius:7, overflow:"hidden", cursor:"pointer",
                aspectRatio:"1", border:"2px solid transparent", transition:"all .15s" }}
              onMouseEnter={e=>(e.currentTarget.style.borderColor="var(--dark-green)")}
              onMouseLeave={e=>(e.currentTarget.style.borderColor="transparent")}>
              <img src={url} alt={query}
                style={{ width:"100%", height:"100%", objectFit:"cover" }}
                onError={e=>{(e.target as HTMLImageElement).style.display="none"}} />
            </div>
          ))}
        </div>
      )}
      {images.length===0 && (
        <div style={{ textAlign:"center", padding:"16px 0",
          color:"var(--muted)", fontSize:12 }}>
          Search to find photos for your design
        </div>
      )}
    </div>
  );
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

  async function downloadPNG() {
    const bg = spec?.colors?.background || "#0A3323";
    const textColor = spec?.colors?.text || "#F7F4D5";
    const accent = spec?.colors?.accent || "#839958";
    const isLeft = spec?.layout === "left-aligned";
    const canvas = document.createElement("canvas");
    canvas.width = 1080; canvas.height = 1080;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = bg;
    ctx.fillRect(0,0,1080,1080);
    ctx.beginPath(); ctx.arc(918,-80,420,0,Math.PI*2);
    ctx.fillStyle="rgba(255,255,255,0.06)"; ctx.fill();
    ctx.beginPath(); ctx.arc(-60,810,260,0,Math.PI*2);
    ctx.fillStyle="rgba(255,255,255,0.04)"; ctx.fill();
    const cx = isLeft ? 80 : 540;
    const align = isLeft ? "left" : "center";
    ctx.font="bold 22px Arial";
    const moodT = (spec?.mood||"bold").toUpperCase();
    const mW = ctx.measureText(moodT).width+40;
    const mX = isLeft ? 80 : (1080-mW)/2;
    ctx.fillStyle="rgba(255,255,255,0.12)";
    roundRect(ctx,mX,220,mW,36,18); ctx.fill();
    ctx.fillStyle=textColor; ctx.globalAlpha=0.55;
    ctx.textAlign=align; ctx.fillText(moodT,cx,245);
    ctx.globalAlpha=1;
    ctx.fillStyle=textColor;
    ctx.font="900 78px Arial Black,Arial";
    ctx.textAlign=align;
    wrapText(ctx,spec?.headline||"Your Headline",cx,380,900,94);
    ctx.font="400 30px Arial"; ctx.globalAlpha=0.8;
    wrapText(ctx,spec?.subtext||"",cx,540,860,44);
    ctx.globalAlpha=1;
    const ctaT=(spec?.cta||"Get Started")+" →";
    ctx.font="800 26px Arial";
    const cW=ctx.measureText(ctaT).width+80, cH=68;
    const cX=isLeft?80:(1080-cW)/2;
    ctx.fillStyle=accent;
    roundRect(ctx,cX,680,cW,cH,34); ctx.fill();
    ctx.fillStyle=isLight(accent)?"#111":"#fff";
    ctx.textAlign="center";
    ctx.fillText(ctaT,cX+cW/2,680+44);
    const link=document.createElement("a");
    link.download=`creativis-${theme.replace(/\s/g,"-").toLowerCase()}.png`;
    link.href=canvas.toDataURL("image/png");
    document.body.appendChild(link); link.click();
    document.body.removeChild(link);
  }

  const tabs = [
    {id:"text",label:"Text"},
    {id:"colors",label:"Colors"},
    {id:"layout",label:"Layout"},
    {id:"images",label:"Images"},
  ];

  return (
    <div style={{ width: 290, background: "#fff", borderLeft: "1px solid rgba(10,51,35,0.1)",
      display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>

      <div style={{ padding: "14px 16px",
        borderBottom: "1px solid rgba(10,51,35,0.08)",
        background: "var(--dark-green)" }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: "var(--beige)" }}>
          Edit: {theme}
        </div>
        <div style={{ fontSize: 11, color: "rgba(247,244,213,0.55)", marginTop: 2 }}>
          Changes apply live to preview
        </div>
      </div>

      {/* Live mini preview */}
      <div style={{ padding: "12px 14px",
        borderBottom: "1px solid rgba(10,51,35,0.08)",
        background: "var(--beige)" }}>
        <div style={{ borderRadius: 10, overflow: "hidden",
          background: spec?.colors?.background, padding: "16px", minHeight: 90,
          display: "flex", flexDirection: "column",
          alignItems: spec?.layout==="left-aligned" ? "flex-start" : "center",
          justifyContent: "center",
          textAlign: spec?.layout==="left-aligned" ? "left" : "center",
          position: "relative" }}>
          {spec?.uploadedBackground && (
            <img src={spec.uploadedBackground} alt="" style={{
              position:"absolute",inset:0,width:"100%",
              height:"100%",objectFit:"cover",opacity:0.28}} />
          )}
          <div style={{ position:"relative", zIndex:1 }}>
            <div style={{ fontSize:13, fontWeight:900,
              color:spec?.colors?.text, marginBottom:4, lineHeight:1.2 }}>
              {spec?.headline}
            </div>
            <div style={{ fontSize:10, color:spec?.colors?.text,
              opacity:0.75, marginBottom:8 }}>{spec?.subtext}</div>
            <div style={{ background:spec?.colors?.accent,
              color:isLight(spec?.colors?.accent||"#fff")?"#111":"#fff",
              fontSize:9, fontWeight:800, padding:"4px 10px",
              borderRadius:15, display:"inline-block" }}>
              {spec?.cta} →
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", borderBottom:"1px solid rgba(10,51,35,0.08)",
        background:"#FAFAF2" }}>
        {tabs.map(t => (
          <div key={t.id} onClick={()=>setActiveTab(t.id)} style={{
            flex:1, padding:"10px 3px", textAlign:"center",
            fontSize:10, fontWeight:activeTab===t.id?700:500,
            color:activeTab===t.id?"var(--dark-green)":"var(--muted)",
            borderBottom:"2px solid "+(activeTab===t.id?"var(--dark-green)":"transparent"),
            cursor:"pointer", whiteSpace:"nowrap" }}>
            {t.label}
          </div>
        ))}
      </div>

      <div style={{ flex:1, overflowY:"auto", padding:14 }}>

        {activeTab==="text" && (
          <div>
            {[
              {label:"Headline",key:"headline",value:spec?.headline,multi:false},
              {label:"Subtext",key:"subtext",value:spec?.subtext,multi:true},
              {label:"CTA Button",key:"cta",value:spec?.cta,multi:false},
            ].map(({label,key,value,multi})=>(
              <div key={key} style={{marginBottom:12}}>
                <div style={fl}>{label}</div>
                {multi
                  ? <textarea defaultValue={value||""}
                      onChange={e=>updateSpec(id,{[key]:e.target.value} as any)}
                      rows={2} style={{...inp,resize:"none"}} />
                  : <input defaultValue={value||""}
                      onChange={e=>updateSpec(id,{[key]:e.target.value} as any)}
                      style={inp} />
                }
              </div>
            ))}
            <div style={{marginBottom:12}}>
              <div style={fl}>Heading Font</div>
              <select onChange={e=>updateSpec(id,{fontPairing:{...spec?.fontPairing,heading:e.target.value}})} style={inp}>
                {FONTS.map(f=><option key={f}>{f}</option>)}
              </select>
            </div>
            <div>
              <div style={fl}>Body Font</div>
              <select onChange={e=>updateSpec(id,{fontPairing:{...spec?.fontPairing,body:e.target.value}})} style={inp}>
                {FONTS.map(f=><option key={f}>{f}</option>)}
              </select>
            </div>
          </div>
        )}

        {activeTab==="colors" && (
          <div>
            <div style={{marginBottom:14}}>
              <div style={fl}>Design Colors</div>
              {spec?.colors && Object.entries(spec.colors).map(([k,v])=>(
                <div key={k} style={{display:"flex",alignItems:"center",
                  gap:10,marginBottom:9,padding:"9px 11px",
                  background:"#FAFAF2",borderRadius:9,
                  border:"1px solid rgba(10,51,35,0.08)"}}>
                  <input type="color" defaultValue={v as string}
                    onChange={e=>updateSpec(id,{colors:{...spec.colors,[k]:e.target.value}})}
                    style={{width:30,height:30,border:"none",borderRadius:6,
                      cursor:"pointer",padding:0}} />
                  <div>
                    <div style={{fontSize:11,fontWeight:700,color:"var(--dark-green)",
                      textTransform:"capitalize"}}>{k}</div>
                    <div style={{fontSize:10,color:"var(--muted)",fontFamily:"monospace"}}>
                      {v as string}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={fl}>Quick Palettes</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7}}>
              {COLOR_PRESETS.map(p=>(
                <div key={p.name} onClick={()=>updateSpec(id,{colors:{background:p.bg,text:p.text,accent:p.accent}})}
                  style={{padding:"9px 10px",borderRadius:10,cursor:"pointer",
                    background:p.bg,border:"2px solid transparent",transition:"border .15s"}}
                  onMouseEnter={e=>(e.currentTarget.style.borderColor="var(--moss-green)")}
                  onMouseLeave={e=>(e.currentTarget.style.borderColor="transparent")}>
                  <div style={{fontSize:11,fontWeight:700,color:p.text}}>{p.name}</div>
                  <div style={{display:"flex",gap:3,marginTop:5}}>
                    {[p.bg,p.text,p.accent].map((c,i)=>(
                      <div key={i} style={{width:11,height:11,borderRadius:3,
                        background:c,border:"1px solid rgba(255,255,255,0.3)"}} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab==="layout" && (
          <div>
            <div style={{marginBottom:14}}>
              <div style={fl}>Layout</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
                {LAYOUTS.map(l=>(
                  <div key={l} onClick={()=>updateSpec(id,{layout:l as any})}
                    style={{padding:"10px 6px",borderRadius:9,cursor:"pointer",
                      textAlign:"center",
                      border:"2px solid "+(spec?.layout===l?"var(--dark-green)":"rgba(10,51,35,0.1)"),
                      background:spec?.layout===l?"var(--dark-green)":"#FAFAF2",
                      fontSize:11,fontWeight:spec?.layout===l?700:500,
                      color:spec?.layout===l?"var(--beige)":"var(--muted)"}}>
                    {l}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={fl}>Mood</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
                {MOODS.map(m=>(
                  <div key={m} onClick={()=>updateSpec(id,{mood:m as any})}
                    style={{padding:"5px 11px",borderRadius:20,cursor:"pointer",
                      border:"1.5px solid "+(spec?.mood===m?"var(--dark-green)":"rgba(10,51,35,0.12)"),
                      background:spec?.mood===m?"var(--dark-green)":"transparent",
                      fontSize:11,fontWeight:spec?.mood===m?700:500,
                      color:spec?.mood===m?"var(--beige)":"var(--muted)"}}>
                    {m}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab==="images" && (
          <div>
            <ImageSearchPanel onSelect={(url,type)=>{
              updateSpec(id,{[type==="background"?"uploadedBackground":"uploadedElement"]:url} as any);
            }} />
            <div style={{height:1,background:"rgba(10,51,35,0.08)",margin:"14px 0"}} />
            <div style={fl}>Upload Your Own</div>
            {[
              {label:"🖼 Background",key:"uploadedBackground",pid:`bg-ep-${id}`},
              {label:"✦ Logo",key:"uploadedLogo",pid:`logo-ep-${id}`},
              {label:"📦 Product",key:"uploadedProduct",pid:`prod-ep-${id}`},
            ].map(({label,key,pid})=>(
              <div key={key} style={{marginBottom:10}}>
                <label style={{display:"flex",alignItems:"center",gap:8,padding:"10px",
                  borderRadius:9,border:"2px dashed rgba(131,153,88,0.4)",
                  background:"rgba(131,153,88,0.05)",cursor:"pointer",transition:"border .15s"}}
                  onMouseEnter={e=>(e.currentTarget.style.borderColor="var(--moss-green)")}
                  onMouseLeave={e=>(e.currentTarget.style.borderColor="rgba(131,153,88,0.4)")}>
                  <input type="file" accept="image/*" style={{display:"none"}}
                    onChange={handleUpload(key,pid)} />
                  <span style={{fontSize:12,color:"var(--dark-green)",fontWeight:500}}>
                    {label}
                  </span>
                  <span style={{fontSize:11,color:"var(--moss-green)",
                    fontWeight:700,marginLeft:"auto"}}>Upload</span>
                </label>
                <img id={pid} style={{display:"none",width:"100%",height:52,
                  objectFit:"cover",borderRadius:7,marginTop:5,
                  border:"1px solid rgba(10,51,35,0.1)"}} alt="" />
                {(spec as any)?.[key] && (
                  <button onClick={()=>updateSpec(id,{[key]:null} as any)}
                    style={{marginTop:4,width:"100%",background:"#fff5f5",
                      color:"#cc2222",border:"1px solid #ffcccc",borderRadius:6,
                      padding:"4px",fontSize:11,fontWeight:600,cursor:"pointer"}}>
                    ✕ Remove
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{padding:12,borderTop:"1px solid rgba(10,51,35,0.08)",
        background:"var(--beige)",display:"flex",flexDirection:"column",gap:7}}>
        <button onClick={downloadPNG}
          style={{width:"100%",background:"var(--dark-green)",color:"var(--beige)",
            border:"none",borderRadius:10,padding:"12px",
            fontSize:13,fontWeight:800,cursor:"pointer"}}>
          ↓ Download PNG
        </button>
        <button onClick={()=>{
          const json=JSON.stringify(spec,null,2);
          const blob=new Blob([json],{type:"application/json"});
          const a=document.createElement("a");
          a.href=URL.createObjectURL(blob);
          a.download=`spec-${theme}.json`;
          a.click();
        }} style={{width:"100%",background:"transparent",
          color:"var(--dark-green)",
          border:"1.5px solid rgba(10,51,35,0.2)",
          borderRadius:10,padding:"9px",fontSize:12,fontWeight:700,cursor:"pointer"}}>
          ↓ Export JSON
        </button>
      </div>
    </div>
  );
}

const fl: React.CSSProperties = {
  fontSize:10,fontWeight:700,color:"var(--muted)" as any,
  textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:6,
};
const inp: React.CSSProperties = {
  width:"100%",padding:"8px 10px",
  border:"1.5px solid rgba(10,51,35,0.12)",
  borderRadius:9,fontSize:12,fontFamily:"sans-serif",
  outline:"none",boxSizing:"border-box",
  background:"#FAFAF2",color:"var(--dark-green)" as any,
};
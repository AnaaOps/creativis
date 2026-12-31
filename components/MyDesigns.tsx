"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useDesignStore } from "@/store/designStore";
import type { User } from "@supabase/supabase-js";

type Saved = { id: string; theme: string; spec: any; created_at: string };

export default function MyDesigns() {
  const { variations, selectedId, setVariations, selectVariation } = useDesignStore();
  const [user, setUser] = useState<User | null>(null);
  const [list, setList] = useState<Saved[] | null>(null);
  const [msg, setMsg] = useState("");
  const current = variations.find((v) => v.id === selectedId);

  useEffect(() => {
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_e, s) => {
      setUser(s?.user ?? null);
      setList(null);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  useEffect(() => setMsg(""), [current?.spec]);

  if (!supabase || !user) return null;
  const table = () => supabase!.from("designs");

  async function save() {
    setMsg("Saving…");
    const { error } = await table().insert({ theme: current!.theme, spec: current!.spec });
    setMsg(error ? error.message : "Saved ✓");
  }
  async function show() {
    const { data, error } = await table().select("*").order("created_at", { ascending: false });
    if (error) return setMsg(error.message);
    setList(data);
  }
  async function remove(id: string) {
    const { error } = await table().delete().eq("id", id);
    if (error) return setMsg(error.message);
    setList((l) => l!.filter((d) => d.id !== id));
  }
  function load(d: Saved) {
    setVariations([{ id: d.id, theme: d.theme, spec: d.spec }]);
    selectVariation(d.id);
    setList(null);
  }

  return (
    <>
      {current && <button className="chip" onClick={save}>Save design</button>}
      <button className="chip" onClick={show}>My designs</button>
      {msg && <span role="status">{msg}</span>}
      {list && (
        <div className="overlay" onClick={() => setList(null)}>
          <div className="login saved" onClick={(e) => e.stopPropagation()}>
            <h2>My designs</h2>
            {!list.length && <p>Nothing saved yet.</p>}
            {list.map((d) => (
              <div key={d.id} className="row">
                <button className="link" onClick={() => load(d)}>
                  {d.theme} · {new Date(d.created_at).toLocaleDateString()}
                </button>
                <button className="link" onClick={() => confirm("Delete this design?") && remove(d.id)}>Delete</button>
              </div>
            ))}
            <button className="chip" onClick={() => setList(null)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}

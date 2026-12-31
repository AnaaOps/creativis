"use client";
import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";

export default function AuthBar() {
  const [user, setUser] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [signUp, setSignUp] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setUser(s?.user.email ?? null));
    return () => data.subscription.unsubscribe();
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const creds = { email: String(f.get("email")), password: String(f.get("password")) };
    setMsg("Please wait…");
    const { data, error } = signUp
      ? await supabase!.auth.signUp(creds)
      : await supabase!.auth.signInWithPassword(creds);
    if (error) return setMsg(error.message);
    if (!data.session) return setMsg("Check your email to confirm your account.");
    setMsg("");
    setOpen(false);
  }

  if (!supabase) return null;
  if (user)
    return <button className="chip" title={user} onClick={() => supabase!.auth.signOut()}>Sign out</button>;

  return (
    <>
      <button className="chip" onClick={() => setOpen(true)}>Sign in</button>
      {open && (
        <div className="overlay" onClick={() => setOpen(false)}>
          <form className="login" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
            <h2>{signUp ? "Create your account" : "Sign in"}</h2>
            <input name="email" type="email" placeholder="Email" aria-label="Email" required autoFocus />
            <input name="password" type="password" placeholder="Password" aria-label="Password" minLength={6} required />
            <button className="surprise">{signUp ? "Create account" : "Sign in"}</button>
            <p role="status">{msg}</p>
            <button type="button" className="link" onClick={() => { setSignUp(!signUp); setMsg(""); }}>
              {signUp ? "I already have an account" : "New here? Create an account"}
            </button>
          </form>
        </div>
      )}
    </>
  );
}

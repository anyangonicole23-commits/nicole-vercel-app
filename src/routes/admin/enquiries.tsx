import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { toast } from "sonner";
import { Copy, Mail } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/admin/enquiries")({
  head: () => ({
    meta: [
      { title: "Enquiries — Nicole Creative Studio" },
      { name: "description", content: "Private inbox of contact enquiries with AI-drafted replies." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Enquiries — Nicole Creative Studio" },
      { property: "og:description", content: "Private enquiries inbox." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: EnquiriesPage,
});

type Row = { id: string; name: string; email: string; company: string | null; service: string; details: string; ai_reply: string | null; ai_reply_status: string; created_at: string };

function EnquiriesPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    return () => data.subscription.unsubscribe();
  }, []);
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 pb-24 pt-36">
      <h1 className="font-display text-4xl text-foreground sm:text-5xl">Enquiries</h1>
      {!ready ? null : session ? <Inbox /> : <SignIn />}
    </main>
  );
}

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const go = async (mode: "in" | "up") => {
    setBusy(true);
    const { error } = mode === "in"
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/admin/enquiries` } });
    setBusy(false);
    if (error) toast.error(error.message);
    else if (mode === "up") toast.success("Check your email to confirm your account, then sign in.");
  };
  const onSubmit = (e: FormEvent) => { e.preventDefault(); void go("in"); };
  return (
    <form onSubmit={onSubmit} className="mt-8 max-w-md space-y-4 rounded-3xl border border-border bg-card p-8 shadow-elegant">
      <p className="text-sm text-muted-foreground">Private area for Nicole. Sign in to see enquiries and draft replies.</p>
      <div className="space-y-2"><Label htmlFor="em">Email</Label><Input id="em" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
      <div className="space-y-2"><Label htmlFor="pw">Password</Label><Input id="pw" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} /></div>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" variant="hero" disabled={busy}>Sign in</Button>
        <Button type="button" variant="outline" disabled={busy} onClick={() => void go("up")}>Create account</Button>
      </div>
    </form>
  );
}

function Inbox() {
  const [rows, setRows] = useState<Row[] | null>(null);
  useEffect(() => {
    supabase.from("contact_submissions").select("*").order("created_at", { ascending: false }).limit(100)
      .then(({ data, error }) => { if (error) toast.error("Couldn't load enquiries."); setRows((data as Row[]) ?? []); });
  }, []);
  return (
    <div className="mt-8 space-y-6">
      <div className="flex justify-end"><Button variant="outline" size="sm" onClick={() => supabase.auth.signOut()}>Sign out</Button></div>
      {rows === null ? <p className="text-muted-foreground">Loading…</p> : rows.length === 0 ? (
        <p className="text-muted-foreground">No enquiries yet — or this account doesn't have access.</p>
      ) : rows.map((r) => (
        <article key={r.id} className="grid gap-6 rounded-3xl border border-border bg-card p-6 shadow-elegant lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">{new Date(r.created_at).toLocaleString()}</p>
            <h2 className="mt-1 font-display text-2xl text-foreground">{r.name}{r.company ? ` · ${r.company}` : ""}</h2>
            <p className="text-sm text-primary">{r.email}</p>
            <p className="mt-2 text-sm font-medium text-foreground">{r.service}</p>
            <p className="mt-3 whitespace-pre-wrap text-sm text-muted-foreground">{r.details}</p>
          </div>
          <div className="rounded-2xl bg-secondary/60 p-5">
            <p className="text-xs uppercase tracking-widest text-primary">AI draft reply</p>
            {r.ai_reply ? (
              <>
                <p className="mt-3 whitespace-pre-wrap text-sm text-foreground">{r.ai_reply}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" onClick={() => { void navigator.clipboard.writeText(r.ai_reply ?? ""); toast.success("Copied"); }}><Copy /> Copy</Button>
                  <Button size="sm" variant="hero" asChild>
                    <a href={`mailto:${r.email}?subject=${encodeURIComponent(`Re: ${r.service}`)}&body=${encodeURIComponent(r.ai_reply)}`}><Mail /> Reply by email</a>
                  </Button>
                </div>
              </>
            ) : (
              <p className="mt-3 text-sm text-muted-foreground">{r.ai_reply_status === "failed" ? "The draft couldn't be written for this one." : "Draft is being written…"}</p>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

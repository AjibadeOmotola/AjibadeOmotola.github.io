"use client";

import { ExternalLink, LoaderCircle, LogOut } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { getBrowserSupabase } from "@/lib/supabase/browser";
import { ExperienceManager } from "./ExperienceManager";
import { ProjectsManager } from "./ProjectsManager";
import { btn, ghostBtn, input, label } from "./ui";

const IDLE_MS = 30 * 60 * 1000;
const MAX_FAILS = 5;

const TABS = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
] as const;
type Tab = (typeof TABS)[number]["id"];

export function AdminApp() {
  const [ready, setReady] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [loginErr, setLoginErr] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const fails = useRef(0);

  const [tab, setTab] = useState<Tab>("projects");

  const signOut = useCallback(async (note = "") => {
    await getBrowserSupabase().auth.signOut();
    setSignedIn(false);
    setLoginErr(note);
  }, []);

  // Restore an existing session on first load.
  useEffect(() => {
    getBrowserSupabase()
      .auth.getSession()
      .then(({ data: { session } }) => {
        setSignedIn(!!session);
        setReady(true);
      });
  }, []);

  // Sign out after 30 minutes without activity.
  useEffect(() => {
    if (!signedIn) return;
    let timer = setTimeout(() => signOut("Signed out after 30 minutes of inactivity."), IDLE_MS);
    const bump = () => {
      clearTimeout(timer);
      timer = setTimeout(() => signOut("Signed out after 30 minutes of inactivity."), IDLE_MS);
    };
    const events = ["click", "keydown", "touchstart"] as const;
    events.forEach((e) => document.addEventListener(e, bump));
    return () => {
      clearTimeout(timer);
      events.forEach((e) => document.removeEventListener(e, bump));
    };
  }, [signedIn, signOut]);

  async function onLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (fails.current >= MAX_FAILS) return setLoginErr("Too many attempts. Wait a minute.");
    const form = e.currentTarget;
    const fd = new FormData(form);
    setSigningIn(true);
    const { error } = await getBrowserSupabase().auth.signInWithPassword({
      email: String(fd.get("email") ?? "").trim(),
      password: String(fd.get("password") ?? ""),
    });
    (form.elements.namedItem("password") as HTMLInputElement).value = "";
    setSigningIn(false);
    if (error) {
      fails.current += 1;
      if (fails.current >= MAX_FAILS) setTimeout(() => (fails.current = 0), 60_000);
      return setLoginErr("Sign in failed.");
    }
    fails.current = 0;
    setLoginErr("");
    setSignedIn(true);
  }

  if (!ready) {
    return (
      <main className="flex min-h-dvh items-center justify-center text-muted">
        <LoaderCircle className="size-5 animate-spin" aria-label="Loading" />
      </main>
    );
  }

  if (!signedIn) {
    return (
      <main className="bg-grid flex min-h-dvh items-center justify-center px-5">
        <form onSubmit={onLogin} className="panel w-full max-w-sm p-7">
          <p className="font-mono text-xs text-accent">
            <span className="text-subtle">{"// "}</span>admin
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-fg">Sign in</h1>
          <label className={label} htmlFor="em">
            Email
          </label>
          <input id="em" name="email" type="email" autoComplete="username" required className={input} />
          <label className={label} htmlFor="pw">
            Password
          </label>
          <input
            id="pw"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className={input}
          />
          <button type="submit" disabled={signingIn} className={`${btn} mt-6 w-full justify-center bg-accent text-accent-fg`}>
            {signingIn && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
            Sign in
          </button>
          <p role="alert" className="mt-3 min-h-5 text-sm text-danger">
            {loginErr}
          </p>
        </form>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-5 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-accent">
            <span className="text-subtle">{"// "}</span>admin
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-fg">Site manager</h1>
        </div>
        <div className="flex gap-2">
          <Link href="/" className={ghostBtn}>
            <ExternalLink className="size-4" aria-hidden />
            View site
          </Link>
          <button type="button" onClick={() => signOut()} className={ghostBtn}>
            <LogOut className="size-4" aria-hidden />
            Sign out
          </button>
        </div>
      </div>

      <div role="tablist" aria-label="What to manage" className="mb-6 inline-flex rounded-md border border-border p-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            onClick={() => setTab(t.id)}
            className={`rounded px-4 py-1.5 text-sm font-medium transition-colors ${
              tab === t.id ? "bg-accent text-accent-fg" : "text-muted hover:text-fg"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Both stay mounted so a half-filled form survives switching tabs. */}
      <div role="tabpanel" id="panel-projects" aria-labelledby="tab-projects" hidden={tab !== "projects"}>
        <ProjectsManager />
      </div>
      <div role="tabpanel" id="panel-experience" aria-labelledby="tab-experience" hidden={tab !== "experience"}>
        <ExperienceManager />
      </div>
    </main>
  );
}

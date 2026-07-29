"use client";

import { useEffect, useState } from "react";
import { getSupabase } from "../../lib/supabase-browser";
import { PasswordField } from "./fields";
import GeneralForm from "./GeneralForm";
import HomeForm from "./HomeForm";
import ServicesForm from "./ServicesForm";
import ProcessForm from "./ProcessForm";
import ResourcesForm from "./ResourcesForm";
import AboutForm from "./AboutForm";
import ContactForm from "./ContactForm";

const TABS = [
  { key: "home", label: "Home", Form: HomeForm },
  { key: "services", label: "Services", Form: ServicesForm },
  { key: "process", label: "Process", Form: ProcessForm },
  { key: "resources", label: "Resources", Form: ResourcesForm },
  { key: "about", label: "About", Form: AboutForm },
  { key: "contact", label: "Contact", Form: ContactForm },
  { key: "general", label: "Site-wide", Form: GeneralForm },
];

export default function AdminApp({ initialContent }) {
  const [session, setSession] = useState(undefined);

  useEffect(() => {
    const supabase = getSupabase();
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  if (session === undefined) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--cream)]">
        <p className="text-sm text-[var(--muted)]">Loading...</p>
      </div>
    );
  }

  if (!session) {
    return <LoginScreen />;
  }

  return <Dashboard initialContent={initialContent} />;
}

function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const supabase = getSupabase();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    if (signInError) setError(signInError.message);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[var(--cream)] via-[var(--cream-2)] to-[var(--sage)]/30 px-4 py-8">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-xl border border-[var(--line)] bg-[var(--paper)] p-6 shadow-[0_26px_70px_rgba(20,31,22,0.16)] sm:p-8"
      >
        <div className="mb-1 h-1.5 w-12 rounded-full bg-[var(--gold)]" />
        <div>
          <h1 className="text-lg font-semibold text-[var(--green-2)]">
            Smartstarts admin
          </h1>
          <p className="text-sm text-[var(--muted)]">
            Sign in to edit the Smartstarts website content.
          </p>
        </div>
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-[var(--green)]">Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-[var(--line)] bg-white px-3 py-2 text-sm text-[var(--ink)] focus:border-[var(--gold-2)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/30"
          />
        </label>
        <PasswordField
          label="Password"
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
        />
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-[var(--gold)] px-3 py-2.5 text-sm font-bold text-[var(--green-2)] transition hover:-translate-y-0.5 hover:bg-[var(--gold-2)] disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </div>
  );
}

function Dashboard({ initialContent }) {
  const [activeTab, setActiveTab] = useState(TABS[0].key);
  const [content, setContent] = useState(initialContent);
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const active = TABS.find((t) => t.key === activeTab);
  const ActiveForm = active.Form;

  async function handleSignOut() {
    await getSupabase().auth.signOut();
  }

  async function handleSave() {
    setStatus({ state: "saving", message: "" });
    const supabase = getSupabase();
    const {
      data: { session },
    } = await supabase.auth.getSession();

    const { error } = await supabase
      .from("site_content")
      .upsert(
        { key: activeTab, value: content[activeTab] },
        { onConflict: "key" }
      );

    if (error) {
      setStatus({ state: "error", message: error.message });
      return;
    }

    try {
      await fetch("/api/revalidate", {
        method: "POST",
        headers: { Authorization: `Bearer ${session?.access_token}` },
      });
    } catch {
      // Revalidation is best-effort; the cache still expires on its own.
    }

    setStatus({ state: "saved", message: "Saved" });
    setTimeout(() => setStatus({ state: "idle", message: "" }), 2000);
  }

  return (
    <div className="min-h-screen bg-[var(--cream)]">
      <header className="sticky top-0 z-10 bg-[var(--green-2)] shadow-md">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-base font-semibold text-[var(--paper)]">
              Smartstarts admin
            </h1>
            <p className="text-xs text-[var(--sage)]">
              Edit content, then save. Changes appear on the live site shortly after.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {status.state === "saved" ? (
              <span className="text-sm font-medium text-[var(--gold)]">{status.message}</span>
            ) : null}
            {status.state === "error" ? (
              <span className="text-sm text-red-400">{status.message}</span>
            ) : null}
            <button
              onClick={handleSave}
              disabled={status.state === "saving"}
              className="rounded-full bg-[var(--gold)] px-4 py-2 text-sm font-bold text-[var(--green-2)] transition hover:-translate-y-0.5 hover:bg-[var(--gold-2)] disabled:opacity-50"
            >
              {status.state === "saving" ? "Saving..." : "Save changes"}
            </button>
            <button
              onClick={handleSignOut}
              className="rounded-full border border-[var(--white-line)] px-3 py-2 text-sm text-[var(--paper)] hover:bg-[var(--green-3)]"
            >
              Sign out
            </button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-4 pb-3">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition ${
                tab.key === activeTab
                  ? "bg-[var(--gold)] text-[var(--green-2)]"
                  : "text-[var(--cream-2)] hover:bg-[var(--green-3)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
        <ActiveForm
          value={content[activeTab]}
          onChange={(next) => setContent({ ...content, [activeTab]: next })}
        />
      </main>
    </div>
  );
}

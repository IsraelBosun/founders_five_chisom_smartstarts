"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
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
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const active = TABS.find((t) => t.key === activeTab);
  const ActiveForm = active.Form;

  useEffect(() => {
    if (!sidebarOpen) return;
    function onKeyDown(e) {
      if (e.key === "Escape") setSidebarOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [sidebarOpen]);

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
    <div className="min-h-screen bg-[var(--cream)] md:flex">
      {sidebarOpen ? (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm md:hidden"
          aria-hidden="true"
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 -translate-x-full transform flex-col bg-[var(--green-2)] shadow-2xl transition-transform duration-300 ease-out md:sticky md:top-0 md:z-auto md:h-screen md:w-64 md:translate-x-0 md:shadow-none ${
          sidebarOpen ? "translate-x-0" : ""
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <div>
            <h1 className="text-base font-semibold text-[var(--paper)]">
              Smartstarts admin
            </h1>
            <p className="text-xs text-[var(--sage)]">Content editor</p>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
            className="rounded-md p-1.5 text-[var(--cream-2)] hover:bg-[var(--green-3)] md:hidden"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => {
                setActiveTab(tab.key);
                setSidebarOpen(false);
              }}
              className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                tab.key === activeTab
                  ? "bg-[var(--gold)] text-[var(--green-2)]"
                  : "text-[var(--cream-2)] hover:bg-[var(--green-3)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="border-t border-[var(--white-line)] p-3">
          <button
            onClick={handleSignOut}
            className="w-full rounded-full border border-[var(--white-line)] px-3 py-2 text-sm text-[var(--paper)] hover:bg-[var(--green-3)]"
          >
            Sign out
          </button>
        </div>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col md:min-w-0">
        <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--paper)]/95 px-4 py-3 backdrop-blur sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="shrink-0 rounded-md p-2 text-[var(--green)] hover:bg-[var(--cream)] md:hidden"
            >
              <Menu size={20} />
            </button>
            <div className="min-w-0">
              <h2 className="truncate text-sm font-semibold text-[var(--green-2)]">
                {active.label}
              </h2>
              <p className="hidden truncate text-xs text-[var(--muted)] sm:block">
                Edit content, then save. Changes appear on the live site shortly after.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {status.state === "saved" ? (
              <span className="text-sm font-medium text-[var(--gold-2)]">{status.message}</span>
            ) : null}
            {status.state === "error" ? (
              <span className="text-sm text-red-600">{status.message}</span>
            ) : null}
            <button
              onClick={handleSave}
              disabled={status.state === "saving"}
              className="rounded-full bg-[var(--gold)] px-4 py-2 text-sm font-bold text-[var(--green-2)] transition hover:-translate-y-0.5 hover:bg-[var(--gold-2)] disabled:opacity-50"
            >
              {status.state === "saving" ? "Saving..." : "Save changes"}
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
          <ActiveForm
            value={content[activeTab]}
            onChange={(next) => setContent({ ...content, [activeTab]: next })}
          />
        </main>
      </div>
    </div>
  );
}

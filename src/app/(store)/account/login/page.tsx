"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Leaf, LockKeyhole, Mail, Phone, UserRound } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const configured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function CustomerLoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!configured) return;
    const supabase = createClient();
    void supabase.auth.getUser().then(({ data }) => {
      if (data.user) router.replace("/account");
    });
  }, [router]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");
    if (mode === "signup" && phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid mobile number.");
      return;
    }
    if (!configured) return;

    setBusy(true);
    try {
      const supabase = createClient();
      if (mode === "signup") {
        const { data, error: authError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/account`,
            data: { full_name: name.trim(), phone: phone.trim(), gender },
          },
        });
        if (authError) throw authError;
        if (data.session) {
          router.replace("/account");
          router.refresh();
        } else {
          setMessage("Account created. Check your email to confirm your address, then sign in.");
          setMode("login");
        }
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
        if (authError) throw authError;
        router.replace("/account");
        router.refresh();
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We couldn’t complete that request. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-28" style={{ background: "var(--color-cream)" }}>
      <div className="w-full max-w-md">
        <Link href="/shop" className="inline-flex items-center gap-2 text-sm mb-6" style={{ color: "var(--color-mid-text)" }}>
          <ArrowLeft className="w-4 h-4" /> Back to shop
        </Link>
        <div className="card p-7 sm:p-9">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-full flex items-center justify-center" style={{ background: "var(--color-brand-red)" }}>
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest" style={{ color: "var(--color-leaf-green)" }}>ANNGIE</p>
              <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--color-dark-text)" }}>
                {mode === "login" ? "Welcome back" : "Create your account"}
              </h1>
            </div>
          </div>
          <p className="text-sm mb-6" style={{ color: "var(--color-mid-text)" }}>
            Sign in to your shopper account. You can still browse and check out as a guest.
          </p>

          {!configured && (
            <div role="status" className="rounded-xl p-4 mb-6 text-sm" style={{ background: "#fff7ed", color: "#9a3412" }}>
              Customer sign-in needs Supabase configuration. Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to <code>.env.local</code>, then restart the app.
            </div>
          )}
          {message && <p role="status" className="rounded-lg p-3 mb-4 text-sm" style={{ background: "#f0fdf4", color: "#166534" }}>{message}</p>}
          {error && <p role="alert" className="rounded-lg p-3 mb-4 text-sm" style={{ background: "#fef2f2", color: "#b91c1c" }}>{error}</p>}

          <form onSubmit={submit} className="space-y-4">
            {mode === "signup" && (
              <>
                <label className="block">
                  <span className="label">Full name</span>
                  <span className="relative block"><UserRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--color-light-text)" }} />
                    <input className="input pl-10" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required maxLength={80} placeholder="Full name" />
                  </span>
                </label>
                <label className="block">
                  <span className="label">Mobile number</span>
                  <span className="relative block"><Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--color-light-text)" }} />
                    <input className="input pl-10" type="tel" autoComplete="tel" inputMode="tel" pattern="[0-9()+ -]{10,18}" value={phone} onChange={(event) => setPhone(event.target.value)} required minLength={10} maxLength={18} placeholder="Mobile number" />
                  </span>
                </label>
                <label className="block">
                  <span className="label">Gender</span>
                  <select className="input" value={gender} onChange={(event) => setGender(event.target.value)} required>
                    <option value="" disabled>Select an option</option>
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                    <option value="non-binary">Non-binary</option>
                    <option value="prefer-not-to-say">Prefer not to say</option>
                  </select>
                </label>
              </>
            )}
            <label className="block">
              <span className="label">Email address</span>
              <span className="relative block"><Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--color-light-text)" }} />
                <input className="input pl-10" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required placeholder="you@example.com" />
              </span>
            </label>
            <label className="block">
              <span className="label">Password</span>
              <span className="relative block"><LockKeyhole className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--color-light-text)" }} />
                <input className="input pl-10" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} placeholder="At least 8 characters" />
              </span>
            </label>
            <button type="submit" disabled={busy || !configured} className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed">
              {busy ? "Please wait…" : mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>

          <p className="text-center text-sm mt-6" style={{ color: "var(--color-mid-text)" }}>
            {mode === "login" ? "New to ANNGIE?" : "Already have an account?"}{" "}
            <button type="button" onClick={() => { setError(""); setMessage(""); setMode(mode === "login" ? "signup" : "login"); }} className="font-semibold" style={{ color: "var(--color-brand-red)" }}>
              {mode === "login" ? "Create an account" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}

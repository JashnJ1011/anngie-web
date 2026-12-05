"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Package, UserRound } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const configured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function CustomerAccountPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!configured) {
      setLoading(false);
      return;
    }
    const supabase = createClient();
    void supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        router.replace("/account/login");
        return;
      }
      setEmail(data.user.email ?? "");
      setName(data.user.user_metadata?.full_name ?? "");
      setPhone(data.user.user_metadata?.phone ?? "");
      setGender(data.user.user_metadata?.gender ?? "");
      setLoading(false);
    });
  }, [router]);

  const signOut = async () => {
    await createClient().auth.signOut();
    router.replace("/account/login");
    router.refresh();
  };

  if (loading) return <section className="container-custom py-32 text-center">Loading your account…</section>;

  return (
    <section className="container-custom py-28 min-h-[65vh]">
      <div className="max-w-2xl mx-auto">
        <p className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--color-leaf-green)" }}>Shopper account</p>
        <h1 className="text-3xl font-bold mb-8" style={{ fontFamily: "var(--font-serif)", color: "var(--color-dark-text)" }}>Your ANNGIE account</h1>
        {!configured ? (
          <div className="card p-6">
            <p className="mb-4">Customer accounts are not configured yet. You can continue shopping and check out as a guest.</p>
            <Link href="/shop" className="btn-primary">Browse products</Link>
          </div>
        ) : email ? (
          <div className="card p-6 sm:p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "rgba(244,46,53,.08)", color: "var(--color-brand-red)" }}><UserRound className="w-6 h-6" /></div>
              <div><p className="font-semibold">{name || "ANNGIE customer"}</p><p className="text-sm" style={{ color: "var(--color-mid-text)" }}>{email}</p>{phone && <p className="text-sm" style={{ color: "var(--color-mid-text)" }}>{phone}</p>}{gender && <p className="text-xs capitalize" style={{ color: "var(--color-light-text)" }}>{gender.replace(/-/g, " ")}</p>}</div>
            </div>
            <div className="border-t pt-5 mb-6" style={{ borderColor: "var(--color-border)" }}>
              <p className="text-sm mb-4" style={{ color: "var(--color-mid-text)" }}>Order history isn’t available here yet. For help with an order, contact ANNGIE directly.</p>
              <Link href="/shop" className="inline-flex items-center gap-2 font-semibold" style={{ color: "var(--color-brand-red)" }}><Package className="w-4 h-4" /> Continue shopping</Link>
            </div>
            <button type="button" onClick={signOut} className="btn-secondary inline-flex items-center gap-2"><LogOut className="w-4 h-4" /> Sign out</button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

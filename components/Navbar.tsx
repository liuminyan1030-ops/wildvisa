/*
  Student Name: Minyan Liu
  Date: December 2, 2026

  Program: Site header for WildVista.
  This is a client component because it reads the Auth session. Guests
  see Animals, Sign in, and Sign up. After login the header shows the
  user's email and a Sign out button. Admins see Add Animals instead of
  Animals; that link opens AnimalForm. The logo always returns to the list.

  Input: the Auth session from supabase.auth, plus a row in admins.
  Processing: getSession and onAuthStateChange set the email. The admins
  table decides whether the Add Animals link is shown. Sign out clears
  the session and returns to /.
  Output: the header at the top of every page.
*/

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function Navbar() {
  const [email, setEmail] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (!supabase) {
      return;
    }

    async function readAccess() {
      if (!supabase) {
        return;
      }
      const { data } = await supabase.auth.getSession();
      const user = data.session?.user;
      setEmail(user?.email ?? null);
      if (!user?.id) {
        setIsAdmin(false);
        return;
      }
      const { data: adminRows } = await supabase
        .from("admins")
        .select("user_id")
        .eq("user_id", user.id);
      setIsAdmin(Boolean(adminRows && adminRows.length > 0));
    }

    void readAccess();

    const { data } = supabase.auth.onAuthStateChange(() => {
      void readAccess();
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  function goToList() {
    if (window.location.hash) {
      window.history.pushState(null, "", "/");
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
  }

  async function handleSignOut() {
    if (!supabase) {
      return;
    }
    await supabase.auth.signOut();
    window.location.href = "/";
  }

  return (
    <header className="bg-emerald-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="font-bold tracking-wide flex items-center gap-2"
          onClick={goToList}
        >
          <img src="/images/logo.jpg" alt="" className="h-8 w-8 rounded-full" />
          WildVista
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          {isAdmin ? (
            <Link href="/#add">Add Animals</Link>
          ) : (
            <Link href="/">Animals</Link>
          )}
          {email ? (
            <>
              <span className="max-w-48 truncate text-emerald-100">{email}</span>
              <button
                type="button"
                className="rounded border border-emerald-100 px-3 py-1 text-red-200 hover:bg-emerald-800"
                onClick={handleSignOut}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link href="/login">Sign in</Link>
              <Link href="/register">Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

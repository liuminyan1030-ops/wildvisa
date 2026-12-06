/*
  Student Name: Minyan Liu
  Date: December 6, 2026

  Program: Admin staff page for add / edit / remove.
  The page first checks Auth, then the admins table. Regular users see a
  reminder and a login link. Only an admin sees AnimalPortal, which already
  shows AnimalForm and Edit / Remove on each card. RLS in Postgres is the
  real lock; hiding the form is only the UI.

  Input: session and admins row.
  Processing: getSession, then select from admins.
  Output: the same list and form as the home page, or a blocked message.
*/

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AnimalPortal from "@/components/AnimalPortal";
import { supabase } from "@/lib/supabase";

export default function StaffPage() {
  const [accessChecked, setAccessChecked] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setAccessChecked(true);
      return;
    }

    supabase.auth.getSession().then(async ({ data }) => {
      if (!supabase) {
        return;
      }
      const userId = data.session?.user.id;
      if (!userId) {
        setIsAdmin(false);
        setAccessChecked(true);
        return;
      }

      const { data: adminRows } = await supabase
        .from("admins")
        .select("user_id")
        .eq("user_id", userId);
      setIsAdmin(Boolean(adminRows && adminRows.length > 0));
      setAccessChecked(true);
    });
  }, []);

  if (!supabase) {
    return (
      <main className="flex-1 max-w-5xl mx-auto w-full p-6">
        <p className="rounded border border-amber-300 bg-amber-50 p-4 text-sm">
          Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to .env.local.
        </p>
      </main>
    );
  }

  if (!accessChecked) {
    return (
      <main className="flex-1 p-6">
        <p>Checking login...</p>
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="flex-1 max-w-5xl mx-auto w-full p-6">
        <p>Admin only. Regular users can browse, but cannot change animals.</p>
        <Link className="mt-2 inline-block text-emerald-800 underline" href="/login">
          Go to sign in
        </Link>
      </main>
    );
  }

  return (
    <main className="flex-1 max-w-5xl mx-auto w-full space-y-6 p-6">
      <h1 className="text-2xl font-bold">Staff page</h1>
      <AnimalPortal />
    </main>
  );
}

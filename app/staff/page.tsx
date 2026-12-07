/*
  Student Name: Minyan Liu
  Date: December 6, 2026

  Program: Admin add-animal page.
  The page first checks Auth, then the admins table. Regular users see a
  reminder and a login link. Only an admin sees AnimalForm. RLS in
  Postgres is the real lock; hiding the form is only the UI.

  Input: session, admins row, and form fields from AnimalForm.
  Processing: getSession, select from admins, then insert one row.
  Output: AnimalForm, or a blocked message.
*/

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AnimalForm from "@/components/AnimalForm";
import { supabase } from "@/lib/supabase";
import type { Animal } from "@/lib/types";
import { toRowPayload } from "@/lib/animalRow";

export default function StaffPage() {
  const [accessChecked, setAccessChecked] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [error, setError] = useState("");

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

  async function handleSubmit(animal: Omit<Animal, "id">) {
    if (!supabase) {
      setError("Add Supabase keys to .env.local first.");
      return false;
    }
    if (!animal.name || !animal.species || !animal.habitat) {
      setError("Name, species, and habitat are required.");
      return false;
    }

    const { error: insertError } = await supabase
      .from("animals")
      .insert(toRowPayload(animal));
    if (insertError) {
      setError(insertError.message);
      return false;
    }

    window.location.href = "/";
    return true;
  }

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
    <main className="flex-1 max-w-5xl mx-auto w-full p-6">
      <AnimalForm
        editingAnimal={null}
        error={error}
        onSubmit={handleSubmit}
        onCancel={() => {
          window.location.href = "/";
        }}
      />
    </main>
  );
}

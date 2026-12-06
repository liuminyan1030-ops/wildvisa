/*
  Student Name: Minyan Liu
  Date: December 6, 2026

  Program: Admin staff page for add / edit / remove.
  The page first checks Auth, then the admins table. Regular users see a
  reminder and a login link. Only an admin can insert, update, or delete
  a row. RLS in Postgres is the real lock; hiding the form is only the UI.
  AnimalForm collects the fields. This parent writes to public.animals.

  Input: session, admins row, and form fields from AnimalForm.
  Processing: getSession, select from admins, then insert/update/delete.
  Output: the staff form and a list of edit/remove actions, or a blocked message.
*/

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AnimalForm from "@/components/AnimalForm";
import { supabase } from "@/lib/supabase";
import type { Animal } from "@/lib/types";
import { toAnimal, toRowPayload, type AnimalRow } from "@/lib/animalRow";

export default function StaffPage() {
  const [accessChecked, setAccessChecked] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [editing, setEditing] = useState<Animal | null>(null);
  const [error, setError] = useState("");

  async function loadAnimals() {
    if (!supabase) {
      return;
    }
    const { data } = await supabase
      .from("animals")
      .select("id, name, species, habitat, diet, description, image_url")
      .order("id");
    setAnimals((data ?? []).map((row) => toAnimal(row as AnimalRow)));
  }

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
      const admin = Boolean(adminRows && adminRows.length > 0);
      setIsAdmin(admin);
      setAccessChecked(true);
      if (admin) {
        await loadAnimals();
      }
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

    const payload = toRowPayload(animal);
    if (editing) {
      const { error: updateError } = await supabase
        .from("animals")
        .update(payload)
        .eq("id", editing.id);
      if (updateError) {
        setError(updateError.message);
        return false;
      }
    } else {
      const { error: insertError } = await supabase.from("animals").insert(payload);
      if (insertError) {
        setError(insertError.message);
        return false;
      }
    }

    setError("");
    setEditing(null);
    await loadAnimals();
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
    <main className="flex-1 max-w-5xl mx-auto w-full space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Staff page</h1>
        <Link href="/" className="text-sm text-emerald-800 underline">
          Back to animals
        </Link>
      </div>
      <AnimalForm
        editingAnimal={editing}
        error={error}
        onSubmit={handleSubmit}
        onCancel={() => {
          setEditing(null);
          setError("");
        }}
      />
      <ul className="space-y-2">
        {animals.map((animal) => (
          <li
            key={animal.id}
            className="flex items-center justify-between rounded border bg-white p-3"
          >
            <span>
              {animal.name} — {animal.habitat}
            </span>
            <span className="flex gap-2">
              <button
                type="button"
                className="text-sm underline"
                onClick={() => setEditing(animal)}
              >
                Edit
              </button>
              <button
                type="button"
                className="text-sm text-red-700 underline"
                onClick={async () => {
                  if (!supabase) {
                    return;
                  }
                  const ok = window.confirm(`Delete "${animal.name}"?`);
                  if (!ok) {
                    return;
                  }
                  const { error: deleteError } = await supabase
                    .from("animals")
                    .delete()
                    .eq("id", animal.id);
                  if (deleteError) {
                    setError(deleteError.message);
                    return;
                  }
                  if (editing?.id === animal.id) {
                    setEditing(null);
                  }
                  await loadAnimals();
                }}
              >
                Remove
              </button>
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}

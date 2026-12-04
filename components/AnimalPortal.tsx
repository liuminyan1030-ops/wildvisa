/*
  Student Name: Minyan Liu
  Date: December 3, 2026

  Program: Parent for the WildVista animals list page.
  This client component loads every animal from the public.animals table
  and filters by name and habitat in the browser. Guests and regular
  users only browse. If the signed-in user has a row in admins, a Staff
  page link is shown. Child components receive data and callbacks; 

  Input: none from page.tsx. Rows come from Supabase. The auth session
  comes from supabase.auth.
  Processing: select loads the list. getSession plus the admins table set
  isAdmin. .filter() runs in the browser on each keystroke.
  Output: error text, an admin or regular-user bar, SearchBox, and AnimalList.
*/

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { toAnimal, type AnimalRow } from "@/lib/animalRow";
import type { Animal } from "@/lib/types";
import SearchBox from "./SearchBox";
import AnimalList from "./AnimalList";

export default function AnimalPortal() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [name, setName] = useState("");
  const [habitat, setHabitat] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loadError, setLoadError] = useState("");

  async function loadAnimals() {
    if (!supabase) {
      return;
    }
    const { data, error } = await supabase
      .from("animals")
      .select("id, name, species, habitat, diet, description, image_url")
      .order("id");
    if (error) {
      setLoadError(error.message);
      return;
    }
    setLoadError("");
    setAnimals((data ?? []).map((row) => toAnimal(row as AnimalRow)));
  }

  useEffect(() => {
    if (!supabase) {
      return;
    }

    loadAnimals();

    async function readAccess() {
      if (!supabase) {
        return;
      }
      const { data } = await supabase.auth.getSession();
      const userId = data.session?.user.id;
      setLoggedIn(Boolean(userId));
      if (!userId) {
        setIsAdmin(false);
        return;
      }
      const { data: adminRows } = await supabase
        .from("admins")
        .select("user_id")
        .eq("user_id", userId);
      setIsAdmin(Boolean(adminRows && adminRows.length > 0));
    }

    readAccess();

    const { data } = supabase.auth.onAuthStateChange(() => {
      void readAccess();
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  const filtered = animals.filter((animal) => {
    const nameOk = animal.name.toLowerCase().includes(name.toLowerCase());
    const habitatOk = habitat === "" || animal.habitat === habitat;
    return nameOk && habitatOk;
  });

  if (!supabase) {
    return (
      <p className="rounded border border-amber-300 bg-amber-50 p-4 text-sm">
        Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to .env.local.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {loadError && (
        <p className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-800">
          Could not load animals from Supabase: {loadError}
        </p>
      )}

      {isAdmin && (
        <div className="flex items-center justify-between rounded-xl border bg-white p-4">
          <p>Admin can add, edit, and delete animals.</p>
          <Link href="/staff" className="rounded bg-emerald-800 px-3 py-1 text-sm text-white">
            Staff page
          </Link>
        </div>
      )}

      {loggedIn && !isAdmin && (
        <p className="rounded-xl border bg-white p-4 text-sm">
          You are logged in as a regular user. You can browse the animals.
        </p>
      )}

      <SearchBox
        name={name}
        habitat={habitat}
        onNameChange={setName}
        onHabitatChange={setHabitat}
      />
      <p className="text-sm text-stone-500">{filtered.length} animals</p>
      <AnimalList animals={filtered} />
    </div>
  );
}

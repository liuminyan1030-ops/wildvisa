/*
  Student Name: Minyan Liu
  Date: December 3, 2026

  Program: Parent for the WildVista animals list page.
  This client component loads every animal from the public.animals table
  and filters by name and habitat in the browser. Guests and regular
  users only browse. Admins land on the same list, with Edit and Remove
  on each card. Add Animals in the navbar opens /#add, which shows only
  AnimalForm. Edit also opens that form. Child components receive data
  and callbacks; this parent writes rows.

  Input: none from page.tsx. Rows come from Supabase. The auth session
  comes from supabase.auth. AnimalForm sends the six fields on submit.
  Processing: select loads the list. getSession plus the admins table set
  isAdmin. .filter() runs in the browser on each keystroke. Insert,
  update, and delete run only after the admins check.
  Output: the list for everyone, or AnimalForm when an admin is adding
  or editing.
*/

"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { toAnimal, toRowPayload, type AnimalRow } from "@/lib/animalRow";
import type { Animal } from "@/lib/types";
import AnimalForm from "./AnimalForm";
import SearchBox from "./SearchBox";
import AnimalList from "./AnimalList";

export default function AnimalPortal() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [name, setName] = useState("");
  const [habitat, setHabitat] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [editing, setEditing] = useState<Animal | null>(null);
  const [formError, setFormError] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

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

    function readHash() {
      setShowAddForm(window.location.hash === "#add");
    }
    readHash();
    window.addEventListener("hashchange", readHash);

    return () => {
      data.subscription.unsubscribe();
      window.removeEventListener("hashchange", readHash);
    };
  }, []);

  async function handleSubmit(animal: Omit<Animal, "id">) {
    if (!supabase) {
      setFormError("Add Supabase keys to .env.local first.");
      return false;
    }
    if (!animal.name || !animal.species || !animal.habitat) {
      setFormError("Name, species, and habitat are required.");
      return false;
    }

    const payload = toRowPayload(animal);
    if (editing) {
      const { error } = await supabase
        .from("animals")
        .update(payload)
        .eq("id", editing.id);
      if (error) {
        setFormError(error.message);
        return false;
      }
    } else {
      const { error } = await supabase.from("animals").insert(payload);
      if (error) {
        setFormError(error.message);
        return false;
      }
    }

    setFormError("");
    setEditing(null);
    await loadAnimals();
    goToList();
    return true;
  }

  function goToList() {
    setEditing(null);
    setFormError("");
    if (window.location.hash) {
      window.history.pushState(null, "", "/");
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
  }

  async function handleRemove(animal: Animal) {
    if (!supabase) {
      return;
    }
    const ok = window.confirm(`Delete "${animal.name}"?`);
    if (!ok) {
      return;
    }
    const { error } = await supabase.from("animals").delete().eq("id", animal.id);
    if (error) {
      setFormError(error.message);
      return;
    }
    if (editing?.id === animal.id) {
      setEditing(null);
    }
    setFormError("");
    await loadAnimals();
  }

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

      {isAdmin && (showAddForm || editing) ? (
        <div id="animal-form">
          <AnimalForm
            editingAnimal={editing}
            error={formError}
            onSubmit={handleSubmit}
            onCancel={goToList}
          />
        </div>
      ) : (
        <>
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
          <AnimalList
            animals={filtered}
            onEdit={
              isAdmin
                ? (animal) => {
                    setEditing(animal);
                    setFormError("");
                  }
                : undefined
            }
            onRemove={isAdmin ? handleRemove : undefined}
          />
        </>
      )}
    </div>
  );
}

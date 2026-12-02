/*
  Student Name: Minyan Liu
  Date: December 2, 2026

  Program: Convert between a Supabase animals row and the page Animal type.
  The table column is image_url. The React pages use imageUrl.
  toAnimal maps a selected row onto the page type. toRowPayload builds the
  object used for insert and update. The id is left out of the payload
  because Postgres creates it. 

  Input: an AnimalRow from select, or an Animal object from AnimalForm
  without id.
  Processing: copy name, species, habitat, diet, and description, and
  rename image_url / imageUrl.
  Output: an Animal object for state, or a payload for insert/update.
*/

import type { Animal } from "@/lib/types";

// PART 1 — one row as stored in public.animals 
export type AnimalRow = {
  id: number;
  name: string;
  species: string;
  habitat: string;
  diet: string;
  description: string;
  image_url: string;
};

// PART 2 — database row -> page object
// Used after select, so the list and details pages can show imageUrl.
export function toAnimal(row: AnimalRow): Animal {
  return {
    id: row.id,
    name: row.name,
    species: row.species,
    habitat: row.habitat,
    diet: row.diet,
    description: row.description,
    imageUrl: row.image_url,
  };
}

// PART 3 — form values -> insert/update payload
// Omit<Animal, "id"> means: the same fields as Animal, except id.
// Add does not send id. Edit sends id separately in .eq("id", ...).
export function toRowPayload(animal: Omit<Animal, "id">) {
  return {
    name: animal.name,
    species: animal.species,
    habitat: animal.habitat,
    diet: animal.diet,
    description: animal.description,
    image_url: animal.imageUrl,
  };
}

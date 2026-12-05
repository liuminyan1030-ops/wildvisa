/*
 * Name: Hoang Yen Nguyen
 * Date: December 3, 2026
 * Program: Animal details page for the WildVista animal directory
 * Description: This client page shows everything about one animal. It
 * reads the id from the URL (/animals/[id]) and loads that single row
 * from the Supabase animals table. toAnimal converts image_url into
 * imageUrl. The page shows the photo, name, species, habitat, diet and
 * description, plus a link back to the list. While loading, or if the
 * animal does not exist or the load fails, it shows a short message.
 */
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { toAnimal, type AnimalRow } from "@/lib/animalRow";
import type { Animal } from "@/lib/types";

export default function AnimalDetailsPage() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);

  const [animal, setAnimal] = useState<Animal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // PART 1 — load one animal by id
  useEffect(() => {
    async function loadAnimal() {
      if (!supabase) {
        setError("Add the Supabase keys to .env.local.");
        setLoading(false);
        return;
      }

      const { data, error: loadError } = await supabase
        .from("animals")
        .select("id, name, species, habitat, diet, description, image_url")
        .eq("id", id)
        .maybeSingle();

      if (loadError) {
        setError(loadError.message);
      } else if (data) {
        setAnimal(toAnimal(data as AnimalRow));
      }
      setLoading(false);
    }

    loadAnimal();
  }, [id]);

  // PART 2 — loading, error, and not found messages
  if (loading) {
    return <p className="p-6">Loading...</p>;
  }
  if (error) {
    return <p className="p-6 text-red-700">Could not load this animal: {error}</p>;
  }
  if (!animal) {
    return (
      <div className="p-6">
        <p>Animal not found.</p>
        <Link href="/" className="text-emerald-800 underline">
          Back to all animals
        </Link>
      </div>
    );
  }

  // PART 3 — show the animal details
  return (
    <div className="mx-auto max-w-3xl space-y-4 p-6">
      <Link href="/" className="text-emerald-800 underline">
        Back to all animals
      </Link>

      {animal.imageUrl && (
        <Image
          src={animal.imageUrl}
          alt={animal.name}
          width={800}
          height={500}
          className="h-auto w-full rounded-lg object-cover"
        />
      )}

      <h1 className="text-3xl font-bold">{animal.name}</h1>
      <p><span className="font-semibold">Species:</span> {animal.species}</p>
      <p><span className="font-semibold">Habitat:</span> {animal.habitat}</p>
      <p><span className="font-semibold">Diet:</span> {animal.diet}</p>
      <p className="text-stone-700">{animal.description}</p>
    </div>
  );
}
/*
 * Name: Hoang Yen Nguyen
 * Date: December 3, 2026
 * Program: AnimalCard component for the WildVista animal directory
 * Description: This component shows one animal as a card. It receives an
 * Animal object (id, name, species, habitat, diet, description, imageUrl)
 * from AnimalList as its only required input. It displays the photo, name,
 * species and habitat, and the photo and text link to /animals/[id]. If the
 * animal has no image path, a plain placeholder box is shown instead. It
 * does not talk to Supabase. Optional onEdit and onRemove come from the
 * parent when the signed-in user is an admin.
 */
"use client";

import Image from "next/image";
import Link from "next/link";
import type { Animal } from "@/lib/types";

type AnimalCardProps = {
  animal: Animal;
  onEdit?: (animal: Animal) => void;
  onRemove?: (animal: Animal) => void;
};

export default function AnimalCard({ animal, onEdit, onRemove }: AnimalCardProps) {
  return (
    <article className="overflow-hidden rounded-lg border border-stone-300 bg-white shadow-sm hover:shadow-md">
      <Link href={`/animals/${animal.id}`} className="block">
        {animal.imageUrl ? (
          <Image
            src={animal.imageUrl}
            alt={animal.name}
            width={400}
            height={250}
            className="h-48 w-full object-cover"
          />
        ) : (
          <div className="flex h-48 w-full items-center justify-center bg-stone-200 text-sm text-stone-500">
            No photo
          </div>
        )}

        <div className="p-4">
          <h3 className="text-lg font-bold">{animal.name}</h3>
          <p className="text-sm text-stone-600">Species: {animal.species}</p>
          <p className="text-sm text-stone-600">Habitat: {animal.habitat}</p>
        </div>
      </Link>
      {onEdit || onRemove ? (
        <div className="flex justify-between gap-6 border-t border-stone-200 px-4 py-3">
          {onRemove ? (
            <button
              type="button"
              className="rounded bg-red-700 px-4 py-2 text-sm text-white"
              onClick={() => onRemove(animal)}
            >
              Remove
            </button>
          ) : null}
          {onEdit ? (
            <button
              type="button"
              className="rounded bg-emerald-800 px-4 py-2 text-sm text-white"
              onClick={() => onEdit(animal)}
            >
              Edit
            </button>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

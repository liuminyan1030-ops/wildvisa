/*
 * Name: Hoang Yen Nguyen
 * Date: December 3, 2026
 * Program: AnimalCard component for the WildVista animal directory
 * Description: This component shows one animal as a card. It receives an
 * Animal object (id, name, species, habitat, diet, description, imageUrl)
 * from AnimalList as its only input. It displays the photo, name, species
 * and habitat, and the whole card is a link to the details page at
 * /animals/[id]. If the animal has no image path, a plain placeholder box
 * is shown instead. It does not talk to Supabase.
 */
"use client";

import Image from "next/image";
import Link from "next/link";
import type { Animal } from "@/lib/types";

type AnimalCardProps = {
  animal: Animal;
};

export default function AnimalCard({ animal }: AnimalCardProps) {
  return (
    <Link
      href={`/animals/${animal.id}`}
      className="block overflow-hidden rounded-lg border border-stone-300 bg-white shadow-sm hover:shadow-md"
    >
      {/* Photo (or placeholder when there is no image path) */}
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

      {/* Animal summary */}
      <div className="p-4">
        <h3 className="text-lg font-bold">{animal.name}</h3>
        <p className="text-sm text-stone-600">Species: {animal.species}</p>
        <p className="text-sm text-stone-600">Habitat: {animal.habitat}</p>
      </div>
    </Link>
  );
}
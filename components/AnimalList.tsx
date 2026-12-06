/*
 * Name: Hoang Yen Nguyen
 * Date: December 3, 2026
 * Program: AnimalList component for the WildVista animal directory
 * Description: This component receives the already filtered array of
 * Animal objects from AnimalPortal. If the array is empty, it shows a
 * message telling the visitor that no animals match. Otherwise it loops
 * through the array and renders one AnimalCard per animal in a responsive
 * grid. It does not fetch from Supabase and does not filter the data.
 * Optional onEdit and onRemove are passed through to each card.
 */
"use client";

import type { Animal } from "@/lib/types";
import AnimalCard from "./AnimalCard";

type AnimalListProps = {
  animals: Animal[];
  onEdit?: (animal: Animal) => void;
  onRemove?: (animal: Animal) => void;
};

export default function AnimalList({ animals, onEdit, onRemove }: AnimalListProps) {
  if (animals.length === 0) {
    return <p className="text-stone-500">No animals found.</p>;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {animals.map((animal) => (
        <AnimalCard
          key={animal.id}
          animal={animal}
          onEdit={onEdit}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
}

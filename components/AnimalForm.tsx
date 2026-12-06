/*
  Student Name: Iris
  Date: December 6, 2026
 
  Program: Add / edit form for the staff page.
  This child collects name, species, habitat, diet, description, and
  imageUrl. It does not call Supabase. React Hook Form and Zod check the
  fields. Habitat options match SearchBox. The parent writes the row.
 
  Input: editingAnimal, error, onSubmit, optional onCancel.
  Processing: zodResolver(animalSchema), then send the six fields up.
  Output: the add/edit form UI.
*/
 
"use client";
 
import { useEffect } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Animal } from "@/lib/types";
import { animalSchema, type AnimalFormInput } from "@/lib/animalSchema";
 
type AnimalFormProps = {
  editingAnimal: Animal | null;
  error: string;
  onSubmit: (animal: Omit<Animal, "id">) => void | Promise<boolean | void>;
  onCancel?: () => void;
};
 
export default function AnimalForm({
  editingAnimal,
  error,
  onSubmit,
  onCancel,
}: AnimalFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AnimalFormInput>({
    resolver: zodResolver(animalSchema),
    defaultValues: {
      name: editingAnimal?.name ?? "",
      species: editingAnimal?.species ?? "",
      habitat: editingAnimal?.habitat ?? "",
      diet: editingAnimal?.diet ?? "",
      description: editingAnimal?.description ?? "",
      imageUrl: editingAnimal?.imageUrl ?? "",
    },
  });
 
  useEffect(() => {
    reset({
      name: editingAnimal?.name ?? "",
      species: editingAnimal?.species ?? "",
      habitat: editingAnimal?.habitat ?? "",
      diet: editingAnimal?.diet ?? "",
      description: editingAnimal?.description ?? "",
      imageUrl: editingAnimal?.imageUrl ?? "",
    });
  }, [editingAnimal, reset]);
 
  const submit: SubmitHandler<AnimalFormInput> = async (data) => {
    const result = await onSubmit(data);
    if (!editingAnimal && result !== false) {
      reset({
        name: "",
        species: "",
        habitat: "",
        diet: "",
        description: "",
        imageUrl: "",
      });
    }
  };
 
  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="space-y-3 rounded-xl border bg-white p-4"
    >
      <h2 className="font-semibold">{editingAnimal ? "Edit animal" : "Add animal"}</h2>
      <input
        className="w-full rounded border border-stone-300 p-2"
        placeholder="Name"
        {...register("name")}
      />
      {errors.name && <p className="text-sm text-red-700">{errors.name.message}</p>}
 
      <input
        className="w-full rounded border border-stone-300 p-2"
        placeholder="Species"
        {...register("species")}
      />
      {errors.species && <p className="text-sm text-red-700">{errors.species.message}</p>}
 
      <select className="w-full rounded border border-stone-300 p-2" {...register("habitat")}>
        <option value="">Choose habitat</option>
        <option value="Destination Africa">Destination Africa</option>
        <option value="Imagine Asia">Imagine Asia</option>
        <option value="Wild Canada">Wild Canada</option>
        <option value="Penguin Plunge">Penguin Plunge</option>
        <option value="Dorothy Harvie Gardens">Dorothy Harvie Gardens</option>
      </select>
      {errors.habitat && <p className="text-sm text-red-700">{errors.habitat.message}</p>}
 
      <input
        className="w-full rounded border border-stone-300 p-2"
        placeholder="Diet"
        {...register("diet")}
      />
      <textarea
        className="w-full rounded border border-stone-300 p-2"
        placeholder="Description"
        {...register("description")}
      />
      <input
        className="w-full rounded border border-stone-300 p-2"
        placeholder="/images/lion.jpg"
        {...register("imageUrl")}
      />
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      <div className="flex gap-4 pt-1">
        {onCancel ? (
          <button
            type="button"
            className="rounded bg-red-700 px-4 py-2 text-white"
            onClick={onCancel}
          >
            Cancel
          </button>
        ) : null}
        <button type="submit" className="rounded bg-emerald-800 px-4 py-2 text-white">
          {editingAnimal ? "Save" : "Add"}
        </button>
      </div>
    </form>
  );
}
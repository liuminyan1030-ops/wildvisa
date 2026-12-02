

import type { Animal } from "@/lib/types";

type AnimalFormProps = {
  editingAnimal: Animal | null;
  error: string;
  onSubmit: (animal: Omit<Animal, "id">) => void | Promise<boolean | void>;
  onCancel?: () => void;
};

export default function AnimalForm(_props: AnimalFormProps) {
  return <p>AnimalForm TODO</p>;
}

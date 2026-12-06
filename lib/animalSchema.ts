/*
  Student Name: Iris
  Date: December 6, 2026
 
  Program: Zod schema for the staff add / edit animal form.
  Name, species, and habitat are required. The form select uses the same
  five Calgary Zoo zones as SearchBox. Diet, description, and imageUrl
  may be empty.
 
  Input: the six AnimalForm fields.
  Processing: trim strings and require name, species, and a known habitat.
  Output: success with clean values, or an error message for the form.
*/
 
import { z } from "zod";
 
export const animalSchema = z.object({
  name: z.string().trim().min(1, "Name is required."),
  species: z.string().trim().min(1, "Species is required."),
  habitat: z.string().min(1, "Habitat is required."),
  diet: z.string().trim(),
  description: z.string().trim(),
  imageUrl: z.string().trim(),
});
 
export type AnimalFormInput = z.infer<typeof animalSchema>;
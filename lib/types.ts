/*
  Student Name: Minyan Liu 

  Program: Animal type used by the WildVista React components.
  This file only exports a type. It is not a component and it has no
  default export. imageUrl is a public path such as /images/lion.jpg,
  not a file stored inside Supabase.

  Input: none at run time. Other files import the Animal shape.
  Processing: describe id, name, species, habitat, diet, description,
  and imageUrl for one animal.
  Output: a named Animal type for AnimalPortal, AnimalList, AnimalCard,
  AnimalForm, and the details page.
*/

export type Animal = {
  id: number;
  name: string;
  species: string;
  habitat: string;
  diet: string;
  description: string;
  imageUrl: string;
};

/*
  Student Name: Minyan Liu
  Date: December 3, 2026

  Program: Search and habitat filter UI for the animal list.
  This child does not talk to Supabase. The parent keeps the name and
  habitat strings and filters the already-loaded array in the browser.
  Habitat options match the Calgary Zoo zones stored in the animals table.

  Input: name, habitat, onNameChange, onHabitatChange from AnimalPortal.
  Processing: none. Each keystroke only calls the parent setter.
  Output: a text box and a habitat select.
*/

type SearchBoxProps = {
  name: string;
  habitat: string;
  onNameChange: (value: string) => void;
  onHabitatChange: (value: string) => void;
};

export default function SearchBox({
  name,
  habitat,
  onNameChange,
  onHabitatChange,
}: SearchBoxProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <input
        className="rounded border border-stone-300 p-2 min-w-48"
        placeholder="Search by name"
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
      />
      <select
        className="rounded border border-stone-300 p-2"
        value={habitat}
        onChange={(e) => onHabitatChange(e.target.value)}
      >
        <option value="">All habitats</option>
        <option value="Destination Africa">Destination Africa</option>
        <option value="Imagine Asia">Imagine Asia</option>
        <option value="Wild Canada">Wild Canada</option>
        <option value="Penguin Plunge">Penguin Plunge</option>
        <option value="Dorothy Harvie Gardens">Dorothy Harvie Gardens</option>
      </select>
    </div>
  );
}

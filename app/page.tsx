/*
  Student Name: Minyan Liu
  Date: December 2, 2026

  Program: WildVista home page (list route).
  This server component is the default page at /. It does not keep
  animal state and it does not call Supabase. The heading and short
  intro are static. All list, search, and admin-bar work lives in the
  AnimalPortal child, which is a client component.

  Input: none. Next.js renders this file when the user opens /.
  Processing: import AnimalPortal and place it under the page heading.
  Output: the WildVista heading and the live animal portal.
*/

import AnimalPortal from "@/components/AnimalPortal";

export default function Home() {
  return (
    <main className="flex-1 max-w-5xl mx-auto w-full p-6 space-y-4">
      <h1 className="text-2xl font-bold">WildVista</h1>
      <p className="text-stone-600">
        A third-party animal directory inspired by the Calgary Zoo. Guests can
        browse. Sign up is optional. Only admins can change records.
      </p>
      <AnimalPortal />
    </main>
  );
}

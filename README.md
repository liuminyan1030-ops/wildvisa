# WildVista (empty architecture)

CPRG 306 Phase 2 — MYI Studio  
Minyan Liu, Iris Dunbar, Hoang Yen Nguyen

Third-party animal directory inspired by the Calgary Zoo. This folder is an empty Next.js shell for GitHub. Clone it, pick your files, then commit your part.

## Run

```bash
npm install
npm run dev
```

## Folder map

```
app/page.tsx                 List / search
app/animals/[id]/page.tsx    Animal details
app/login/page.tsx           Staff login
app/staff/page.tsx           Staff add / edit / remove
components/Navbar.tsx
components/Footer.tsx
components/SearchBox.tsx
components/AnimalList.tsx
components/AnimalCard.tsx
components/AnimalForm.tsx
components/AnimalPortal.tsx  Parent for the list page
lib/supabase.ts
lib/types.ts
data/animals.ts
```

## Work split

- **Minyan** — `layout.tsx`, Navbar, Footer, `lib/supabase.ts`, `.env.local`, Vercel deploy
- **Yen** — AnimalPortal, SearchBox, AnimalList, AnimalCard (browser filter)
- **Iris** — details page, login, staff page, AnimalForm (CRUD)

Everyone must commit at least once.

## Notes from Phase 1 / instructor

- Small data: search and filters in the **browser**
- Database and staff login: **Supabase** (change only if the instructor requires NextAuth later)
- This is a course project, not the official Calgary Zoo website

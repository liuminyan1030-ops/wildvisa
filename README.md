# WildVista

CPRG 306 Phase 2 — MYI Studio  
Minyan Liu, Iris Dunbar, Hoang Yen Nguyen

Third-party animal directory inspired by the Calgary Zoo. Guests can browse and search. Signed-in admins can add, edit, and remove animals.

## Run

```bash
npm install
npm run dev
```

## Folder map

```
app/page.tsx                 List / search
app/animals/[id]/page.tsx    Animal details
app/login/page.tsx           Sign in
app/register/page.tsx        Sign up
app/staff/page.tsx           Admin add / edit / remove
components/Navbar.tsx
components/Footer.tsx
components/SearchBox.tsx
components/AnimalPortal.tsx  Parent for the list page
components/AnimalList.tsx
components/AnimalCard.tsx
components/AnimalForm.tsx
components/LoginForm.tsx
components/RegisterForm.tsx
lib/supabase.ts
lib/types.ts
lib/animalRow.ts
lib/loginSchema.ts
lib/animalSchema.ts
```

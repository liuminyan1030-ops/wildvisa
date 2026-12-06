/*
  Student Name: Minyan Liu
  Date: December 6, 2026

  Program: Sign-in page for WildVista.
  This route only draws the heading and the LoginForm child. Regular users
  and admins use the same form. After a valid sign-in the app returns to
  the list. AnimalPortal then checks the admins table and only shows the
  Staff page link when that row exists.

  Input: none on this page. LoginForm collects email and password.
  Processing: render LoginForm when Supabase keys exist.
  Output: the sign-in heading, the form, and a link to sign up.
*/

"use client";

import Link from "next/link";
import LoginForm from "@/components/LoginForm";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  if (!supabase) {
    return (
      <main className="flex-1 max-w-5xl mx-auto w-full p-6">
        <p className="rounded border border-amber-300 bg-amber-50 p-4 text-sm">
          Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to .env.local.
        </p>
      </main>
    );
  }

  return (
    <main className="flex-1 max-w-5xl mx-auto w-full p-6">
      <h1 className="text-2xl font-bold">Sign in</h1>
      <LoginForm />
      <p className="mt-3 text-sm">
        No account?{" "}
        <Link className="underline" href="/register">
          Sign up
        </Link>
      </p>
    </main>
  );
}

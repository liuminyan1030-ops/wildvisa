/*
  Student Name: Minyan Liu
  Date: December 6, 2026

  Program: Sign-up page required by Phase 2.
  This route only draws the heading and the RegisterForm child. Creating
  an account makes a regular Auth user. It does not add a row to admins.
 

  Input: none on this page. RegisterForm collects email and password.
  Processing: render RegisterForm when Supabase keys exist.
  Output: the sign-up heading, the form, and a link to sign in.
*/

"use client";

import Link from "next/link";
import RegisterForm from "@/components/RegisterForm";
import { supabase } from "@/lib/supabase";

export default function RegisterPage() {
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
      <h1 className="text-2xl font-bold">Sign up</h1>
      <RegisterForm />
      <p className="mt-3 text-sm">
        Already have an account?{" "}
        <Link className="underline" href="/login">
          Sign in
        </Link>
      </p>
    </main>
  );
}

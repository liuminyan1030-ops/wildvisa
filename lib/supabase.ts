/*
  Student Name: Minyan Liu
  Date: December 2, 2026

  Program: Supabase client for the WildVista animal directory.
  This module creates one browser client used by AnimalPortal, /login,
  /register, /staff, and the details page. The URL is the project
  address. The key is the publishable (anon) key from the dashboard.
  If .env.local is empty, supabase is null and pages show a reminder.
  Row Level Security still blocks writes unless the user is an admin.

  Input: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  from .env.local .
  Processing: createClient when both values exist.
  Output: a named supabase export, or null before keys are added.
*/

"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const key =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "";

export const supabase: SupabaseClient | null =
  url && key ? createClient(url, key) : null;

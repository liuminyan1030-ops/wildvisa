/*
  Student Name: Minyan Liu
  Date: December 6, 2026

  Program: Sign-up form child for the /register page.
  React Hook Form and the same loginSchema check email and password.
  signUp creates a regular Auth user. It does not insert into admins.

  Input: email and password from the two inputs.
  Processing: zodResolver(loginSchema), then supabase.auth.signUp.
  Output: field errors, a server error, or a success sentence.
*/

"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginInput } from "@/lib/loginSchema";
import { supabase } from "@/lib/supabase";

export default function RegisterForm() {
  const [serverError, setServerError] = useState("");
  const [accountCreated, setAccountCreated] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSignUp: SubmitHandler<LoginInput> = async (data) => {
    setServerError("");
    if (!supabase) {
      setServerError("Add Supabase keys to .env.local first.");
      return;
    }

    const { error } = await supabase.auth.signUp(data);
    if (error) {
      setServerError(error.message);
      return;
    }
    setAccountCreated(true);
  };

  if (accountCreated) {
    return (
      <p className="mt-4">
        Account created. You can{" "}
        <Link className="underline" href="/login">
          sign in
        </Link>
        . This is a regular user account. An admin is added later in the SQL Editor.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSignUp)} className="mt-4 max-w-sm space-y-3">
      <input
        className="w-full rounded border border-stone-300 p-2"
        placeholder="Email"
        {...register("email")}
      />
      {errors.email && <p className="text-sm text-red-700">{errors.email.message}</p>}

      <input
        type="password"
        className="w-full rounded border border-stone-300 p-2"
        placeholder="Password (at least 6 characters)"
        {...register("password")}
      />
      {errors.password && <p className="text-sm text-red-700">{errors.password.message}</p>}

      {serverError && <p className="text-sm text-red-700">{serverError}</p>}

      <button type="submit" className="rounded bg-emerald-800 px-4 py-2 text-white">
        Create account
      </button>
    </form>
  );
}

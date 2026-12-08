/*
  Student Name: Minyan Liu
  Student ID: 000973198
  Date: December 6, 2026

  Program: Sign-in form child for the /login page.
  React Hook Form keeps the email and password fields. Zod checks them
  before the handler runs. After a valid password, signInWithPassword
  creates a session and the app returns to the list.

  Input: email and password from the two inputs.
  Processing: zodResolver(loginSchema), then supabase.auth.signInWithPassword.
  Output: field errors, a server error, or a redirect to /.
*/

"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginInput } from "@/lib/loginSchema";
import { supabase } from "@/lib/supabase";

export default function LoginForm() {
  const [serverError, setServerError] = useState("");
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

  const onLogIn: SubmitHandler<LoginInput> = async (data) => {
    setServerError("");
    if (!supabase) {
      setServerError("Add Supabase keys to .env.local first.");
      return;
    }

    const { data: result, error } = await supabase.auth.signInWithPassword(data);
    if (error || !result.session) {
      setServerError(
        error?.message ?? "No account with this email, or the password is wrong."
      );
      return;
    }
    window.location.href = "/";
  };

  return (
    <form onSubmit={handleSubmit(onLogIn)} className="mt-4 max-w-sm space-y-3">
      <input
        className="w-full rounded border border-stone-300 p-2"
        placeholder="Email"
        {...register("email")}
      />
      {errors.email && <p className="text-sm text-red-700">{errors.email.message}</p>}

      <input
        type="password"
        className="w-full rounded border border-stone-300 p-2"
        placeholder="Password"
        {...register("password")}
      />
      {errors.password && <p className="text-sm text-red-700">{errors.password.message}</p>}

      {serverError && <p className="text-sm text-red-700">{serverError}</p>}

      <button type="submit" className="rounded bg-emerald-800 px-4 py-2 text-white">
        Sign in
      </button>
    </form>
  );
}

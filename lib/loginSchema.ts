/*
  Student Name: Minyan Liu
  Date: December 6, 2026

  Program: Zod schema for the WildVista sign-in and sign-up forms.
  TypeScript only checks types while we write code. Zod runs when the
  form is submitted and checks the real string values. Email must look
  like an email. Password must be at least six characters.

  Input: email and password strings from the form.
  Processing: require a valid email format, and require
  a password of at least six characters.
  Output: success with clean values, or an error message for the form.
*/

import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .email("Please enter a valid email address.")
    .min(1, "Email is required.")
    ,
  password: z
    .string()
    .min(1, "Password is required.")
    .min(6, "Password must be at least 6 characters."),
});

export type LoginInput = z.infer<typeof loginSchema>;

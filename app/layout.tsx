/*
  Student Name: Hoang Yen Nguyen
  
  Date: December 2, 2026

  Program: Root layout for WildVista.
  This server file wraps every App Router page. The navbar and footer
  must appear on the list, details, login, register, and staff pages.
  The navbar is a client child, so it can show Sign in / Sign up or the
  signed-in email. The body is a flex column so the footer stays at the
  bottom. 

  Input: children, which is the active page (/, /animals/[id], /login,
  /register, or /staff).
  Processing: import global CSS, then render Navbar, the page, and Footer
  in order inside the html and body tags.
  Output: the full page shell for every WildVista route.
*/

import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "WildVista",
  description: "Third-party animal directory inspired by the Calgary Zoo",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-stone-50">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

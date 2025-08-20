"use client";
import { redirect } from "next/navigation";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isAuth = true; // replace with real auth

  if (!isAuth) {
    redirect("/login");
  }

  return <>{children}</>;
}

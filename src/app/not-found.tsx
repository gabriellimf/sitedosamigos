import type { Metadata } from "next";
import { ArrowKeyNavigation } from "@/components/ArrowKeyNavigation";
import { BackHomeLink } from "@/components/BackHomeLink";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <ArrowKeyNavigation>
      <main className="flex min-h-screen flex-col items-center justify-center gap-gap px-safe-x py-safe-y text-center supports-[min-height:100dvh]:min-h-dvh">
        <h1 className="text-title font-bold">Página não encontrada</h1>
        <p className="text-subtitle text-mist">Este endereço não existe</p>
        <BackHomeLink />
      </main>
    </ArrowKeyNavigation>
  );
}

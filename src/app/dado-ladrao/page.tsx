import type { Metadata } from "next";
import { ArrowKeyNavigation } from "@/components/ArrowKeyNavigation";
import { BackHomeLink } from "@/components/BackHomeLink";

export const metadata: Metadata = { title: "O dado ladrão" };

export default function DadoLadraoPage() {
  return (
    <ArrowKeyNavigation>
      <main className="flex min-h-screen flex-col items-center justify-center gap-gap px-safe-x py-safe-y text-center supports-[min-height:100dvh]:min-h-dvh">
        <h1 className="text-title font-bold">O dado ladrão</h1>
        <p className="text-subtitle text-mist">O dado chega em breve</p>
        <BackHomeLink />
      </main>
    </ArrowKeyNavigation>
  );
}

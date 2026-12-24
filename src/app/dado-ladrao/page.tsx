import type { Metadata } from "next";
import Link from "next/link";
import { ArrowKeyNavigation } from "@/components/ArrowKeyNavigation";
import { focusRing } from "@/components/focusRing";
import { ChevronLeftIcon } from "@/components/icons";
import { Dice } from "@/tools/dado-ladrao/Dice";
import { listSounds } from "@/tools/dado-ladrao/listSounds";

export const metadata: Metadata = { title: "O dado ladrão" };

export default function DadoLadraoPage() {
  return (
    <ArrowKeyNavigation>
      <main className="flex min-h-screen flex-col gap-gap overflow-hidden px-safe-x py-safe-y supports-[min-height:100dvh]:min-h-dvh">
        <header className="grid grid-cols-[auto_1fr] items-center gap-gap landscape:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            className={`flex items-center gap-[0.3em] justify-self-start rounded-card bg-night-light py-[0.4em] pl-[0.6em] pr-[0.9em] text-card-description font-medium text-mist ${focusRing}`}
          >
            <ChevronLeftIcon className="size-[1em]" />
            Ferramentas
          </Link>
          <h1 className="text-right text-tool-title font-bold landscape:text-center">O dado ladrão</h1>
        </header>
        <Dice sounds={listSounds()} />
      </main>
    </ArrowKeyNavigation>
  );
}

import type { Metadata } from "next";
import { ArrowKeyNavigation } from "@/components/ArrowKeyNavigation";
import { ToolHeader } from "@/components/ToolHeader";
import { Dice } from "@/tools/dado-ladrao/Dice";
import { listSounds } from "@/tools/dado-ladrao/listSounds";

export const metadata: Metadata = { title: "O dado ladrão" };

export default function DadoLadraoPage() {
  return (
    <ArrowKeyNavigation>
      <main className="flex min-h-screen flex-col gap-gap overflow-hidden px-safe-x py-safe-y supports-[min-height:100dvh]:min-h-dvh">
        <ToolHeader title="O dado ladrão" backHref="/" backLabel="Ferramentas" />
        <Dice sounds={listSounds()} />
      </main>
    </ArrowKeyNavigation>
  );
}

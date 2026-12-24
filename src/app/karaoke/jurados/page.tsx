import type { Metadata } from "next";
import { ArrowKeyNavigation } from "@/components/ArrowKeyNavigation";
import { ToolHeader } from "@/components/ToolHeader";

export const metadata: Metadata = { title: "Jurados" };

export default function JuryPage() {
  return (
    <ArrowKeyNavigation>
      <main className="flex min-h-screen flex-col gap-gap px-safe-x py-safe-y supports-[min-height:100dvh]:min-h-dvh">
        <ToolHeader title="Jurados" backHref="/karaoke" backLabel="Karaoke" />
        <p className="my-auto text-center text-subtitle text-mist">Os jurados chegam em breve</p>
      </main>
    </ArrowKeyNavigation>
  );
}

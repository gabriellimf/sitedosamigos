import type { Metadata } from "next";
import { ArrowKeyNavigation } from "@/components/ArrowKeyNavigation";
import { ToolHeader } from "@/components/ToolHeader";
import { JuryRoom } from "@/tools/karaoke/JuryRoom";

export const metadata: Metadata = { title: "Jurados" };

export default function JuryPage() {
  return (
    <ArrowKeyNavigation>
      <main className="flex min-h-screen touch-manipulation flex-col gap-gap px-safe-x py-safe-y supports-[min-height:100dvh]:min-h-dvh">
        <ToolHeader title="Jurados" backHref="/karaoke" backLabel="Karaoke" />
        <JuryRoom />
      </main>
    </ArrowKeyNavigation>
  );
}

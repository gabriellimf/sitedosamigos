import type { Metadata } from "next";
import { ArrowKeyNavigation } from "@/components/ArrowKeyNavigation";
import { KaraokeStage } from "@/tools/karaoke/KaraokeStage";

export const metadata: Metadata = { title: "Vou cantar" };

export default function StagePage() {
  return (
    <ArrowKeyNavigation>
      <KaraokeStage />
    </ArrowKeyNavigation>
  );
}

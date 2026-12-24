import type { Metadata } from "next";
import { ArrowKeyNavigation } from "@/components/ArrowKeyNavigation";
import { KaraokeStage } from "@/tools/karaoke/KaraokeStage";
import { listReactionPhotos } from "@/tools/karaoke/listReactionPhotos";

export const metadata: Metadata = { title: "Vou cantar" };

export default function StagePage() {
  return (
    <ArrowKeyNavigation>
      <KaraokeStage reactionPhotos={listReactionPhotos()} />
    </ArrowKeyNavigation>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowKeyNavigation } from "@/components/ArrowKeyNavigation";
import { Card } from "@/components/Card";
import { JuryIcon, MicrophoneIcon } from "@/components/icons";
import { textLinkClasses } from "@/components/textLinkClasses";
import { ToolHeader } from "@/components/ToolHeader";

export const metadata: Metadata = { title: "Karaoke" };

export default function KaraokePage() {
  return (
    <ArrowKeyNavigation>
      <main className="flex min-h-screen flex-col gap-gap px-safe-x py-safe-y supports-[min-height:100dvh]:min-h-dvh">
        <ToolHeader title="Karaoke" backHref="/" backLabel="Ferramentas" />
        <div className="flex flex-1 flex-col justify-center gap-gap">
          <p className="text-subtitle text-mist">Escolha o seu lugar</p>
          <ul className="grid grid-cols-1 gap-gap md:grid-cols-2">
            <li>
              <Card
                name="Vou cantar"
                description="Escolha a música nesta tela"
                color="lagoon"
                icon={MicrophoneIcon}
                href="/karaoke/cantar"
              />
            </li>
            <li>
              <Card
                name="Jurados"
                description="Reaja pelo celular"
                color="raspberry"
                icon={JuryIcon}
                href="/karaoke/jurados"
              />
            </li>
          </ul>
        </div>
        <p className="text-footnote text-mist">
          Ao usar o karaokê, você concorda com a{" "}
          <Link href="/privacidade" className={textLinkClasses}>
            política de privacidade
          </Link>{" "}
          e com os{" "}
          <a href="https://www.youtube.com/t/terms" className={textLinkClasses}>
            Termos do YouTube
          </a>
          .
        </p>
      </main>
    </ArrowKeyNavigation>
  );
}

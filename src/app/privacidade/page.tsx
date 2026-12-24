import type { Metadata } from "next";
import { ArrowKeyNavigation } from "@/components/ArrowKeyNavigation";
import { textLinkClasses } from "@/components/textLinkClasses";
import { ToolHeader } from "@/components/ToolHeader";

export const metadata: Metadata = { title: "Privacidade" };

const sections = [
  {
    title: "Neste site",
    text: "Você não cria conta e não informa o seu nome. O site não usa cookies próprios, não tem anúncios próprios e não mede as suas visitas.",
  },
  {
    title: "A busca de músicas",
    text: "A busca usa os Serviços de API do YouTube. O nosso servidor envia ao YouTube o texto que você digitou, sem o seu endereço IP. Ele guarda na memória o texto com os resultados, para responder mais rápido, e o seu endereço IP, para limitar as buscas. Nada disso vai para um banco de dados, e a memória se apaga quando o servidor reinicia. A empresa que hospeda o site pode registrar os acessos, com o endereço IP e o texto da busca.",
  },
  {
    title: "O vídeo do YouTube",
    text: "Quando você abre “Vou cantar”, o seu navegador se conecta ao YouTube, que é do Google, mesmo antes de um vídeo tocar. O YouTube recebe o seu endereço IP e dados do navegador, e grava nele cookies e outros dados. Alguns cookies duram cerca de 6 meses. As imagens dos resultados também vêm do YouTube, e os vídeos podem ter anúncios dele. Nas configurações do navegador, você pode apagar os cookies e os outros dados gravados nele.",
  },
];

export default function PrivacyPage() {
  return (
    <ArrowKeyNavigation>
      <main className="flex min-h-screen flex-col gap-gap px-safe-x py-safe-y supports-[min-height:100dvh]:min-h-dvh">
        <ToolHeader title="Privacidade" backHref="/karaoke" backLabel="Karaoke" />
        <div className="my-auto grid gap-x-safe-x gap-y-gap text-card-description landscape:grid-cols-[2fr_3fr_3fr]">
          {sections.map(({ title, text }) => (
            <section key={title}>
              <h2 className="mb-2 text-subtitle font-semibold">{title}</h2>
              <p className="text-mist">{text}</p>
            </section>
          ))}
        </div>
        <p className="text-card-description text-mist">
          Ao usar o karaokê, você concorda com esta política e com os{" "}
          <a href="https://www.youtube.com/t/terms" className={textLinkClasses}>
            Termos do YouTube
          </a>
          . O Google explica como usa os dados na{" "}
          <a href="https://policies.google.com/privacy" className={textLinkClasses}>
            Política de Privacidade do Google
          </a>
          .
        </p>
      </main>
    </ArrowKeyNavigation>
  );
}

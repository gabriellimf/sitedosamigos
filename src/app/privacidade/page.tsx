import type { Metadata } from "next";
import { ArrowKeyNavigation } from "@/components/ArrowKeyNavigation";
import { textLinkClasses } from "@/components/textLinkClasses";
import { ToolHeader } from "@/components/ToolHeader";

export const metadata: Metadata = { title: "Privacidade" };

const sections = [
  {
    title: "Neste site",
    text: "Você não cria conta. Só os jurados escrevem um nome, que pode ser um apelido. O site não usa cookies próprios, não tem anúncios próprios e não mede as suas visitas. A empresa que hospeda o site pode registrar os acessos, com o endereço IP, o texto da busca e o código aleatório dos jurados e das telas.",
  },
  {
    title: "A busca de músicas",
    text: "A busca usa os Serviços de API do YouTube. O nosso servidor envia ao YouTube o texto que você digitou, sem o seu endereço IP. Ele guarda na memória o texto com os resultados, para responder mais rápido, e o seu endereço IP, para limitar as buscas. Nada disso vai para um banco de dados, e a memória se apaga quando o servidor reinicia.",
  },
  {
    title: "Os jurados",
    text: "O nome fica guardado no seu navegador até você tocar em “trocar nome”. A cada reação, o seu navegador envia o nome e a reação à Ably, a empresa que entrega as mensagens, e ela os entrega a todas as telas abertas em “Vou cantar” e “Jurados”. Só as telas de “Vou cantar” mostram a reação, e sem o nome. Quando a música termina, a nota que você dá segue o mesmo caminho, com um código aleatório no lugar do nome. O site mostra só a média e não guarda as notas. O nosso servidor não recebe o nome. A Ably guarda cada mensagem em geral por cerca de 2 minutos, e no máximo por 24 horas. Ela também recebe o endereço IP e dados do navegador dos jurados e das telas, e apaga os registros de conexão em até 30 dias. Um código aleatório, sem o seu nome, identifica cada conexão. A Ably pode guardar esse código por até 13 meses depois do fim do mês de cobrança, para medir o uso e cobrar pelo serviço, e grava em cada navegador o tipo de conexão. Ela pode tratar os dados em vários países.",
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
        <div className="my-auto grid gap-x-[2vw] gap-y-gap text-card-description landscape:grid-flow-col landscape:grid-cols-[20fr_21fr_13fr] landscape:grid-rows-[auto_1fr] landscape:[&>:nth-child(n+3)]:row-span-2">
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
          . O Google e a Ably explicam como usam os dados na{" "}
          <a href="https://policies.google.com/privacy" className={textLinkClasses}>
            Política de Privacidade do Google
          </a>{" "}
          e na{" "}
          <a href="https://ably.com/privacy" className={textLinkClasses}>
            Política de Privacidade da Ably
          </a>
          .
        </p>
      </main>
    </ArrowKeyNavigation>
  );
}

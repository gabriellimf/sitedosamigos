import { ArrowKeyNavigation } from "@/components/ArrowKeyNavigation";
import { ToolCard } from "@/components/ToolCard";
import { tools } from "@/tools/registry";

export default function Home() {
  return (
    <ArrowKeyNavigation>
      <main className="flex min-h-screen flex-col justify-center gap-gap px-safe-x py-safe-y supports-[min-height:100dvh]:min-h-dvh">
        <header>
          <h1 className="text-title font-bold">Site dos Amigos</h1>
          <p className="text-subtitle text-mist">Escolha uma ferramenta</p>
        </header>
        <ul className="grid grid-cols-1 gap-gap md:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <li key={tool.slug}>
              <ToolCard tool={tool} />
            </li>
          ))}
        </ul>
      </main>
    </ArrowKeyNavigation>
  );
}

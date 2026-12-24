import Link from "next/link";
import type { Tool, ToolColor } from "@/tools/registry";
import { focusRing } from "./focusRing";
import { toolIcons } from "./icons";

const colorClasses: Record<ToolColor, string> = {
  raspberry: "from-raspberry to-grape text-white",
  night: "from-night-light to-night text-mist",
};

const cardClasses =
  "flex h-full min-h-card-stacked flex-col justify-between gap-gap rounded-card bg-gradient-to-br p-card-padding md:min-h-card";

export function ToolCard({ tool }: { tool: Tool }) {
  const Icon = toolIcons[tool.icon];
  const className = `${cardClasses} ${colorClasses[tool.color]}`;

  const content = (
    <>
      <Icon className="size-icon max-w-full" />
      <div>
        <h2 className="text-card-name font-semibold">{tool.name}</h2>
        <p className="text-card-description font-medium">{tool.description}</p>
      </div>
    </>
  );

  if (tool.status === "soon") {
    return <div className={className}>{content}</div>;
  }

  return (
    <Link href={`/${tool.slug}`} className={`${className} ${focusRing}`}>
      {content}
    </Link>
  );
}

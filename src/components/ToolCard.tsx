import type { Tool } from "@/tools/registry";
import { Card } from "./Card";
import { toolIcons } from "./icons";

export function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Card
      name={tool.name}
      description={tool.description}
      color={tool.color}
      icon={toolIcons[tool.icon]}
      href={tool.status === "available" ? `/${tool.slug}` : undefined}
    />
  );
}

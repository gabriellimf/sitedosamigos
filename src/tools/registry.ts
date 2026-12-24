export type ToolColor = "raspberry" | "night";

export type ToolIcon = "masked-die" | "hourglass";

export type Tool = {
  slug: string;
  name: string;
  description: string;
  color: ToolColor;
  icon: ToolIcon;
  status: "available" | "soon";
};

export const tools: Tool[] = [
  {
    slug: "dado-ladrao",
    name: "O dado ladrão",
    description: "Role e descubra quem troca",
    color: "raspberry",
    icon: "masked-die",
    status: "available",
  },
  {
    slug: "em-breve",
    name: "Em breve",
    description: "Mais uma a caminho",
    color: "night",
    icon: "hourglass",
    status: "soon",
  },
];

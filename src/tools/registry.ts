export type ToolColor = "raspberry" | "night" | "lagoon";

export type ToolIcon = "masked-die" | "hourglass" | "microphone";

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
    slug: "karaoke",
    name: "Karaoke",
    description: "Cante e encare os jurados",
    color: "lagoon",
    icon: "microphone",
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

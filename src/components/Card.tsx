import Link from "next/link";
import type { ToolColor } from "@/tools/registry";
import { focusRing } from "./focusRing";

const colorClasses: Record<ToolColor, string> = {
  raspberry: "from-raspberry to-grape text-white",
  night: "from-night-light to-night text-mist",
  lagoon: "from-lagoon to-ocean text-white",
};

const cardClasses =
  "flex h-full min-h-card-stacked flex-col justify-between gap-gap rounded-card bg-gradient-to-br p-card-padding md:min-h-card";

type CardProps = {
  name: string;
  description: string;
  color: ToolColor;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
};

export function Card({ name, description, color, icon: Icon, href }: CardProps) {
  const className = `${cardClasses} ${colorClasses[color]}`;

  const content = (
    <>
      <Icon className="size-icon max-w-full" />
      <div>
        <h2 className="text-card-name font-semibold">{name}</h2>
        <p className="text-card-description font-medium">{description}</p>
      </div>
    </>
  );

  if (!href) {
    return <div className={className}>{content}</div>;
  }

  return (
    <Link href={href} className={`${className} ${focusRing}`}>
      {content}
    </Link>
  );
}

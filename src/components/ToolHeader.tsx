import Link from "next/link";
import { focusRing } from "./focusRing";
import { ChevronLeftIcon } from "./icons";

type ToolHeaderProps = { title: string; backHref: string; backLabel: string };

export function ToolHeader({ title, backHref, backLabel }: ToolHeaderProps) {
  return (
    <header className="grid grid-cols-[auto_1fr] items-center gap-gap landscape:grid-cols-[1fr_auto_1fr]">
      <Link
        href={backHref}
        className={`flex items-center gap-[0.3em] justify-self-start rounded-card bg-night-light py-[0.4em] pl-[0.6em] pr-[0.9em] text-card-description font-medium text-mist ${focusRing}`}
      >
        <ChevronLeftIcon className="size-[1em]" />
        {backLabel}
      </Link>
      <h1 className="text-right text-tool-title font-bold landscape:text-center">{title}</h1>
    </header>
  );
}

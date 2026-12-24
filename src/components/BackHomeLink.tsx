import Link from "next/link";
import { focusRing } from "./focusRing";

export function BackHomeLink() {
  return (
    <Link
      href="/"
      className={`rounded-card bg-gradient-to-br from-raspberry to-grape p-card-padding text-card-description font-semibold ${focusRing}`}
    >
      Voltar para o início
    </Link>
  );
}

import { useState } from "react";
import { focusRing } from "@/components/focusRing";
import { buttonClasses } from "./buttonClasses";
import { cleanName } from "./reactions";

export function NameForm({ onEnter }: { onEnter: (name: string) => void }) {
  const [text, setText] = useState("");
  const name = cleanName(text);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (name) onEnter(name);
  }

  return (
    <form
      onSubmit={submit}
      className="flex w-full max-w-[24em] flex-col gap-gap text-action landscape:m-auto"
    >
      <label htmlFor="jury-name" className="font-semibold">
        Seu nome
      </label>
      <input
        id="jury-name"
        type="text"
        autoComplete="nickname"
        autoCapitalize="words"
        enterKeyHint="go"
        autoFocus
        value={text}
        onChange={(event) => setText(event.target.value)}
        className={`w-full rounded-2xl border-2 border-mist bg-night px-[0.75em] py-[0.4em] ${focusRing}`}
      />
      <button type="submit" aria-disabled={!name} className={buttonClasses}>
        Entrar
      </button>
    </form>
  );
}

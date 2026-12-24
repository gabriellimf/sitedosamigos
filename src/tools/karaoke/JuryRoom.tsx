"use client";

import { useState, useSyncExternalStore } from "react";
import { readJuryName, saveJuryName } from "./juryName";
import { NameForm } from "./NameForm";
import { ReactionPad } from "./ReactionPad";

const subscribe = () => () => {};
const readServerName = () => null;

export function JuryRoom() {
  const savedName = useSyncExternalStore(subscribe, readJuryName, readServerName);
  const [enteredName, setEnteredName] = useState<string | null>(null);
  const name = enteredName ?? savedName;

  function changeName(newName: string) {
    saveJuryName(newName);
    setEnteredName(newName);
  }

  if (name === null) return null;
  if (name === "") return <NameForm onEnter={changeName} />;
  return <ReactionPad name={name} onClearName={() => changeName("")} />;
}

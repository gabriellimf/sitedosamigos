import { useSyncExternalStore } from "react";
import { solidTextClasses } from "./solidTextClasses";

const subscribe = () => () => {};
const readHost = () => window.location.host;
const readServerHost = () => "";

export function JuryInvite() {
  const host = useSyncExternalStore(subscribe, readHost, readServerHost);

  return (
    <p>
      {host && (
        <span className={solidTextClasses}>{`Jurados: abram ${host}/karaoke no celular`}</span>
      )}
    </p>
  );
}

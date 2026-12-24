import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const readHost = () => window.location.host;
const readServerHost = () => "";

export function JuryInvite() {
  const host = useSyncExternalStore(subscribe, readHost, readServerHost);

  return <p>{host && `Jurados: abram ${host}/karaoke no celular`}</p>;
}

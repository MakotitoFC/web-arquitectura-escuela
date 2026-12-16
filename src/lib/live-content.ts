// Aviso entre pestañas del mismo navegador: el panel avisa y la web se actualiza al instante.
const CHANNEL = "content-updates";

/** Llamar desde el panel admin tras guardar, eliminar o renombrar contenido. */
export function notifyContentChanged() {
  if (typeof BroadcastChannel === "undefined") return;
  const channel = new BroadcastChannel(CHANNEL);
  channel.postMessage("changed");
  channel.close();
}

export function listenContentChanged(onChange: () => void) {
  if (typeof BroadcastChannel === "undefined") return () => {};
  const channel = new BroadcastChannel(CHANNEL);
  channel.onmessage = onChange;
  return () => channel.close();
}

// El servidor compilado importa "cloudflare:workers", un módulo que solo existe
// dentro de Cloudflare Workers. Las pruebas lo ejecutan en Node, así que aquí
// se resuelve a un sustituto vacío. Se carga con `node --import`.
import { registerHooks } from "node:module";

const STUB = `data:text/javascript,${encodeURIComponent(
  "export const env = {}; export class WorkerEntrypoint {} export class DurableObject {}",
)}`;

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "cloudflare:workers") {
      return { url: STUB, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  },
});

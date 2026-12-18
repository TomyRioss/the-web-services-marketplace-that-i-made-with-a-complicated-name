// Abre túnel SSH a PocketBase en la VPS (si no está abierto) y levanta `next dev`.
import { spawn } from "node:child_process";
import net from "node:net";

const PORT = 18096;
const HOST = "leadta-vps"; // alias en ~/.ssh/config

const isOpen = () =>
  new Promise((resolve) => {
    const s = net.connect(PORT, "127.0.0.1");
    s.once("connect", () => (s.destroy(), resolve(true)));
    s.once("error", () => resolve(false));
  });

let tunnel = null;
if (await isOpen()) {
  console.log(`[dev] Puerto ${PORT} ya abierto, reutilizo el túnel.`);
} else {
  console.log(`[dev] Abriendo túnel SSH ${HOST} → PocketBase (:${PORT})...`);
  tunnel = spawn(
    "ssh",
    ["-N", "-o", "BatchMode=yes", "-o", "ExitOnForwardFailure=yes", "-o", "ConnectTimeout=10", "-L", `${PORT}:127.0.0.1:${PORT}`, HOST],
    { stdio: ["ignore", "inherit", "inherit"] },
  );
  tunnel.once("exit", (code) => {
    if (code) console.error(`[dev] ERROR: el túnel SSH terminó (código ${code}). Revisá la conexión a la VPS.`);
  });
  let ok = false;
  for (let i = 0; i < 40 && tunnel.exitCode === null; i++) {
    if ((ok = await isOpen())) break;
    await new Promise((r) => setTimeout(r, 250));
  }
  if (!ok) {
    console.error(`[dev] ERROR: no se pudo abrir el túnel a la VPS (${HOST}). Abortando.`);
    tunnel.kill();
    process.exit(1);
  }
  console.log("[dev] Túnel listo.");
}

const next = spawn(process.execPath, ["node_modules/next/dist/bin/next", "dev", ...process.argv.slice(2)], { stdio: "inherit" });
const stop = () => {
  tunnel?.kill();
  next.kill();
};
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
next.once("exit", (code) => {
  tunnel?.kill();
  process.exit(code ?? 0);
});

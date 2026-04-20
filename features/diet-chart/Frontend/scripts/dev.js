import { spawn } from "child_process";
import net from "net";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const frontendRoot = path.resolve(__dirname, ".."); // Frontend/
const backendRoot = path.resolve(__dirname, "..", "..", "backend"); // ../backend/

function isPortOpen(port, host = "127.0.0.1", timeoutMs = 700) {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    const onDone = (result) => {
      try {
        socket.destroy();
      } catch {
        // ignore
      }
      resolve(result);
    };

    socket.setTimeout(timeoutMs);
    socket.once("error", () => onDone(false));
    socket.once("timeout", () => onDone(false));
    socket.connect(port, host, () => onDone(true));
  });
}

async function waitForPort(port, host = "127.0.0.1", attempts = 25, delayMs = 300) {
  for (let i = 0; i < attempts; i++) {
    const open = await isPortOpen(port, host, 500);
    if (open) return true;
    await new Promise((r) => setTimeout(r, delayMs));
  }
  return false;
}

async function ensureBackend() {
  const backendPort = 3000;
  const open = await isPortOpen(backendPort);
  if (open) return null;

  // Start backend dev server if it's not listening yet.
  const proc = spawn("npm", ["run", "dev"], {
    cwd: backendRoot,
    stdio: "inherit",
    shell: true,
    env: process.env,
  });

  const started = await waitForPort(backendPort, "127.0.0.1", 30, 250);
  if (!started) return proc;

  return proc;
}

async function main() {
  // Backend must be running for Vite proxy `/diet-plan` to work.
  const backendProc = await ensureBackend();

  const viteProc = spawn("npx", ["vite"], {
    cwd: frontendRoot,
    stdio: "inherit",
    shell: true,
    env: process.env,
  });

  const shutdown = (code = 0) => {
    try {
      if (viteProc && !viteProc.killed) viteProc.kill("SIGINT");
    } catch {
      // ignore
    }
    try {
      if (backendProc && !backendProc.killed) backendProc.kill("SIGINT");
    } catch {
      // ignore
    }
    process.exit(code);
  };

  process.on("SIGINT", () => shutdown(0));
  viteProc.on("exit", (code) => shutdown(code ?? 0));
}

main();


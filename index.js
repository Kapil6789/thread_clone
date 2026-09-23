import concurrently from "concurrently";
import { spawn } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";

const projectDir = fileURLToPath(new URL(".", import.meta.url));
const prismaSchema = new URL("./server/prisma/schema.prisma", import.meta.url);
const generatedClient = new URL("./server/generated/prisma/index.js", import.meta.url);

function runNpm(args) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.platform === "win32" ? "npm.cmd" : "npm", args, {
      cwd: projectDir,
      stdio: "inherit",
      shell: process.platform === "win32",
    });

    child.once("error", reject);
    child.once("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`npm ${args.join(" ")} exited with code ${code}`));
    });
  });
}

if (
  !existsSync(generatedClient)
  || statSync(prismaSchema).mtimeMs > statSync(generatedClient).mtimeMs
) {
  await runNpm(["run", "db:generate", "--workspace=server"]);
}

const { result } = concurrently(
  [
    "npm run dev --workspace=server",
    "npm run dev --workspace=client",
  ],
  {
    names: ["server", "client"],
    prefix: "name",
    prefixColors: ["blue", "green"],
    killOthersOn: ["failure"],
  }
);

result.then(
  ({ exitCode }) => {
    process.exitCode = exitCode ?? 0;
  },
  ({ exitCode }) => {
    process.exitCode = exitCode ?? 1;
  }
);

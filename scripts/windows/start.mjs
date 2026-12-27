import { spawn, execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
process.chdir(import.meta.dirname);
const modules = path.resolve("node_modules");
process.env.NODE_PATH = modules;
const bin = modules + "/@embedded-postgres/windows-x64/native/bin/";
if (!fs.existsSync("pw"))
  fs.writeFileSync("pw", randomBytes(24).toString("hex"));
process.env.DATABASE_URL =
  "postgres://postgres:" +
  fs.readFileSync("pw", "utf8") +
  "@127.0.0.1:55439/postgres";
if (fs.existsSync(".env.local")) process.loadEnvFile(".env.local");
if (!process.env.ADMIN_SECRET_KEY) {
  process.env.ADMIN_SECRET_KEY = randomBytes(32).toString("hex");
  fs.appendFileSync(
    ".env.local",
    "\nADMIN_SECRET_KEY=" + process.env.ADMIN_SECRET_KEY + "\n",
  );
}
process.env.ALLOWED_ORIGINS = "http://127.0.0.1:5173,http://localhost:5173";
const options = { stdio: "inherit", windowsHide: true };
if (!fs.existsSync("data/PG_VERSION"))
  execFileSync(
    bin + "initdb.exe",
    [
      "-D",
      "data",
      "-U",
      "postgres",
      "-A",
      "scram-sha-256",
      "--pwfile=pw",
      "-E",
      "UTF8",
      "--locale=C",
    ],
    options,
  );
import { createRequire } from "node:module";
const { Client } = createRequire(path.resolve("../lib/db/package.json"))("pg");
async function ready() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    connectionTimeoutMillis: 1000,
  });
  try {
    await client.connect();
    await client.query("SELECT 1");
    return true;
  } catch {
    return false;
  } finally {
    await client.end();
  }
}
if (!(await ready())) {
  const pidFile = "data/postmaster.pid";
  if (fs.existsSync(pidFile)) {
    const pid = Number(fs.readFileSync(pidFile, "utf8").split("\n")[0]);
    const tasks = execFileSync(
      "tasklist.exe",
      ["/FI", "PID eq " + pid, "/FO", "CSV", "/NH"],
      { encoding: "utf8", windowsHide: true },
    );
    if (
      !tasks.toLowerCase().includes("postgres.exe") &&
      tasks.startsWith('"')
    ) {
      fs.renameSync(pidFile, pidFile + ".stale-" + Date.now());
    }
  }
  const pg = spawn(
    bin + "postgres.exe",
    ["-D", "data", "-h", "127.0.0.1", "-p", "55439"],
    options,
  );
  pg.on("exit", () => process.exit(1));
  for (let tries = 0; !(await ready()); tries++) {
    if (tries >= 60) throw new Error("PostgreSQL did not become ready");
    await delay(500);
  }
}
if (!fs.existsSync("schema-ready")) {
  execFileSync(process.execPath, ["node_modules/drizzle-kit/bin.cjs", "push"], {
    ...options,
    cwd: "../lib/db",
  });
  fs.writeFileSync("schema-ready", "");
}
spawn(
  process.execPath,
  ["--env-file-if-exists=.env.local", "--import", "tsx", "serve.mts"],
  options,
);

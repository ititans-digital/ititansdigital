import "server-only";
import { readFileSync } from "node:fs";
import { rm } from "node:fs/promises";
import mysql from "mysql2/promise";
import { dataPath, disk } from "@/lib/store-disk";

/**
 * The connection to a MySQL database, such as the one of Hostinger.
 * On the hosting it comes from the environment: DATABASE_URL, or DB_HOST, DB_NAME, DB_USER, DB_PASSWORD and DB_PORT.
 * On your own computer it comes from the dashboard, which keeps it in data/database.json.
 */
const shared = (globalThis.__database ??= { pool: null, key: "", file: undefined });

function fromEnvironment() {
  const env = process.env;
  if (env.DATABASE_URL) {
    let url;
    try {
      url = new URL(env.DATABASE_URL);
    } catch {
      throw new Error("DATABASE_URL is not right. It looks like mysql://user:password@127.0.0.1:3306/name");
    }
    if (!/^(mysql|mariadb):$/.test(url.protocol)) throw new Error("DATABASE_URL must start with mysql://");
    return {
      host: url.hostname,
      port: Number(url.port) || 3306,
      user: decodeURIComponent(url.username),
      password: decodeURIComponent(url.password),
      name: decodeURIComponent(url.pathname.slice(1)),
    };
  }
  if (!env.DB_HOST || !env.DB_NAME) return null;
  return {
    host: env.DB_HOST,
    port: Number(env.DB_PORT) || 3306,
    user: env.DB_USER ?? "",
    password: env.DB_PASSWORD ?? "",
    name: env.DB_NAME,
  };
}

function fromFile() {
  if (shared.file !== undefined) return shared.file;
  try {
    shared.file = JSON.parse(readFileSync(dataPath("database.json"), "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    shared.file = null;
  }
  return shared.file;
}

/** The database in use, or null when everything is in files. */
export function databaseInUse() {
  const given = fromEnvironment();
  if (given) return { ...given, from: "hosting" };
  const saved = fromFile();
  return saved ? { ...saved, from: "dashboard" } : null;
}

export async function useDatabase(settings) {
  if (settings) await disk.write("database", settings);
  else await rm(dataPath("database.json"), { force: true });
  shared.file = settings ?? null;
}

export const isLocal = (host) => ["localhost", "127.0.0.1", "::1"].includes(host);

export function makePool({ host, port, user, password, name, secure }) {
  return mysql.createPool({
    // "localhost" can mean an address that Hostinger refuses.
    host: host === "localhost" ? "127.0.0.1" : host,
    port,
    user,
    password,
    database: name,
    charset: "utf8mb4",
    connectionLimit: 8,
    maxIdle: 4,
    idleTimeout: 30_000,
    connectTimeout: 12_000,
    enableKeepAlive: true,
    ...(secure ? { ssl: { rejectUnauthorized: false } } : {}),
  });
}

export function currentPool() {
  const settings = databaseInUse();
  const key = JSON.stringify(settings);
  if (shared.key !== key) {
    shared.pool?.end().catch(() => {});
    shared.pool = makePool(settings);
    shared.key = key;
  }
  return shared.pool;
}

/** Opens one connection. Over the internet it is encrypted when the server can do that. */
export async function openPool(settings) {
  for (const secure of isLocal(settings.host) ? [false] : [true, false]) {
    const pool = makePool({ ...settings, secure });
    try {
      await pool.query("SELECT 1");
      return { pool, secure };
    } catch (error) {
      await pool.end().catch(() => {});
      if (!secure || error.code !== "HANDSHAKE_NO_SSL_SUPPORT") throw error;
    }
  }
}

/** What went wrong, in plain words. */
export function databaseProblem(error) {
  const code = error?.code ?? "";
  if (["ER_ACCESS_DENIED_ERROR", "ER_ACCESS_DENIED_NO_PASSWORD_ERROR"].includes(code)) {
    const [, address] = String(error.message).match(/'@'([^']+)'/) ?? [];
    return `The database said no. Check the username and password.${address && !isLocal(address) ? ` In Hostinger, also allow this IP address: ${address}` : ""}`;
  }
  if (["ER_HOST_NOT_PRIVILEGED", "ER_HOST_IS_BLOCKED"].includes(code)) {
    const [, address] = String(error.message).match(/'([\d.a-f:]+)'/) ?? [];
    return `Hostinger doesn’t let this computer in yet. Allow this IP address in Hostinger${address ? `: ${address}` : "."}`;
  }
  if (["ER_DBACCESS_DENIED_ERROR", "ER_BAD_DB_ERROR"].includes(code))
    return "The database name is not right. Copy the full name from Hostinger, with the u123456789_ part.";
  if (code === "ENOTFOUND" || code === "EAI_AGAIN")
    return "There is no server with this host name. Copy it from Hostinger again.";
  if (["ECONNREFUSED", "ETIMEDOUT", "ECONNRESET", "PROTOCOL_CONNECTION_LOST", "EHOSTUNREACH"].includes(code))
    return "The server doesn’t answer. Check the host name, and allow your IP address in Hostinger.";
  if (code === "ER_NET_PACKET_TOO_LARGE") return "The database refused a piece because it is too large.";
  if (["ER_RECORD_FILE_FULL", "ER_DISK_FULL"].includes(code)) return "The database is full.";
  return `The database gave an error: ${error?.message ?? "unknown"}`;
}

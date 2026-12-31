// Makes a new dashboard password: npm run password
import { randomBytes, scryptSync } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const folder = process.env.DATA_DIR || path.join(process.cwd(), "data");
const letters = "abcdefghjkmnpqrstuvwxyz23456789";
const word = () => Array.from(randomBytes(5), (byte) => letters[byte % letters.length]).join("");
const password = [word(), word(), word(), word()].join("-");
const salt = randomBytes(16).toString("hex");
const admin = JSON.stringify({
  salt,
  hash: scryptSync(password, salt, 64).toString("hex"),
  secret: randomBytes(32).toString("hex"),
});

/** The same order as lib/database.js. */
function connection() {
  const env = process.env;
  if (env.DATABASE_URL) return env.DATABASE_URL.replace("@localhost", "@127.0.0.1");
  let saved = null;
  if (env.DB_HOST && env.DB_NAME)
    saved = {
      host: env.DB_HOST,
      port: env.DB_PORT,
      user: env.DB_USER,
      password: env.DB_PASSWORD,
      name: env.DB_NAME,
    };
  else
    try {
      saved = JSON.parse(readFileSync(path.join(folder, "database.json"), "utf8"));
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
  return (
    saved && {
      host: saved.host === "localhost" ? "127.0.0.1" : saved.host,
      port: Number(saved.port) || 3306,
      user: saved.user,
      password: saved.password,
      database: saved.name,
      ...(saved.secure ? { ssl: { rejectUnauthorized: false } } : {}),
    }
  );
}

const settings = connection();
if (settings) {
  const { createConnection } = await import("mysql2/promise");
  const database = await createConnection(settings);
  await database.query(
    `INSERT INTO ititans_data (name, version, value) VALUES ('admin', ?, ?)
     ON DUPLICATE KEY UPDATE version = GREATEST(version + 1, VALUES(version)), value = VALUES(value)`,
    [Date.now(), admin],
  );
  await database.end();
} else {
  mkdirSync(folder, { recursive: true });
  writeFileSync(path.join(folder, "admin.json"), admin, { mode: 0o600 });
}
console.log(`\nDashboard: /admin\nPassword:  ${password}\n\nKeep it safe. Everyone signed in before has been signed out.\n`);

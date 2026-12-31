import "server-only";
import { open, mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { Readable } from "node:stream";
import { currentPool, databaseInUse, isLocal } from "@/lib/database";

const tables = [
  `CREATE TABLE IF NOT EXISTS ititans_data (
    name VARCHAR(64) NOT NULL PRIMARY KEY,
    version BIGINT NOT NULL,
    value LONGTEXT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin`,
  `CREATE TABLE IF NOT EXISTS ititans_files (
    folder VARCHAR(32) NOT NULL,
    name VARCHAR(191) NOT NULL,
    size BIGINT NOT NULL,
    saved BIGINT NOT NULL,
    PRIMARY KEY (folder, name)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin`,
  // Files are cut in pieces, because a database refuses very large ones.
  `CREATE TABLE IF NOT EXISTS ititans_pieces (
    folder VARCHAR(32) NOT NULL,
    name VARCHAR(191) NOT NULL,
    piece INT NOT NULL,
    bytes MEDIUMBLOB NOT NULL,
    PRIMARY KEY (folder, name, piece)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin`,
];
const pieceSize = 1024 * 1024;
const gone = ["ECONNRESET", "PROTOCOL_CONNECTION_LOST", "EPIPE", "ECONNABORTED"];

/** `getPool` gives the pool each time, because the settings can change while the website runs. */
export function databaseStore(getPool, { keepFor = 250, copies = null } = {}) {
  const cache = new Map();
  let versions = null;
  let ready = null;

  const prepare = () =>
    (ready ??= (async () => {
      for (const table of tables) await getPool().query(table);
    })().catch((error) => {
      ready = null;
      throw error;
    }));

  /** Reads can be asked again when a sleeping connection was closed. */
  async function ask(text, values) {
    await prepare();
    try {
      return (await getPool().query(text, values))[0];
    } catch (error) {
      if (!gone.includes(error.code)) throw error;
      return (await getPool().query(text, values))[0];
    }
  }

  /** The versions of everything in one question, so a page needs only one trip to the database. */
  function readVersions() {
    if (versions && Date.now() < versions.until) return versions.list;
    const current = { until: Infinity };
    current.list = ask("SELECT name, version FROM ititans_data WHERE value IS NOT NULL").then(
      (rows) => {
        current.until = Date.now() + keepFor;
        return new Map(rows.map((row) => [row.name, String(row.version)]));
      },
      (error) => {
        if (versions === current) versions = null;
        throw error;
      },
    );
    versions = current;
    return current.list;
  }

  async function inTransaction(run) {
    await prepare();
    const connection = await getPool().getConnection();
    try {
      await connection.beginTransaction();
      const result = await run(connection);
      await connection.commit();
      return result;
    } catch (error) {
      await connection.rollback().catch(() => {});
      throw error;
    } finally {
      connection.release();
    }
  }

  const copyOf = (folder, name) =>
    copies && folder === "media" && path.join(/* turbopackIgnore: true */ copies(), name);

  const store = {
    versions: readVersions,

    async read(name) {
      const version = (await readVersions()).get(name);
      if (version === undefined) return null;
      const cached = cache.get(name);
      if (cached?.version === version) return cached.value;
      const [row] = await ask("SELECT version, value FROM ititans_data WHERE name = ?", [name]);
      if (!row || row.value === null) return null;
      const value = JSON.parse(row.value);
      cache.set(name, { version: String(row.version), value });
      return value;
    },

    write: (name, value) => store.change(name, () => value),

    /** Holds the row until it is saved, so two servers can never overwrite each other. */
    async change(name, change) {
      try {
        return await inTransaction(async (connection) => {
          await connection.query(
            "INSERT IGNORE INTO ititans_data (name, version, value) VALUES (?, 0, NULL)",
            [name],
          );
          const [[row]] = await connection.query(
            "SELECT version, value FROM ititans_data WHERE name = ? FOR UPDATE",
            [name],
          );
          const next = await change(row.value === null ? null : JSON.parse(row.value));
          if (next !== undefined)
            await connection.query("UPDATE ititans_data SET version = ?, value = ? WHERE name = ?", [
              Math.max(Number(row.version) + 1, Date.now()),
              JSON.stringify(next),
              name,
            ]);
          return next;
        });
      } finally {
        versions = null;
      }
    },

    names: async () => [...(await readVersions()).keys()],

    async list(folder) {
      const rows = await ask("SELECT name, size, saved FROM ititans_files WHERE folder = ?", [folder]);
      return rows.map((row) => ({ name: row.name, size: Number(row.size), at: Number(row.saved) }));
    },

    async find(folder, name) {
      const [row] = await ask("SELECT size, saved FROM ititans_files WHERE folder = ? AND name = ?", [
        folder,
        name,
      ]);
      return row ? { name, size: Number(row.size), at: Number(row.saved) } : null;
    },

    /** Pictures are also kept in a folder for temporary files, so the database sends each one only once. */
    async bytes(folder, name) {
      const copy = copyOf(folder, name);
      const kept = copy && (await readFile(/* turbopackIgnore: true */ copy).catch(() => null));
      if (kept) return kept;
      const file = await store.find(folder, name);
      if (!file) return null;
      const rows = await ask(
        "SELECT bytes FROM ititans_pieces WHERE folder = ? AND name = ? ORDER BY piece",
        [folder, name],
      );
      const bytes = Buffer.concat(rows.map((row) => row.bytes));
      if (bytes.length !== file.size) return null;
      if (copy) {
        const temporary = `${copy}.${process.pid}.part`;
        await mkdir(path.dirname(copy), { recursive: true })
          .then(() => writeFile(temporary, bytes))
          .then(() => rename(temporary, copy))
          .catch(() => {});
      }
      return bytes;
    },

    stream(folder, name, start, end) {
      const pieces = async function* () {
        for (let piece = Math.floor(start / pieceSize); piece * pieceSize <= end; piece++) {
          const [row] = await ask(
            "SELECT bytes FROM ititans_pieces WHERE folder = ? AND name = ? AND piece = ?",
            [folder, name, piece],
          );
          if (!row) throw new Error("A piece of the file is missing.");
          const at = piece * pieceSize;
          yield row.bytes.subarray(Math.max(0, start - at), end + 1 - at);
        }
      };
      return Readable.from(pieces(), { objectMode: false });
    },

    /** The file shows only when every piece is in. */
    async save(folder, name, from) {
      await prepare();
      await store.remove(folder, name);
      const add = (piece, bytes) =>
        getPool().query("INSERT INTO ititans_pieces (folder, name, piece, bytes) VALUES (?, ?, ?, ?)", [
          folder,
          name,
          piece,
          bytes,
        ]);
      let size = 0;
      let piece = 0;
      try {
        if (typeof from === "string") {
          const handle = await open(from);
          try {
            for (;;) {
              const bytes = Buffer.alloc(pieceSize);
              let filled = 0;
              while (filled < pieceSize) {
                const { bytesRead } = await handle.read(bytes, filled, pieceSize - filled, size + filled);
                if (!bytesRead) break;
                filled += bytesRead;
              }
              if (!filled) break;
              await add(piece++, bytes.subarray(0, filled));
              size += filled;
            }
          } finally {
            await handle.close();
          }
        } else
          for (; size < from.length; size += pieceSize)
            await add(piece++, from.subarray(size, size + pieceSize));
        await getPool().query("INSERT INTO ititans_files (folder, name, size, saved) VALUES (?, ?, ?, ?)", [
          folder,
          name,
          typeof from === "string" ? size : from.length,
          Date.now(),
        ]);
      } catch (error) {
        await store.remove(folder, name).catch(() => {});
        throw error;
      }
    },

    async remove(folder, name) {
      await ask("DELETE FROM ititans_files WHERE folder = ? AND name = ?", [folder, name]);
      await ask("DELETE FROM ititans_pieces WHERE folder = ? AND name = ?", [folder, name]);
      const copy = copyOf(folder, name);
      if (copy) await rm(copy, { force: true }).catch(() => {});
    },
  };
  return store;
}

const shared = (globalThis.__databaseStore ??= { key: "", store: null });

/** The store of the database that is in use now. */
export function database() {
  const settings = databaseInUse();
  const key = `${settings.host}/${settings.name}`;
  if (shared.key !== key || !shared.store) {
    shared.store = databaseStore(currentPool, {
      keepFor: isLocal(settings.host) ? 250 : 1500,
      copies: () => path.join(tmpdir(), "ititans-pictures", key.replace(/[^a-z0-9]+/gi, "-")),
    });
    shared.key = key;
  }
  return shared.store;
}

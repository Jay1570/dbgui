// Minimal connection manager: only demo functions. Expand for real pooling + SSH.
import mysql from "mysql2/promise";
import { Pool as PgPool } from "pg";
import Database from "better-sqlite3";

export type Conn = {
    id: string;
    engine: "postgres" | "mysql" | "sqlite";
    host?: string;
    port?: number;
    database?: string;
    username?: string;
    password?: string;
    filePath?: string;
};

export async function getClient(conn: Conn) {
    if (conn.engine === "postgres") {
        const pool = new PgPool({
            host: conn.host,
            port: conn.port,
            database: conn.database,
            user: conn.username,
            password: conn.password,
        });
        return {
            engine: "postgres",
            pool,
            cleanup: async () => {
                await pool.end();
            },
        };
    }
    if (conn.engine === "mysql") {
        const pool = await mysql.createPool({
            host: conn.host,
            port: conn.port,
            database: conn.database,
            user: conn.username,
            password: conn.password,
        });
        return {
            engine: "mysql",
            pool,
            cleanup: async () => {
                await pool.end();
            },
        };
    }
    if (conn.engine === "sqlite") {
        const db = new Database(conn.filePath || ":memory:");
        return {
            engine: "sqlite",
            db,
            cleanup: async () => {
                db.close();
            },
        };
    }
    throw new Error("Unknown engine");
}

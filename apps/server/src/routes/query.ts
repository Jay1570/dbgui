import { FastifyInstance } from "fastify";
import { z } from "zod";
import { getClient } from "../pool";

export default async function (fastify: FastifyInstance, opts: any) {
    fastify.post("/query", async (req, reply) => {
        // very small demo: expect JSON body with connection and sql
        const bodySchema = z.object({ connection: z.any(), sql: z.string() });
        const parsed = bodySchema.parse(req.body);
        const conn = parsed.connection;
        const sql = parsed.sql;

        const { engine, pool, db, cleanup } = await getClient(conn);
        try {
            if (engine === "postgres") {
                const client = await pool!.connect();
                try {
                    const r = await client.query(sql);
                    return r;
                } finally {
                    client.release();
                }
            }
            if (engine === "mysql") {
                const [rows] = await pool!.query(sql);
                return rows;
            }
            if (engine === "sqlite") {
                const stmt = db!.prepare(sql);
                const rows = stmt.all();
                return rows;
            }
        } finally {
            await cleanup();
        }
    });
}

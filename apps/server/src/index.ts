import Fastify from "fastify";
import cors from "@fastify/cors";
import queryRoute from "./routes/query";

const server = Fastify({ logger: true });
server.register(cors, { origin: true });

server.register(queryRoute, { prefix: "/api" });

const start = async () => {
    try {
        await server.listen({ port: 4000, host: "0.0.0.0" });
        server.log.info("Server listening on 4000");
    } catch (err) {
        server.log.error(err);
        process.exit(1);
    }
};

start();

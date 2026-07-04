import { createClient } from "redis";
import "dotenv/config";
const client = createClient({
  username: "default",
  password: process.env.REDIS_PASSWORD,
  socket: {
    host: "suit-judicious-rub-18717.db.redis.io",
    port: 19531,
  },
});
client.on("error", (err) => console.log("Redis Client Error", err));
await client.connect();
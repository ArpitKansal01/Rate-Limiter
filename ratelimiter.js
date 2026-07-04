import { ReasonPhrases, StatusCodes } from "http-status-codes";
import Redis from "ioredis";
import "dotenv/config";

const redis = new Redis(process.env.REDIS_URL);

redis.on("connect", () => {
  console.log("✅ Connected to Redis Memurai");
});

redis.on("error", (err) => {
  console.error("Redis Error:", err);
});

export const ratelimiter = async (req, res, next) => {
  const key = `rate:${req.ip}`;
  const limit = 5; //requests
  const window = 60; //seconds

  const current = await redis.incr(key);

  if (current === 1) {
    await redis.expire(key, window);
  }
  const ttl = await redis.ttl(key);

  if (current > limit) {
    return res.status(StatusCodes.TOO_MANY_REQUESTS).send({
      error: ReasonPhrases.TOO_MANY_REQUESTS,
      success: false,
      message: "Too many requests",
      retryAfter: ttl,
    });
  }

  next();
};

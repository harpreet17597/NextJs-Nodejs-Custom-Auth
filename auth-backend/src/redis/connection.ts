import { createClient } from "redis";

let redisClient = createClient({
  socket: { host: process.env.REDIS_HOST!, port: 6379 },
});

const initializeRedis = async () => {
  try {
    redisClient.on("error", (err) =>
      console.log("Error event occurred in redis", err)
    );
    await redisClient.connect();
    console.log("Redis connection successful 🚀🚀");
  } catch (error) {
    console.log("Error initializing redis:", error);
    throw error;
  }
};

export { redisClient, initializeRedis };

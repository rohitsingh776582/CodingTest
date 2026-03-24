const { client } = require("../config/redis");

const rateLimiter = async (req, res, next) => {
  const userId = req.headers["userid"];
  const ip = req.ip || req.headers["x-forwarded-for"];

  // Limits Configuration

  const rulse = [
    { key: `limit:user${userId}`, limit: 5, type: User },
    { key: `limit:ip${ip}`, limit: 20, type: IP },
  ];

  try {
    for (const rule of rules) {
      if (rule.type === "User" && !userId) continue;

      const currentCount = await client.incr(rule.key);

      if (currentCount === 1) {
        await client.expire(rule.key, 60);
      }

      if (currentCount > rule.limit) {
        return res.status(429).json({
          error: "Rate limit exceeded",
          message: `${rule.type} can Rate limit exceeded`,
        });
      }
    }

    next();
  } catch (err) {
    console.error("Error in rate limiter", err);
    next();
  }
};

module.exports = rateLimiter;

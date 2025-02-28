import app from "./app";
import { config } from "dotenv";
import { connectToDatabase } from "./mysql/connection";
import { initializeRedis } from "./redis/connection";

config();

const init = async () => {
  try {
    config();

    const myConfig = {
      port: process.env.PORT || 5000, // Default to 5000 if PORT is not set
      mysql: {
        password: process.env.MYSQL_PASSWORD,
        host: process.env.MYSQL_HOST || "mysql", // Default to "mysql"
        port: process.env.MYSQL_PORT || 3306, // Default to 3306
        user: process.env.MYSQL_USER || "root", // Default to "root"
        database: process.env.MYSQL_DATABASE || "test", // Default to "test"
      },
      jwt: {
        secretKey: process.env.JWT_SECRET_KEY,
      },
      encryption: {
        key: process.env.ENCRYPTION_KEY,
      },
      cookie: {
        secret: process.env.COOKIE_SECRET,
      },
      redis: {
        port: process.env.REDIS_PORT || 6379, // Default to 6379
        host: process.env.REDIS_HOST || "redis", // Default to "redis"
      },
      // Add other configurations as needed
    };

    // Log the configuration (carefully in production!)
    console.log("Configuration:", myConfig);

    // Or log individual parts:
    console.log("MySQL Host:", myConfig.mysql.host);
    console.log(
      "JWT Secret Key (development only - do not log in production!):",
      myConfig.jwt.secretKey
    );

    await connectToDatabase();
    await initializeRedis();
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () =>
      console.log("Application Server Listening On PORT: ", PORT)
    );
  } catch (error) {
    console.log("App initialization error: ", error);
    process.exit(1);
  }
};

init();

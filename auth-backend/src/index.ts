import app from "./app";
import { config } from "dotenv";
import { connectToDatabase } from "./mysql/connection";
import { initializeRedis } from "./redis/connection";

config();

const init = async () => {
  try {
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

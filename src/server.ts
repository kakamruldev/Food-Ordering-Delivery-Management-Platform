import app from "./app";
import config from "./config/config";
import { initDB } from "./database/db";


const main = async () => {
  initDB();
  app.listen(config.port, () => {
    console.log(`http://localhost:${config.port}`);
  });
};

main();

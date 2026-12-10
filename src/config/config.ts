import dotenv from "dotenv";
import path from "path";
dotenv.config({
  path: path.join(process.cwd(), ".env"),
});

const config = {
  port: process.env.PORT,
  connectionString: process.env.DATABASE_URL_POOLED as string,
  jwt_secret_token: process.env.SECRET_TOKEN as string,
};

export default config;

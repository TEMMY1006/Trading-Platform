
import dotenv from "dotenv";

dotenv.config();

const environment = {
  PORT: Number(process.env.PORT || 3000),

  NODE_ENV: process.env.NODE_ENV || "development",

  FRONTEND_URL:
    process.env.FRONTEND_URL || "http://localhost:5173",

  DATABASE: {
    HOST: process.env.DB_HOST || "localhost",
    PORT: Number(process.env.DB_PORT || 5432),
    NAME: process.env.DB_NAME || "coinpulse",
    USER: process.env.DB_USER || "postgres",
    PASSWORD: process.env.DB_PASSWORD
  }
};

export default environment;

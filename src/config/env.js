import "dotenv/config";

export const env = {
  port: process.env.PORT || 8080,
  mongoUrl: process.env.MONGO_URL,
};

if (!env.mongoUrl) {
  throw new Error("Falta MONGO_URL en el .env");
}
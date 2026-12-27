import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

dotenv.config({ path: fileURLToPath(new URL("./.env", import.meta.url)) });

export const { MONGO_URL, PORT, NODE_ENV } = process.env;

if (!MONGO_URL) throw new Error("MONGO_URL is not defined");

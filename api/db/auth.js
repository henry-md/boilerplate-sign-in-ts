import { Lucia, TimeSpan } from "lucia";
import { MongodbAdapter } from "@lucia-auth/adapter-mongodb";
import { MongoClient } from "mongodb";
import { MONGO_URL, NODE_ENV } from "../config.js";

// Create an async function to initialize the connection
export async function initializeLucia() {
  const client = new MongoClient(MONGO_URL);
  await client.connect();
  const db = client.db("auth-app");

  const adapter = new MongodbAdapter(
    db.collection("sessions"),
    db.collection("users")
  );

  return new Lucia(adapter, {
    sessionCookie: {
      attributes: {
        secure: NODE_ENV === "production",
        sameSite: "lax",
      },
    },
    sessionExpiresIn: new TimeSpan(60, "m"),
  });
}

import { MongoClient } from "mongodb";
import { attachDatabasePool } from "@vercel/functions";

const uri = process.env.MONGODB_URI as string;
if (!uri) throw new Error("MONGODB_URI is not set");

const options = {
  appName: "pizzahub-client",
  maxIdleTimeMS: 5000,
  serverSelectionTimeoutMS: 10000,
  maxPoolSize: 5,
  minPoolSize: 0,
};

const globalForMongo = globalThis as unknown as { _mongoClient?: MongoClient };

// Dev e HMR er jonno global cache, production e module-level (Vercel Fluid compute e instance reuse hoy)
const client = globalForMongo._mongoClient ?? new MongoClient(uri, options);
if (process.env.NODE_ENV !== "production") globalForMongo._mongoClient = client;

// Vercel er recommended helper: function suspend howar age idle connection
// thik moto release kore, tai "Topology is closed" asbe na
attachDatabasePool(client);

export { client };
export const db = client.db("pizzahub");
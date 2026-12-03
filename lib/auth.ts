import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const mongoUri = process.env.MONGODB_URI;
const authSecret = process.env.BETTER_AUTH_SECRET;
const authUrl = process.env.BETTER_AUTH_URL;

if (!mongoUri) {
  throw new Error("Missing MONGODB_URI environment variable.");
}

if (!authSecret) {
  throw new Error("Missing BETTER_AUTH_SECRET environment variable.");
}

if (!authUrl) {
  throw new Error("Missing BETTER_AUTH_URL environment variable.");
}

const globalForMongo = globalThis as typeof globalThis & {
  booknookMongoClient?: MongoClient;
};

const mongoClient =
  globalForMongo.booknookMongoClient ?? new MongoClient(mongoUri);

if (process.env.NODE_ENV !== "production") {
  globalForMongo.booknookMongoClient = mongoClient;
}

export const auth = betterAuth({
  baseURL: authUrl,
  secret: authSecret,
  database: mongodbAdapter(mongoClient.db("booknok"), {
    client: mongoClient,
  }),
  user: {
    modelName: "user",
  },
  emailAndPassword: {
    enabled: true,
  },
});

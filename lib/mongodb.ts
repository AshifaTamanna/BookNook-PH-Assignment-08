import { MongoClient } from "mongodb";

const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  throw new Error("Missing MONGODB_URI environment variable.");
}

const globalForMongo = globalThis as typeof globalThis & {
  booknookMongoClient?: MongoClient;
  booknookMongoConnection?: Promise<MongoClient>;
};

export const mongoClient =
  globalForMongo.booknookMongoClient ??
  new MongoClient(mongoUri, { maxPoolSize: 10 });
globalForMongo.booknookMongoClient = mongoClient;

export const database = mongoClient.db("booknok");

export async function connectMongo() {
  let connection = globalForMongo.booknookMongoConnection;
  if (!connection) {
    connection = mongoClient.connect();
    globalForMongo.booknookMongoConnection = connection;
  }

  try {
    await connection;
  } catch (error) {
    if (globalForMongo.booknookMongoConnection === connection) {
      globalForMongo.booknookMongoConnection = undefined;
    }
    throw error;
  }
}

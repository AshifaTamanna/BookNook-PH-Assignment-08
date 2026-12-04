import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { database, mongoClient } from "./mongodb";

const authSecret = process.env.BETTER_AUTH_SECRET;
const authUrl = process.env.BETTER_AUTH_URL;
const googleClientId = process.env.BETTER_AUTH_GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.BETTER_AUTH_GOOGLE_CLIENT_SECRET;

if (!authSecret) {
  throw new Error("Missing BETTER_AUTH_SECRET environment variable.");
}

if (!authUrl) {
  throw new Error("Missing BETTER_AUTH_URL environment variable.");
}

if (!googleClientId || !googleClientSecret) {
  throw new Error(
    "Missing BETTER_AUTH_GOOGLE_CLIENT_ID or BETTER_AUTH_GOOGLE_CLIENT_SECRET environment variable.",
  );
}

export const auth = betterAuth({
  baseURL: authUrl,
  secret: authSecret,
  database: mongodbAdapter(database, { client: mongoClient }),
  user: {
    modelName: "user",
    additionalFields: {
      phoneNumber: { type: "string", required: false, input: true },
      address: { type: "string", required: false, input: true },
    },
  },
  databaseHooks: {
    user: {
      update: {
        after: async (updatedUser) => {
          await database.collection("books").updateMany(
            { "addedBy.email": updatedUser.email },
            { $set: { "addedBy.name": updatedUser.name } },
          );
        },
      },
    },
  },
  emailAndPassword: {
    enabled: true,
  },
  plugins: [jwt()],
  session: {
    cookieCache: {
      enabled: true,
      strategy: "jwt",
      maxAge: 7 * 24 * 60 * 60,
    },
  },
  socialProviders: {
    google: {
      clientId: googleClientId,
      clientSecret: googleClientSecret,
    },
  },
});

import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const secret = process.env.BETTER_AUTH_SECRET;
const baseURL =
  process.env.BETTER_AUTH_URL || "http://localhost:3000";

if (!uri || !uri.startsWith("mongodb")) {
  throw new Error("MONGODB_URI is missing or invalid.");
}

if (!secret || secret.length < 32) {
  throw new Error(
    "BETTER_AUTH_SECRET must be set and at least 32 characters long."
  );
}

if (!baseURL) {
  throw new Error("BETTER_AUTH_URL is missing.");
}

const globalForMongo = globalThis;

const client =
  globalForMongo._mongoClient ||
  new MongoClient(uri);

if (!globalForMongo._mongoClient) {
  globalForMongo._mongoClient = client;
}

const db = client.db("suncart");

export const auth = betterAuth({
  database: mongodbAdapter(db),

  baseURL,

  secret,

  trustedOrigins: [
    "http://localhost:3000",
    "https://ph-a8-wfsi.vercel.app",
  ],

  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },

  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["google"],
    },
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    },
  },

  user: {
    additionalFields: {},
  },
});
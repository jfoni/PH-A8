import { betterAuth } from "better-auth";
import Database from "better-sqlite3";

export const auth = betterAuth({
  database: new Database("./suncart.db"),
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
  secret: process.env.BETTER_AUTH_SECRET || "suncart_super_secret_key_2026_assignment_8",
  emailAndPassword: {
    enabled: true,
  },
});
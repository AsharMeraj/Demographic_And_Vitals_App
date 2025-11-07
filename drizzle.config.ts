import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./app/db/schema/patientschema.ts", // path to your schema
  out: "./drizzle", // where migration files will go
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL as string,
  },
});

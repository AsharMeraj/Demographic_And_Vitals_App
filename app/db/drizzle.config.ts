import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./app/db/patientschema.ts", // or wherever your schema file is
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});

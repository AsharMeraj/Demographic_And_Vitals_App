import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./app/db/schema/patientschema.ts", // path to your schema
  out: "./drizzle", // where migration files will go
  dialect: "postgresql",
  dbCredentials: {
    url: "postgresql://neondb_owner:npg_jNC6J0lROeLv@ep-wild-firefly-a12vf5uv-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
  },
});

ALTER TABLE "vital_data" RENAME COLUMN "Respiratatory Rate" TO "id";--> statement-breakpoint
ALTER TABLE "vital_data" RENAME COLUMN "Pulse Rate 2" TO "Respiratory Rate";--> statement-breakpoint
ALTER TABLE "vital_data" RENAME COLUMN "Purfusion Index" TO "Perfusion Index";--> statement-breakpoint
ALTER TABLE "demographic_data" ADD COLUMN "id" integer PRIMARY KEY NOT NULL GENERATED ALWAYS AS IDENTITY (sequence name "demographic_data_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1);--> statement-breakpoint
ALTER TABLE "vital_data" DROP COLUMN "Respiratory Rate 2";
CREATE TABLE "demographic_data" (
	"id" serial PRIMARY KEY NOT NULL,
	"Timestamp" timestamp NOT NULL,
	"Phone Number" text,
	"First Name" text,
	"Last Name" text,
	"Date of birth" text,
	"Gender" text
);
--> statement-breakpoint
ALTER TABLE "vital_data" RENAME COLUMN "Time" TO "Timestamp";--> statement-breakpoint
ALTER TABLE "vital_data" RENAME COLUMN "Dia" TO "Diastolic";--> statement-breakpoint
ALTER TABLE "vital_data" RENAME COLUMN "Sys" TO "Systolic";--> statement-breakpoint
ALTER TABLE "vital_data" RENAME COLUMN "HR" TO "Heart Rate";--> statement-breakpoint
ALTER TABLE "vital_data" RENAME COLUMN "SpO2" TO "Oxygen";--> statement-breakpoint
ALTER TABLE "vital_data" RENAME COLUMN "PR" TO "Pulse Rate";--> statement-breakpoint
ALTER TABLE "vital_data" RENAME COLUMN "RR" TO "Respiratatory Rate";--> statement-breakpoint
ALTER TABLE "vital_data" RENAME COLUMN "T1" TO "Temperature";--> statement-breakpoint
ALTER TABLE "vital_data" RENAME COLUMN "T2" TO "Temperature 2";--> statement-breakpoint
ALTER TABLE "vital_data" RENAME COLUMN "TD" TO "Temperature Difference";--> statement-breakpoint
ALTER TABLE "vital_data" RENAME COLUMN "PI" TO "Purfusion Index";--> statement-breakpoint
ALTER TABLE "vital_data" RENAME COLUMN "PR_2" TO "Pulse Rate 2";--> statement-breakpoint
ALTER TABLE "vital_data" RENAME COLUMN "RR_2" TO "Respiratory Rate 2";--> statement-breakpoint
ALTER TABLE "vital_data" DROP COLUMN "created_at";
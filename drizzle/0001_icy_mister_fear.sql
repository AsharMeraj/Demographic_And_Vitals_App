ALTER TABLE "demographic_data" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
DROP TABLE "demographic_data" CASCADE;--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "Dia" SET DATA TYPE varchar(100);--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "Mean" SET DATA TYPE varchar(100);--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "Sys" SET DATA TYPE varchar(100);--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "HR" SET DATA TYPE varchar(100);--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "PVCs" SET DATA TYPE varchar(100);--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "ST_I" SET DATA TYPE varchar(100);--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "QT" SET DATA TYPE varchar(100);--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "QTc" SET DATA TYPE varchar(100);--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "QTc_alt" SET DATA TYPE varchar(100);--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "QT_HR" SET DATA TYPE varchar(100);--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "RR" SET DATA TYPE varchar(100);--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "T1" SET DATA TYPE varchar(100);--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "T2" SET DATA TYPE varchar(100);--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "TD" SET DATA TYPE varchar(100);--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "SpO2" SET DATA TYPE varchar(100);--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "PR" SET DATA TYPE varchar(100);--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "PI" SET DATA TYPE varchar(100);--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "PR_2" SET DATA TYPE varchar(100);--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "RR_2" SET DATA TYPE varchar(100);--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "created_at" SET DATA TYPE varchar(100);--> statement-breakpoint
ALTER TABLE "vital_data" ALTER COLUMN "created_at" DROP DEFAULT;
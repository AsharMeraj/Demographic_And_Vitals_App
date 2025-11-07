CREATE TABLE "demographic_data" (
	"id" serial PRIMARY KEY NOT NULL,
	"timestamp" timestamp NOT NULL,
	"phone_number" text,
	"first_name" text,
	"last_name" text,
	"date_of_birth" text,
	"gender" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "vital_data" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "vital_data_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"Time" varchar(100),
	"Dia" numeric,
	"Mean" numeric,
	"Sys" numeric,
	"HR" numeric,
	"PVCs" numeric,
	"ST_I" numeric,
	"QT" numeric,
	"QTc" numeric,
	"QTc_alt" numeric,
	"QT_HR" numeric,
	"RR" numeric,
	"T1" numeric,
	"T2" numeric,
	"TD" numeric,
	"SpO2" numeric,
	"PR" numeric,
	"PI" numeric,
	"PR_2" numeric,
	"RR_2" numeric,
	"created_at" timestamp DEFAULT now()
);

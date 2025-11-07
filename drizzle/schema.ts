import { pgTable, serial, timestamp, text, integer, varchar, numeric } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const demographicData = pgTable("demographic_data", {
	id: serial().primaryKey().notNull(),
	timestamp: timestamp("Timestamp", { mode: 'string' }).notNull(),
	phoneNumber: text("Phone Number"),
	firstName: text("First Name"),
	lastName: text("Last Name"),
	dateOfBirth: text("Date of birth"),
	gender: text("Gender"),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
});

export const vitalData = pgTable("vital_data", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "vital_data_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	time: varchar("Time", { length: 100 }),
	dia: numeric("Dia"),
	mean: numeric("Mean"),
	sys: numeric("Sys"),
	hr: numeric("HR"),
	pvCs: numeric("PVCs"),
	stI: numeric("ST_I"),
	qt: numeric("QT"),
	qtc: numeric("QTc"),
	qtcAlt: numeric("QTc_alt"),
	qtHr: numeric("QT_HR"),
	rr: numeric("RR"),
	t1: numeric("T1"),
	t2: numeric("T2"),
	td: numeric("TD"),
	spO2: numeric("SpO2"),
	pr: numeric("PR"),
	pi: numeric("PI"),
	pr2: numeric("PR_2"),
	rr2: numeric("RR_2"),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow(),
});

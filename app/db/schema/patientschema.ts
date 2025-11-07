import { pgTable, varchar, integer, numeric, timestamp, serial, text } from "drizzle-orm/pg-core";


export const vital_data = pgTable("vital_data", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  Timestamp: varchar("Timestamp", { length: 100 }),   // timestamp stored as string
  Diastolic: varchar("Diastolic", { length: 100 }),
  Mean: varchar("Mean", { length: 100 }),
  Systolic: varchar("Systolic", { length: 100 }),
  Heart_Rate: varchar("Heart Rate", { length: 100 }),
  Oxygen: varchar("Oxygen", { length: 100 }),
  Pulse_Rate: varchar("Pulse Rate", { length: 100 }),
  Respiratory_Rate: varchar("Respiratory Rate", { length: 100 }),
  Temperature: varchar("Temperature", { length: 100 }),
  PVCs: varchar("PVCs", { length: 100 }),
  ST_I: varchar("ST_I", { length: 100 }),
  QT: varchar("QT", { length: 100 }),
  QTc: varchar("QTc", { length: 100 }),
  QTc_alt: varchar("QTc_alt", { length: 100 }),
  QT_HR: varchar("QT_HR", { length: 100 }),
  Temperature_2: varchar("Temperature 2", { length: 100 }),
  Temperature_Difference: varchar("Temperature Difference", { length: 100 }),
  Perfusion_Index: varchar("Perfusion Index", { length: 100 }),
});


export const demographic_data = pgTable("demographic_data", {
  // id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  Timestamp: timestamp("Timestamp").notNull(),
  Phone_Number: text("Phone Number"),
  First_Name: text("First Name"),
  Last_Name: text("Last Name"),
  Date_of_birth: text("Date of birth"), 
  Gender: text("Gender"),
});


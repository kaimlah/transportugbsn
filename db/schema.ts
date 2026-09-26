import { pgTable, serial, text, integer, date, timestamp } from "drizzle-orm/pg-core";

export const reservations = pgTable("reservations", {
  id: serial().primaryKey(),
  reservationCode: text("reservation_code").notNull().unique(),
  prenom: text().notNull(),
  nom: text().notNull(),
  email: text().notNull(),
  telephone: text().notNull(),
  dateVoyage: date("date_voyage").notNull(),
  lieuDepart: text("lieu_depart").notNull(),
  horaire: text().notNull(),
  montant: integer().notNull(),
  statut: text().notNull().default("En attente"),
  createdAt: timestamp("created_at").defaultNow(),
});

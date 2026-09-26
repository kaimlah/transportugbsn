CREATE TABLE "reservations" (
	"id" serial PRIMARY KEY,
	"reservation_code" text NOT NULL UNIQUE,
	"prenom" text NOT NULL,
	"nom" text NOT NULL,
	"email" text NOT NULL,
	"telephone" text NOT NULL,
	"date_voyage" date NOT NULL,
	"lieu_depart" text NOT NULL,
	"horaire" text NOT NULL,
	"montant" integer NOT NULL,
	"statut" text DEFAULT 'En attente' NOT NULL,
	"created_at" timestamp DEFAULT now()
);

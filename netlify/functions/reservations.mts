import type { Config, Context } from "@netlify/functions";
import { desc, eq } from "drizzle-orm";
import { db } from "../../db/index.js";
import { reservations } from "../../db/schema.js";

function generateCode() {
  return "NSN-" + Date.now().toString(36).toUpperCase().slice(-6);
}

export default async (req: Request, context: Context) => {
  const id = context.params.id;

  if (req.method === "GET") {
    const all = await db.select().from(reservations).orderBy(desc(reservations.createdAt));
    return Response.json(all);
  }

  if (req.method === "POST") {
    const body = await req.json();
    const { prenom, nom, email, telephone, dateVoyage, lieuDepart, horaire, montant } = body;

    if (!prenom || !nom || !email || !telephone || !dateVoyage || !lieuDepart || !horaire || !montant) {
      return Response.json({ error: "Champs manquants" }, { status: 400 });
    }

    const [created] = await db
      .insert(reservations)
      .values({
        reservationCode: generateCode(),
        prenom,
        nom,
        email,
        telephone,
        dateVoyage,
        lieuDepart,
        horaire,
        montant,
      })
      .returning();

    return Response.json(created, { status: 201 });
  }

  if (req.method === "PATCH" && id) {
    const { statut } = await req.json();
    if (!["Confirmé", "En attente", "Annulé"].includes(statut)) {
      return Response.json({ error: "Statut invalide" }, { status: 400 });
    }

    const [updated] = await db
      .update(reservations)
      .set({ statut })
      .where(eq(reservations.reservationCode, id))
      .returning();

    if (!updated) {
      return Response.json({ error: "Réservation introuvable" }, { status: 404 });
    }

    return Response.json(updated);
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config: Config = {
  path: ["/api/reservations", "/api/reservations/:id"],
};

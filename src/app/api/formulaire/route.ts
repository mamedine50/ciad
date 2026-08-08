import { NextResponse } from "next/server";
import { Resend } from "resend";
import { echapper } from "@/lib/texte";

export const runtime = "nodejs";

/** Champs autorisés, dans l'ordre d'affichage dans l'email reçu. */
const CHAMPS: Record<string, string> = {
  type: "Type de demande",
  nom: "Nom et prénom",
  email: "Email",
  telephone: "Téléphone",
  pays: "Pays de résidence",
  organisation: "Organisation",
  profession: "Fonction / spécialité",
  domaine: "Domaine d'intervention",
  sujet: "Sujet",
  message: "Message",
};

const LIMITE = 4000;

type Corps = Record<string, unknown>;

function nettoyer(corps: Corps) {
  const donnees: Record<string, string> = {};
  for (const cle of Object.keys(CHAMPS)) {
    const valeur = corps[cle];
    if (typeof valeur === "string" && valeur.trim()) {
      donnees[cle] = valeur.trim().slice(0, LIMITE);
    }
  }
  return donnees;
}

function corpsHtml(donnees: Record<string, string>, titre: string) {
  const lignes = Object.entries(CHAMPS)
    .filter(([cle]) => donnees[cle])
    .map(
      ([cle, libelle]) => `
        <tr>
          <td style="padding:8px 14px;background:#f7f5ef;border:1px solid #ece8dd;font-weight:600;color:#0b4425;white-space:nowrap;vertical-align:top">${libelle}</td>
          <td style="padding:8px 14px;border:1px solid #ece8dd;color:#16241c">${echapper(donnees[cle]).replace(/\n/g, "<br>")}</td>
        </tr>`,
    )
    .join("");

  return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto">
    <div style="background:#0b4425;padding:20px 24px">
      <h1 style="margin:0;color:#fff;font-size:18px">CIAD — ${echapper(titre)}</h1>
      <p style="margin:6px 0 0;color:#d9ab2b;font-size:12px;letter-spacing:1px;text-transform:uppercase">
        Coalition des Ingénieurs Africains pour le Développement
      </p>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:14px;margin-top:16px">${lignes}</table>
    <p style="margin-top:18px;color:#4a5952;font-size:12px">
      Message envoyé depuis le formulaire du site ciad-africa.org.
    </p>
  </div>`;
}

export async function POST(requete: Request) {
  let corps: Corps;
  try {
    corps = (await requete.json()) as Corps;
  } catch {
    return NextResponse.json({ erreur: "Requête invalide." }, { status: 400 });
  }

  // Piège à robots : un champ masqué qu'un humain ne remplit jamais.
  if (typeof corps.site === "string" && corps.site.trim()) {
    return NextResponse.json({ ok: true });
  }

  const donnees = nettoyer(corps);

  if (!donnees.nom || !donnees.email || !donnees.message) {
    return NextResponse.json(
      { erreur: "Nom, email et message sont obligatoires." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(donnees.email)) {
    return NextResponse.json({ erreur: "Adresse email invalide." }, { status: 400 });
  }

  const titre =
    donnees.type === "adhesion" ? "Nouvelle demande d'adhésion" : "Nouveau message de contact";

  const cle = process.env.RESEND_API_KEY;
  const destinataire = process.env.CIAD_MAIL_TO ?? "info@ciad-africa.org";
  const expediteur = process.env.CIAD_MAIL_FROM ?? "CIAD <onboarding@resend.dev>";

  // Sans clé configurée (développement local), on journalise sans faire échouer le formulaire.
  if (!cle) {
    console.warn("[CIAD] RESEND_API_KEY absente — formulaire reçu mais non envoyé :", donnees);
    return NextResponse.json({ ok: true, envoye: false });
  }

  try {
    const resend = new Resend(cle);
    const { error } = await resend.emails.send({
      from: expediteur,
      to: [destinataire],
      replyTo: donnees.email,
      subject: `[CIAD] ${titre} — ${donnees.nom}`,
      html: corpsHtml(donnees, titre),
    });

    if (error) {
      console.error("[CIAD] Échec d'envoi Resend :", error);
      return NextResponse.json(
        { erreur: "L'envoi a échoué. Merci de réessayer ou de nous écrire directement." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, envoye: true });
  } catch (e) {
    console.error("[CIAD] Erreur inattendue lors de l'envoi :", e);
    return NextResponse.json(
      { erreur: "L'envoi a échoué. Merci de réessayer ou de nous écrire directement." },
      { status: 500 },
    );
  }
}

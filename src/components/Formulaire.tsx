"use client";

import { useState } from "react";
import { domaines, organisation, typesAdhesion } from "@/data/contenu";
import { IconeCheck, IconeFleche } from "./Icones";

type Etat = "repos" | "envoi" | "succes" | "erreur";

const paysFrequents = [
  "Côte d'Ivoire",
  "Sénégal",
  "Cameroun",
  "Nigeria",
  "Ghana",
  "Mali",
  "Burkina Faso",
  "Bénin",
  "Togo",
  "Guinée",
  "Maroc",
  "Algérie",
  "Tunisie",
  "Égypte",
  "Kenya",
  "Afrique du Sud",
  "RD Congo",
  "Congo",
  "Gabon",
  "Niger",
  "Tchad",
  "Rwanda",
  "Éthiopie",
  "Tanzanie",
  "France",
  "Canada",
  "États-Unis",
  "Belgique",
  "Royaume-Uni",
  "Allemagne",
  "Autre",
];

const champ =
  "w-full rounded-lg border border-ivoire-300 bg-white px-4 py-3 text-sm text-encre outline-none transition placeholder:text-encre-doux/60 focus:border-or-500 focus:ring-2 focus:ring-or-200";
const label = "block text-sm font-semibold text-ciad-900";

export default function Formulaire({ type }: { type: "adhesion" | "contact" }) {
  const [etat, setEtat] = useState<Etat>("repos");
  const [message, setMessage] = useState("");

  async function envoyer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEtat("envoi");
    setMessage("");

    const donnees = Object.fromEntries(new FormData(e.currentTarget).entries());

    try {
      const reponse = await fetch("/api/formulaire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...donnees, type }),
      });
      const resultat = await reponse.json();

      if (!reponse.ok) {
        setEtat("erreur");
        setMessage(resultat?.erreur ?? "Une erreur est survenue. Merci de réessayer.");
        return;
      }

      setEtat("succes");
    } catch {
      setEtat("erreur");
      setMessage("Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.");
    }
  }

  if (etat === "succes") {
    return (
      <div className="rounded-2xl border border-ciad-200 bg-ciad-50 p-10 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-ciad-600 text-white">
          <IconeCheck className="h-7 w-7" />
        </span>
        <h3 className="mt-5 font-titre text-xl text-ciad-900">
          {type === "adhesion" ? "Votre demande est bien enregistrée" : "Votre message est parti"}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-encre-doux">
          {type === "adhesion"
            ? "Le secrétariat de la CIAD revient vers vous pour finaliser votre adhésion et vous orienter vers le groupe de travail correspondant à votre domaine."
            : "Nous vous répondons dans les meilleurs délais à l'adresse indiquée."}
        </p>
        <button
          type="button"
          onClick={() => setEtat("repos")}
          className="mt-6 text-sm font-semibold text-or-700 underline underline-offset-4"
        >
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={envoyer} className="space-y-5">
      {/* Piège à robots : masqué visuellement et pour les lecteurs d'écran. */}
      <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
        <label htmlFor="site">Ne pas remplir</label>
        <input id="site" name="site" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nom" className={label}>
            Nom et prénom <span className="text-or-600">*</span>
          </label>
          <input id="nom" name="nom" type="text" required autoComplete="name" className={`mt-2 ${champ}`} />
        </div>
        <div>
          <label htmlFor="email" className={label}>
            Adresse email <span className="text-or-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={`mt-2 ${champ}`}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="telephone" className={label}>
            Téléphone
          </label>
          <input
            id="telephone"
            name="telephone"
            type="tel"
            autoComplete="tel"
            placeholder="+225 ..."
            className={`mt-2 ${champ}`}
          />
        </div>
        <div>
          <label htmlFor="pays" className={label}>
            Pays de résidence
          </label>
          <select id="pays" name="pays" defaultValue="" className={`mt-2 ${champ}`}>
            <option value="" disabled>
              Sélectionnez un pays
            </option>
            {paysFrequents.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
      </div>

      {type === "adhesion" ? (
        <>
          <div>
            <span className={label}>Type d&apos;adhésion</span>
            <div className="mt-2 grid gap-3 sm:grid-cols-3">
              {typesAdhesion.map((t, i) => (
                <label
                  key={t.cle}
                  className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-ivoire-300 bg-white p-4 transition has-[:checked]:border-or-500 has-[:checked]:bg-or-50"
                >
                  <input
                    type="radio"
                    name="sujet"
                    value={t.titre}
                    defaultChecked={i === 0}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-or-600)]"
                  />
                  <span>
                    <span className="block text-sm font-semibold text-ciad-900">{t.titre}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-encre-doux">
                      {t.profil}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="profession" className={label}>
                Fonction / spécialité
              </label>
              <input
                id="profession"
                name="profession"
                type="text"
                placeholder="Ingénieur génie civil, énergéticien..."
                className={`mt-2 ${champ}`}
              />
            </div>
            <div>
              <label htmlFor="organisation" className={label}>
                Organisation / établissement
              </label>
              <input id="organisation" name="organisation" type="text" className={`mt-2 ${champ}`} />
            </div>
          </div>

          <div>
            <label htmlFor="domaine" className={label}>
              Domaine d&apos;intervention souhaité
            </label>
            <select id="domaine" name="domaine" defaultValue="" className={`mt-2 ${champ}`}>
              <option value="" disabled>
                Sélectionnez un domaine
              </option>
              {domaines.map((d) => (
                <option key={d.slug} value={d.nom}>
                  {d.nom}
                </option>
              ))}
              <option value="Plusieurs domaines">Plusieurs domaines</option>
            </select>
          </div>
        </>
      ) : (
        <div>
          <label htmlFor="sujet" className={label}>
            Sujet
          </label>
          <select id="sujet" name="sujet" defaultValue="Demande d'information" className={`mt-2 ${champ}`}>
            {[
              "Demande d'information",
              "Demande d'expertise technique",
              "Partenariat",
              "Presse et communication",
              "Adhésion",
              "Autre",
            ].map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label htmlFor="message" className={label}>
          {type === "adhesion" ? "Présentez-vous en quelques lignes" : "Votre message"}{" "}
          <span className="text-or-600">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          maxLength={4000}
          placeholder={
            type === "adhesion"
              ? "Parcours, expérience, motivation à rejoindre la coalition..."
              : "Décrivez votre demande."
          }
          className={`mt-2 resize-y ${champ}`}
        />
      </div>

      <p className="text-xs leading-relaxed text-encre-doux">
        Les informations transmises sont utilisées uniquement pour traiter votre demande et ne sont
        jamais cédées à des tiers. Vous pouvez demander leur suppression à tout moment en écrivant à{" "}
        <a href={`mailto:${organisation.email}`} className="text-or-700 underline underline-offset-2">
          {organisation.email}
        </a>
        .
      </p>

      {etat === "erreur" && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={etat === "envoi"}
        className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-or-500 px-6 py-3.5 text-sm font-bold tracking-wide text-ciad-950 uppercase transition hover:bg-or-400 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {etat === "envoi"
          ? "Envoi en cours..."
          : type === "adhesion"
            ? "Envoyer ma demande d'adhésion"
            : "Envoyer le message"}
        {etat !== "envoi" && <IconeFleche className="h-4 w-4" />}
      </button>
    </form>
  );
}

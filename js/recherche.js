const formulaire = document.querySelector(".page-erreur__recherche");
const champ = formulaire.elements.q;
const resultats = document.querySelector("#recherche-resultats");
const etat = document.querySelector("#recherche-etat");

const pages = [
  ["Accueil", "/index.html", "Dévers escalade bloc adhésion débuter séance essai"],
  ["Les cours", "/cours.html", "catalogue créneaux horaires tarifs enfants ados adultes familles"],
  ["Petits grimpeurs", "/petits-grimpeurs.html", "cours enfants mercredi découverte"],
  ["Technique et lecture de bloc", "/technique-lecture-bloc.html", "cours adultes jeudi progression"],
  ["L’association", "/l-association.html", "histoire salle équipe bénévoles partenaires"],
  ["Contact", "/contact.html", "adresse horaires téléphone courriel itinéraire inscription"],
  ["Mentions légales", "/mentions-legales.html", "crédits données personnelles hébergement"],
];

function normaliser(texte) {
  return texte.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

function chercher() {
  const mots = normaliser(champ.value).match(/[a-z0-9]+/g) || [];
  const liens = mots.length ? pages.filter(([titre, , motsCles]) => {
    const texte = normaliser(titre + " " + motsCles);
    return mots.every((mot) => texte.includes(mot));
  }) : [];
  resultats.replaceChildren();
  for (const [titre, url] of liens) {
    const entree = document.createElement("li");
    const lien = document.createElement("a");
    lien.href = url;
    lien.textContent = titre;
    entree.append(lien);
    resultats.append(entree);
  }
  resultats.hidden = liens.length === 0;
  etat.hidden = false;
  etat.textContent = liens.length > 1 ? `${liens.length} pages trouvées.`
    : liens.length === 1 ? "1 page trouvée." : "Aucune page trouvée.";
}

formulaire.addEventListener("submit", (event) => {
  event.preventDefault();
  chercher();
});

const recherche = new URLSearchParams(location.search).get("q");
if (recherche) {
  champ.value = recherche;
  chercher();
}

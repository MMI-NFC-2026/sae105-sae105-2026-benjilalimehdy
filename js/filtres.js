const formulaire = document.querySelector(".filtres-cours");
const cartes = document.querySelectorAll(".catalogue-cours article");
const compteur = document.querySelector("#compteur-cours");
const publicChoisi = formulaire.elements.public;
const niveauChoisi = formulaire.elements.niveau;

function filtrerCours() {
  let total = 0;
  cartes.forEach((carte) => {
    const publics = carte.dataset.public.split(" ");
    const visible = (!publicChoisi.value || publics.includes(publicChoisi.value))
      && (!niveauChoisi.value || carte.dataset.niveau === niveauChoisi.value);
    carte.parentElement.hidden = !visible;
    if (visible) total += 1;
  });
  compteur.textContent = total === 0 ? "Aucun cours ne correspond aux filtres."
    : total === 1 ? "1 cours cette saison" : `${total} cours cette saison`;
}

const criteres = new URLSearchParams(location.search);
for (const champ of [publicChoisi, niveauChoisi]) {
  const valeur = criteres.get(champ.name);
  if ([...champ.options].some((option) => option.value === valeur)) champ.value = valeur;
}

formulaire.addEventListener("submit", (event) => {
  event.preventDefault();
  filtrerCours();
});
filtrerCours();

const liste = document.querySelector("#carrousel-cours");
const commandes = document.querySelector(".cours-saison__commandes");
const boutons = [...commandes.querySelectorAll("button")];
const mouvementReduit = matchMedia("(prefers-reduced-motion: reduce)");

function actualiserCommandes() {
  const fin = liste.scrollWidth - liste.clientWidth;
  commandes.hidden = fin <= 1;
  boutons[0].disabled = liste.scrollLeft <= 1;
  boutons[1].disabled = liste.scrollLeft >= fin - 1;
}

commandes.addEventListener("click", (event) => {
  const bouton = event.target.closest("button");
  if (!bouton) return;
  const premier = liste.firstElementChild;
  const pas = liste.children[1].offsetLeft - premier.offsetLeft;
  liste.scrollBy({
    left: pas * Number(bouton.dataset.pas),
    behavior: mouvementReduit.matches ? "instant" : "smooth",
  });
});

liste.addEventListener("scroll", actualiserCommandes, { passive: true });
new ResizeObserver(actualiserCommandes).observe(liste);
actualiserCommandes();

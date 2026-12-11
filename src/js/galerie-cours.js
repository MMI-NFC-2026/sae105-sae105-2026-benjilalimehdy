// Pages : /petits-grimpeurs.html et /technique-lecture-bloc.html
const visionneuse = document.querySelector('.visionneuse');
const photos = Array.from(document.querySelectorAll('.photo-agrandissable'));

if (visionneuse && typeof visionneuse.showModal === 'function' && photos.length) {
  const image = visionneuse.querySelector('img');
  const legende = visionneuse.querySelector('figcaption');
  const fermer = visionneuse.querySelector('[data-fermer]');
  const statut = visionneuse.querySelector('[role="status"]');
  let index = 0;
  let ouverture;

  function afficher(numero) {
    index = (numero + photos.length) % photos.length;
    const lien = photos[index];
    image.alt = lien.querySelector('img').alt;
    image.src = lien.href;
    legende.textContent = lien.closest('figure')?.querySelector('figcaption')?.textContent.trim() || '';
    legende.hidden = !legende.textContent;
    statut.textContent = 'Photo ' + (index + 1) + ' sur ' + photos.length + ' : ' + image.alt;
  }

  photos.forEach((lien, numero) => {
    lien.setAttribute('aria-haspopup', 'dialog');
    lien.setAttribute('aria-label', 'Agrandir : ' + lien.querySelector('img').alt);
    lien.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      ouverture = lien;
      visionneuse.showModal();
      afficher(numero);
    });
  });

  fermer.addEventListener('click', () => visionneuse.close());
  visionneuse.querySelector('[data-precedente]').addEventListener('click', () => afficher(index - 1));
  visionneuse.querySelector('[data-suivante]').addEventListener('click', () => afficher(index + 1));
  visionneuse.addEventListener('close', () => ouverture.focus({ preventScroll: true }));
  visionneuse.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      afficher(index + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
}

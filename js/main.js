// Numéro WhatsApp de la Ligue, au format international sans « + » ni espaces
const WHATSAPP = '243841684570';

// ===== Menu sur téléphone =====
const burger = document.querySelector('.burger');
const menu = document.querySelector('#menu');

function ouvrirMenu(ouvert) {
  menu.classList.toggle('is-open', ouvert);
  burger.setAttribute('aria-expanded', String(ouvert));
  burger.textContent = ouvert ? 'Fermer' : 'Menu';
}

burger.addEventListener('click', () => ouvrirMenu(!menu.classList.contains('is-open')));
menu.addEventListener('click', (e) => {
  if (e.target.closest('a')) ouvrirMenu(false);
});

// ===== Onglets de la devise =====
const devise = {
  engager: {
    titre: 'Engager les jeunes et les bonnes volontés',
    texte: 'Réunir des membres, des partenaires et des amis de la solidarité autour d’un même idéal humanitaire. Chaque présence compte, chaque idée est importante.',
    image: 'images/table.jpg',
    alt: 'Des membres partagent un repas autour d’une table',
  },
  former: {
    titre: 'Former la relève',
    texte: 'Encadrer et responsabiliser les jeunes, promouvoir l’éducation, la formation professionnelle et le développement des compétences.',
    image: 'images/dialogue.jpg',
    alt: 'Des jeunes participent à un atelier',
  },
  soutenir: {
    titre: 'Soutenir ceux qui en ont besoin',
    texte: 'Être aux côtés des enfants orphelins, des femmes vulnérables, des familles démunies et des ménages qui luttent contre la faim.',
    image: 'images/tasses.jpg',
    alt: 'Des enfants lèvent des gobelets de couleur',
  },
  transformer: {
    titre: 'Transformer les communautés',
    texte: 'Promouvoir la paix, la cohésion sociale et la solidarité pour bâtir une société plus juste.',
    image: 'images/communautaire.jpg',
    alt: 'Des habitants sèment ensemble dans un champ',
  },
};

const onglets = document.querySelectorAll('.tabs button');
const deviseTitre = document.querySelector('#devise-titre');
const deviseTexte = document.querySelector('#devise-texte');
const deviseImage = document.querySelector('#devise-image');

onglets.forEach((onglet) => {
  onglet.addEventListener('click', () => {
    const verbe = devise[onglet.dataset.verbe];
    onglets.forEach((o) => o.setAttribute('aria-pressed', String(o === onglet)));
    deviseTitre.textContent = verbe.titre;
    deviseTexte.textContent = verbe.texte;
    deviseImage.src = verbe.image;
    deviseImage.alt = verbe.alt;
  });
});

// ===== Formulaire : ouvre WhatsApp avec le message déjà rédigé =====
const formulaire = document.querySelector('#formulaire');
const statut = document.querySelector('#form-statut');

formulaire.addEventListener('submit', (e) => {
  e.preventDefault();
  const d = new FormData(formulaire);
  const message = [
    'Bonjour, je vous écris depuis votre site.',
    `Nom : ${d.get('nom')}`,
    `Contact : ${d.get('coordonnees')}`,
    `Demande : ${d.get('sujet')}`,
    '',
    d.get('message'),
  ].join('\n');
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  statut.textContent = 'WhatsApp s’ouvre avec votre message : il reste à appuyer sur Envoyer.';
});

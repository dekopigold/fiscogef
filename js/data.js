/* =========================================================
   FISCOGEF EXPERTISE — tout le contenu modifiable du site est ici.
   Pour changer un numéro, un texte ou une question : modifiez ce
   fichier puis enregistrez. Ne touchez pas aux autres fichiers.
   « à confirmer » = information pas encore donnée par le client.
   Source des infos : affiche du cabinet (novembre 2026) et publication TikTok
   du cabinet sur l'installation de logiciels (décembre 2026).
   ========================================================= */

const SITE = {
  nom: 'FISCOGEF Expertise',
  agrement: 'Agrément par arrêté N°2020/020/METFIP/CAB/SG/SE-CPO',
  // Forme juridique et immatriculation (en-tête des visuels TikTok du cabinet)
  mentions: 'Cabinet FISCOGEF Expertise SARL U\nRCCM TG-LFW-01-2024-M-10536\nN° CFE 06922PM2017/2024',
  // Numéro WhatsApp au format international SANS + ni espaces (à confirmer : lequel des deux est sur WhatsApp)
  whatsapp: '22893354003',
  telephone1: '+228 93 35 40 03',
  telephone2: '+228 93 76 88 39',
  tel1Lien: '+22893354003',
  tel2Lien: '+22893768839',
  email: 'contact@fiscogefexpertise.com',
  siteWeb: 'fiscogefexpertise.com',
  academie: 'academy.fiscogefexpertise.com',
  ville: 'Lomé',
  quartier: 'Adidogomé',
  adresse: 'Adidogomé Doganto, dans la 1ère voie avant le Super Marché « Le Champion », Lomé',
  adresseCourte: 'Adidogomé Doganto, Lomé',
  carte: 'https://www.google.com/maps/search/?api=1&query=Adidogom%C3%A9+Doganto+Lom%C3%A9',
  // Horaires : tant que c'est « à confirmer », la ligne n'apparaît pas sur le site.
  // Exemple : 'Lun – Ven : 8h – 18h · Sam : 9h – 13h'
  horaires: 'à confirmer',
  // Réseaux : TikTok trouvé le 08/12/2026 (@fiscogef_expertise) ; les autres liens sont à donner par le client.
  // Seuls les liens remplis s'affichent (adresse complète du profil, pas l'accueil du réseau).
  reseaux: { facebook: '', instagram: '', tiktok: 'https://www.tiktok.com/@fiscogef_expertise', linkedin: '' },
  url: 'https://dekopigold.github.io/fiscogef/',
  // Pied de page « Réalisation : … » (nom affiché + lien)
  portfolio: 'https://produits.pierredegboevi.com',
  realisation: 'DEKOPI GOLD'
};

/* Repères sous les boutons de l'accueil (rester factuel : pas de « 100 % » ni de « zéro pénalité ») */
const REPERES = [
  'Cabinet agréé par arrêté (2020)',
  'Normes SYSCOHADA révisé',
  'Devis sur WhatsApp'
];

/* Les 4 engagements de l'affiche */
const AVANTAGES = [
  { icone: 'bouclier', titre: 'Éviter les pénalités coûteuses', texte: 'Des états financiers remis dans les délais, pour ne pas payer d\'amendes évitables.' },
  { icone: 'loupe', titre: 'Transparence et fiabilité', texte: 'Des comptes clairs, que vous pouvez montrer à votre banque, à vos associés et à l\'administration.' },
  { icone: 'horloge', titre: 'Gain de temps', texte: 'Vous gardez votre temps pour votre activité, nous nous occupons de vos comptes.' },
  { icone: 'coche', titre: 'Service rapide et conforme', texte: 'Un travail rapide, conforme aux normes en vigueur.' }
];

/* Prestations. « confirme: false » affiche « à confirmer » sur la carte. */
const SERVICES = [
  { icone: 'document', titre: 'États financiers', texte: 'Établissement et mise en conformité de vos états financiers annuels, pour éviter les pénalités.', confirme: true },
  { icone: 'chapeau', titre: 'Académie FISCOGEF', texte: 'Des formations proposées sur academy.fiscogefexpertise.com.', confirme: true, lien: 'https://academy.fiscogefexpertise.com', lienTexte: 'Voir les formations →' },
  { icone: 'calcul', titre: 'Comptabilité et fiscalité', texte: 'Tenue de comptabilité, déclarations fiscales et sociales, conseil.', confirme: false },
  { icone: 'ordi', titre: 'Installation de logiciels', texte: 'Installation et configuration des logiciels adaptés à votre activité, avec un suivi personnalisé.', confirme: true, lien: 'https://www.tiktok.com/@fiscogef_expertise/photo/7706134544512027922', lienTexte: 'Voir sur TikTok →' }
];

/* Comment se passe la prise de contact */
const ETAPES = [
  { titre: 'Vous nous écrivez', texte: 'Un message sur WhatsApp ou un appel. Dites-nous quelle est votre activité.' },
  { titre: 'Nous échangeons', texte: 'Nous voyons ensemble ce qu\'il faut produire et à quelle date.' },
  { titre: 'Vous êtes en règle', texte: 'Vos états financiers sont prêts et conformes aux normes en vigueur.' }
];

/* Types de besoin proposés dans le formulaire */
const BESOINS = ['États financiers', 'Formation (Académie)', 'Comptabilité / fiscalité', 'Installation de logiciels', 'Autre demande'];

const FAQ = [
  { q: 'Comment contacter FISCOGEF Expertise ?', r: 'Par WhatsApp ou par téléphone au +228 93 35 40 03 ou au +228 93 76 88 39, ou par e-mail à contact@fiscogefexpertise.com.' },
  { q: 'Où se trouve le cabinet ?', r: 'À Adidogomé Doganto, Lomé, dans la 1ère voie avant le Super Marché « Le Champion ».' },
  { q: 'Pourquoi confier mes états financiers à un cabinet ?', r: 'Pour les remettre à temps, avec des comptes fiables et conformes aux normes en vigueur, et éviter ainsi les pénalités.' },
  { q: 'Combien coûte une prestation ?', r: 'Le prix dépend de votre activité et du travail à faire. Écrivez-nous sur WhatsApp : nous vous répondons avec un devis.' },
  { q: 'Proposez-vous des formations ?', r: 'Oui, sur academy.fiscogefexpertise.com.' }
];

import { Evenement } from '../modeles/evenement';

export const EVENEMENTS_INITIAUX: Evenement[] = [
  {
    id: 1,
    titre: 'Atelier Initiation Arduino & Capteurs',
    description:
      'Découvrez les bases de la programmation Arduino et réalisez votre premier montage avec capteurs ultrasoniques et servomoteurs. Matériel fourni par le club.',
    categorie: 'atelier',
    club: 'Club Robotique',
    date: new Date(2027, 0, 16, 14, 0),
    lieu: 'Salle B12 — ISET Radès',
    capacite: 20,
    placesReservees: 19, // 1 seule place restante
    gratuit: true,
  },
  {
    id: 2,
    titre: 'Conférence IA Générative et Métiers IT',
    description:
      "Table ronde animée par des ingénieurs et anciens diplômés sur l'impact de l'intelligence artificielle générative dans le développement logiciel et les compétences attendues en entreprise.",
    categorie: 'conference',
    club: 'Club Informatique',
    date: new Date(2027, 0, 22, 10, 0),
    lieu: 'Amphithéâtre Principal',
    capacite: 80,
    placesReservees: 52,
    gratuit: true,
  },
  {
    id: 3,
    titre: 'Hackathon Web & Mobile 24h',
    description:
      'Formez une équipe et relevez un défi technologique en 24 heures non-stop : conception, développement et pitch devant un jury de professionnels. Repas et cafés inclus.',
    categorie: 'competition',
    club: 'Club Informatique',
    date: new Date(2027, 1, 6, 9, 0),
    lieu: 'Espace Coworking ISET',
    capacite: 30,
    placesReservees: 30, // Événement complet
    gratuit: false,
  },
  {
    id: 4,
    titre: 'Sortie Randonnée à Zaghouan',
    description:
      'Journée plein air au Djebel Zaghouan avec guide local, visite du Temple des Eaux et déjeuner collectif. Transport aller-retour assuré en bus depuis le campus.',
    categorie: 'sortie',
    club: 'Club Sport & Aventure',
    date: new Date(2027, 1, 14, 7, 30),
    lieu: 'Départ Parking ISET Radès',
    capacite: 40,
    placesReservees: 36, // 4 places restantes (sous le seuil par défaut de 5)
    gratuit: false,
  },
  {
    id: 5,
    titre: 'Atelier Pitch & Business Model Canvas',
    description:
      'Apprenez à structurer une idée de startup avec le Business Model Canvas et entraînez-vous à présenter un pitch convaincant de 3 minutes devant des mentors.',
    categorie: 'atelier',
    club: 'Club Entrepreneuriat',
    date: new Date(2027, 0, 29, 15, 0),
    lieu: 'Salle C04 — ISET Radès',
    capacite: 25,
    placesReservees: 14,
    gratuit: true,
  },
  {
    id: 6,
    titre: 'Tournoi Inter-Clubs de Football',
    description:
      'Compétition amicale de football à 7 opposant les équipes des différents clubs étudiants de l’institut. Trophée et médailles pour les finalistes.',
    categorie: 'competition',
    club: 'Club Sport & Aventure',
    date: new Date(2027, 1, 20, 14, 30),
    lieu: 'Terrain Omnisports Radès',
    capacite: 50,
    placesReservees: 32,
    gratuit: true,
  },
  {
    id: 7,
    titre: "Visite d'Entreprise — Technopole El Ghazala",
    description:
      "Immersion d'une demi-journée au sein de deux entreprises technologiques du pôle El Ghazala : découverte des équipes produit, visite des locaux et session Q&R sur les stages PFE.",
    categorie: 'sortie',
    club: 'Club Entrepreneuriat',
    date: new Date(2027, 2, 5, 8, 30),
    lieu: 'Technopole El Ghazala',
    capacite: 35,
    placesReservees: 20,
    gratuit: false,
  },
  {
    id: 8,
    titre: 'Conférence Sécurité Web & OWASP Top 10',
    description:
      'Retour sur les vulnérabilités web les plus fréquentes (XSS, CSRF, injections) avec démonstrations pratiques et bonnes pratiques de sécurisation côté client et serveur.',
    categorie: 'conference',
    club: 'Club Cybersécurité',
    date: new Date(2026, 10, 15, 14, 0), // Événement déjà passé (15 nov. 2026)
    lieu: 'Amphithéâtre Principal',
    capacite: 60,
    placesReservees: 48,
    gratuit: true,
  },
];

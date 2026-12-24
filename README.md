# EventHub — Gestion et réservation des événements des clubs étudiants

Application web monopage (SPA) développée avec **Angular 22** (composants standalone, signals, contrôle de flux moderne, formulaires réactifs et lazy loading) dans le cadre de l'évaluation pratique du module *Framework côté client* — **2e année DSI, ISET Radès (2026–2027)**.

---

## 1. Commandes de lancement

Prérequis : **Node.js 24+** et **Angular CLI 22.x**.

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement (http://localhost:4200)
ng serve

# Compiler le projet en mode production
ng build

# Exécuter les tests unitaires
ng test --watch=false
```

---

## 2. Comptes de démonstration

L'authentification est simulée côté client dans le service `Session` (aucun serveur backend). Deux comptes sont disponibles (également remplissables en un clic depuis la page `/connexion`) :

| Rôle | Identifiant (e-mail) | Mot de passe | Droits |
| :--- | :--- | :--- | :--- |
| **Étudiant** | `etudiant@iset.tn` | `etudiant123` | Consulter, filtrer/trier, réserver des places, consulter et annuler ses réservations |
| **Organisateur** | `club@iset.tn` | `club123` | Tous les droits étudiant + créer, modifier et supprimer des événements + tableau de bord |

> **Note sécurité (soutenance)** : les guards Angular protègent uniquement la navigation côté client pour l'ergonomie et la pratique des routes. Dans une véritable application en production, l'authentification et l'autorisation doivent impérativement être vérifiées côté serveur (JWT/session sécurisée et contrôle d'accès sur les endpoints API).

---

## 3. Exigences fonctionnelles réalisées

| Code | Exigence | Statut | Détails d'implémentation |
| :--- | :--- | :--- | :--- |
| **J0** | Modèles et jeu de données initial | ✅ Réalisé | `src/app/modeles/` (`Evenement`, `Reservation`, `Utilisateur`) et `src/app/donnees/evenements.ts` (8 événements couvrant les 4 catégories, dont 1 complet, 1 avec 1 place restante, 1 sous le seuil de 5 places et 1 passé) |
| **EF-01** | Structure générale de l'application | ✅ Réalisé | Composants standalone `en-tete` (navigation, `routerLinkActive`, état connexion, lien organisateur conditionnel, compteur de réservations), `<router-outlet>`, `pied-page` chargé via `@defer (on viewport)` |
| **EF-02** | Liste des événements | ✅ Réalisé | Page `/evenements` (direct), `@for` avec `track evenement.id` et `@empty`, composant enfant `carte-evenement` (`input()` / `output()`), `badge-categorie` avec `@switch`, événements passés grisés + mention « Terminé », compteur de favoris |
| **EF-03** | Recherche, filtres et tri | ✅ Réalisé | Recherche texte (two-way binding `ngModel` sur titre/club), filtre catégorie, tri date/places via 3 pipes purs sans mutation : `filtreEvenements`, `triEvenements` et `etatPlaces` (seuil paramétrable, 5 par défaut) |
| **EF-04** | Détail d'un événement | ✅ Réalisé | Route lazy `/evenements/:id` avec `withComponentInputBinding()`, barre de remplissage, pipe `etatPlaces`, gestion bouton « Réserver » / « Vous êtes déjà inscrit » / masqué si complet ou terminé, état « Événement introuvable » |
| **EF-05** | Connexion et protection des routes | ✅ Réalisé | Service `Session` (signal en lecture seule), formulaire réactif `/connexion`, guards fonctionnels `authGuard` (redirection `/connexion?retour=...` puis retour automatique) et `organisateurGuard` |
| **EF-06** | Réservation de places | ✅ Réalisé | Route lazy `/evenements/:id/reserver` (`authGuard`), formulaire réactif (`nomComplet` prérempli, téléphone 8 chiffres, 1 à 4 places, règlement), validateurs personnalisés `nomComplet` et `placesDisponibles(placesRestantes)`, `markAllAsTouched()`, confirmation |
| **EF-07** | Mes réservations | ✅ Réalisé | Route lazy `/mes-reservations` (`authGuard`), filtré par utilisateur connecté, bouton « Annuler » libérant les places et mettant à jour le compteur de l'en-tête immédiatement via signals |
| **EF-08** | Création d'un événement | ✅ Réalisé | Route lazy `/organisateur/nouveau` (`authGuard` + `organisateurGuard`), formulaire réactif complet + validateur personnalisé `dateFuture`, bouton « Publier » désactivé si invalide, redirection vers `/evenements/:id` |
| **EF-09** | Page introuvable | ✅ Réalisé | Route joker `**` en dernier dans `app.routes.ts`, lazy-loadée, affichant « 404 – Page introuvable » |
| **EF-10** | Fonctionnalités bonus | ✅ Réalisé | Tous les 5 bonus implémentés (voir section 4) |

---

## 4. Bonus choisis (EF-10)

1. **Persistance `localStorage`** : encapsulée dans les services `Session`, `Evenements` et `Reservations` via `effect()` avec ré-hydratation des objets `Date` et gestion sécurisée (`try/catch`).
2. **Modification et suppression d'un événement** : réutilisation du même composant de formulaire (`pages/nouvel-evenement`) pour la création (`/organisateur/nouveau`) et l'édition (`/organisateur/modifier/:id`), plus suppression avec confirmation intégrée (et nettoyage des réservations associées) depuis la page détail et le tableau de bord.
3. **Tableau de bord organisateur** (`/organisateur/tableau-bord`) : statistiques calculées dynamiquement via `computed()` (nombre d'événements, taux de remplissage moyen, événement le plus demandé, répartition par catégorie) et gestion rapide.
4. **Bloc « Événements recommandés »** : affiché sur la page détail via `@defer (on viewport)` avec ses blocs `@placeholder` et `@loading` (compilé en chunk lazy séparé).
5. **Interface responsive** : CSS écrit à la main avec grilles adaptatives et media queries pour mobile et ordinateur.

---

## 5. Contraintes techniques respectées (ET-01 à ET-11)

- **ET-01 / ET-02** : Angular CLI 22, composants/pipes standalone uniquement (aucun `NgModule`), convention de nommage sans suffixe (`carte-evenement.ts`, `auth-guard.ts`, etc.).
- **ET-03** : Nouvelle syntaxe de contrôle de flux exclusivement (`@if`, `@for`, `@switch`, `@defer`) — zéro `*ngIf`, `*ngFor`, `ngSwitch`.
- **ET-04 à ET-07** : Injection via `inject()`, accès aux données exclusivement via les services `Evenements`, `Reservations` et `Session`, état partagé dans des `signal()` exposés via `.asReadonly()`, mises à jour immuables (`spread`, `filter`, `map`).
- **ET-08** : `ReactiveFormsModule` pour tous les formulaires de saisie (`ngModel` utilisé uniquement pour la barre de recherche/filtres).
- **ET-09** : Routes déclarées dans `app.routes.ts`, toutes les pages en lazy loading (`loadComponent`) sauf `/evenements`.
- **ET-10 / ET-11** : CSS pur fait main sans librairie UI externe ni appel HTTP ; `ng build` compile sans erreur ni avertissement.

---

## 6. Architecture du projet

```text
src/app/
├── app.ts | app.html | app.css | app.routes.ts | app.config.ts
├── modeles/        evenement.ts, reservation.ts, utilisateur.ts
├── donnees/        evenements.ts
├── services/       evenements.ts, reservations.ts, session.ts
├── guards/         auth-guard.ts, organisateur-guard.ts
├── validateurs/    nom-complet.ts, places-disponibles.ts, date-future.ts
├── pipes/          filtre-evenements.ts, tri-evenements.ts, etat-places.ts
├── composants/     en-tete/, pied-page/, carte-evenement/, badge-categorie/,
│                   evenements-recommandes/
└── pages/          liste/, detail/, reservation/, mes-reservations/,
                    nouvel-evenement/, tableau-bord/, connexion/, introuvable/
```

---

## 7. Difficultés rencontrées et solutions

- **Validateur dynamique avec `withComponentInputBinding()`** : sur la page de réservation, le paramètre `:id` arrive dans un `input()` signal après l'instanciation du formulaire. L'utilisation d'un `effect()` permet de réappliquer automatiquement `placesDisponibles(placesRestantes)` et `updateValueAndValidity()` dès que l'événement est résolu.
- **Sérialisation des dates dans `localStorage`** : `JSON.stringify` convertit les instances `Date` en chaînes ISO. À la lecture dans les services `Evenements` et `Reservations`, chaque champ date est explicitement reconstruit avec `new Date(...)` afin que `DatePipe` et les comparaisons temporelles fonctionnent sans erreur.
- **Propagation du clic dans `carte-evenement`** : la carte entière menant vers `/evenements/:id`, le bouton « Ajouter aux favoris » appelle `event.stopPropagation()` et `event.preventDefault()` pour basculer le favori sans déclencher la navigation.
- **Réutilisation du formulaire en création et édition** : lors de l'édition d'un événement ayant déjà des réservations, la capacité minimale est calculée dynamiquement via `Math.max(5, ev.placesReservees)` pour préserver la cohérence des données.

---

## 8. Captures d'écran

Les captures d'écran des principaux écrans sont regroupées dans le dossier [`docs/`](./docs/) :

- `docs/liste.png` — Liste des événements avec filtres, tri et favoris
- `docs/detail.png` — Détail d'un événement, barre de remplissage et recommandations `@defer`
- `docs/reservation.png` — Formulaire réactif de réservation et validation
- `docs/creation.png` — Formulaire de création / modification d'événement organisateur
- `docs/tableau-bord.png` — Tableau de bord organisateur (`computed()`)

import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { organisateurGuard } from './guards/organisateur-guard';
import { Liste } from './pages/liste/liste';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'evenements',
    pathMatch: 'full',
  },
  {
    path: 'evenements',
    component: Liste,
    title: 'Événements | EventHub',
  },
  {
    path: 'evenements/:id/reserver',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/reservation/reservation').then((m) => m.Reservation),
    title: 'Réserver des places | EventHub',
  },
  {
    path: 'evenements/:id',
    loadComponent: () => import('./pages/detail/detail').then((m) => m.Detail),
    title: "Détail de l'événement | EventHub",
  },
  {
    path: 'mes-reservations',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/mes-reservations/mes-reservations').then((m) => m.MesReservations),
    title: 'Mes réservations | EventHub',
  },
  {
    path: 'organisateur/tableau-bord',
    canActivate: [authGuard, organisateurGuard],
    loadComponent: () =>
      import('./pages/tableau-bord/tableau-bord').then((m) => m.TableauBord),
    title: 'Tableau de bord organisateur | EventHub',
  },
  {
    path: 'organisateur/nouveau',
    canActivate: [authGuard, organisateurGuard],
    loadComponent: () =>
      import('./pages/nouvel-evenement/nouvel-evenement').then((m) => m.NouvelEvenement),
    title: 'Nouvel événement | EventHub',
  },
  {
    path: 'organisateur/modifier/:id',
    canActivate: [authGuard, organisateurGuard],
    loadComponent: () =>
      import('./pages/nouvel-evenement/nouvel-evenement').then((m) => m.NouvelEvenement),
    title: "Modifier l'événement | EventHub",
  },
  {
    path: 'connexion',
    loadComponent: () => import('./pages/connexion/connexion').then((m) => m.Connexion),
    title: 'Connexion | EventHub',
  },
  {
    path: '**',
    loadComponent: () => import('./pages/introuvable/introuvable').then((m) => m.Introuvable),
    title: '404 – Page introuvable | EventHub',
  },
];

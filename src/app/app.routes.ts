import { Routes } from '@angular/router';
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
    path: '**',
    loadComponent: () => import('./pages/introuvable/introuvable').then((m) => m.Introuvable),
    title: '404 – Page introuvable | EventHub',
  },
];

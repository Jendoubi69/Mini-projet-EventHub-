import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from '../services/session';

export const organisateurGuard: CanActivateFn = (_route, state) => {
  const session = inject(Session);
  const router = inject(Router);

  if (!session.estConnecte()) {
    return router.createUrlTree(['/connexion'], {
      queryParams: { retour: state.url },
    });
  }

  if (session.estOrganisateur()) {
    return true;
  }

  return router.createUrlTree(['/evenements']);
};

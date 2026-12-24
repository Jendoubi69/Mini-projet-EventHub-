import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from '../services/session';

export const authGuard: CanActivateFn = (_route, state) => {
  const session = inject(Session);
  const router = inject(Router);

  if (session.estConnecte()) {
    return true;
  }

  return router.createUrlTree(['/connexion'], {
    queryParams: { retour: state.url },
  });
};

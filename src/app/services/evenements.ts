import { Injectable, signal } from '@angular/core';
import { EVENEMENTS_INITIAUX } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

@Injectable({
  providedIn: 'root',
})
export class Evenements {
  private readonly _evenements = signal<Evenement[]>(
    EVENEMENTS_INITIAUX.map((ev) => ({ ...ev, date: new Date(ev.date) })),
  );

  readonly evenements = this._evenements.asReadonly();

  obtenirParId(id: number): Evenement | undefined {
    return this._evenements().find((ev) => ev.id === id);
  }

  estPasse(evenement: Evenement): boolean {
    return evenement.date.getTime() < Date.now();
  }

  placesRestantes(evenement: Evenement): number {
    return Math.max(0, evenement.capacite - evenement.placesReservees);
  }

  ajouter(donnees: Omit<Evenement, 'id' | 'placesReservees'>): Evenement {
    const listeCourante = this._evenements();
    const prochainId =
      listeCourante.length > 0 ? Math.max(...listeCourante.map((ev) => ev.id)) + 1 : 1;

    const nouvelEvenement: Evenement = {
      ...donnees,
      id: prochainId,
      placesReservees: 0,
    };

    this._evenements.update((liste) => [...liste, nouvelEvenement]);
    return nouvelEvenement;
  }

  modifierPlacesReservees(evenementId: number, delta: number): boolean {
    const evenement = this.obtenirParId(evenementId);
    if (!evenement) {
      return false;
    }

    const nouvellesPlaces = evenement.placesReservees + delta;
    if (nouvellesPlaces < 0 || nouvellesPlaces > evenement.capacite) {
      return false;
    }

    this._evenements.update((liste) =>
      liste.map((ev) =>
        ev.id === evenementId ? { ...ev, placesReservees: nouvellesPlaces } : ev,
      ),
    );
    return true;
  }
}

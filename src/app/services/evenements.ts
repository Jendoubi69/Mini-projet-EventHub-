import { Injectable, effect, signal } from '@angular/core';
import { EVENEMENTS_INITIAUX } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

const CLE_STORAGE_EVENEMENTS = 'eventhub_evenements';

@Injectable({
  providedIn: 'root',
})
export class Evenements {
  private readonly _evenements = signal<Evenement[]>(this.chargerDepuisStorage());

  readonly evenements = this._evenements.asReadonly();

  constructor() {
    effect(() => {
      this.sauvegarderDansStorage(this._evenements());
    });
  }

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

  modifier(id: number, donnees: Omit<Evenement, 'id' | 'placesReservees'>): boolean {
    const existant = this.obtenirParId(id);
    if (!existant || donnees.capacite < existant.placesReservees) {
      return false;
    }

    this._evenements.update((liste) =>
      liste.map((ev) =>
        ev.id === id
          ? {
              ...ev,
              ...donnees,
            }
          : ev,
      ),
    );
    return true;
  }

  supprimer(id: number): boolean {
    const existe = this._evenements().some((ev) => ev.id === id);
    if (!existe) {
      return false;
    }

    this._evenements.update((liste) => liste.filter((ev) => ev.id !== id));
    return true;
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

  private chargerDepuisStorage(): Evenement[] {
    try {
      const brut = localStorage.getItem(CLE_STORAGE_EVENEMENTS);
      if (brut) {
        const parsed = JSON.parse(brut) as Array<Omit<Evenement, 'date'> & { date: string }>;
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((ev) => ({
            ...ev,
            date: new Date(ev.date),
          }));
        }
      }
    } catch {
      // Retombe sur le jeu de données initial en cas d'erreur
    }

    return EVENEMENTS_INITIAUX.map((ev) => ({ ...ev, date: new Date(ev.date) }));
  }

  private sauvegarderDansStorage(evenements: Evenement[]): void {
    try {
      localStorage.setItem(CLE_STORAGE_EVENEMENTS, JSON.stringify(evenements));
    } catch {
      // Ignore les erreurs de stockage
    }
  }
}

import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';
import { Session } from './session';

const CLE_STORAGE_RESERVATIONS = 'eventhub_reservations';

@Injectable({
  providedIn: 'root',
})
export class Reservations {
  private readonly session = inject(Session);
  private readonly evenementsService = inject(Evenements);

  private readonly _reservations = signal<Reservation[]>(this.chargerDepuisStorage());

  readonly reservations = this._reservations.asReadonly();

  readonly mesReservations = computed(() => {
    const utilisateur = this.session.utilisateur();
    if (!utilisateur) {
      return [];
    }
    return this._reservations().filter((r) => r.email === utilisateur.email);
  });

  readonly nombreMesReservations = computed(() => this.mesReservations().length);

  constructor() {
    effect(() => {
      this.sauvegarderDansStorage(this._reservations());
    });
  }

  aDejaReserve(evenementId: number): boolean {
    const utilisateur = this.session.utilisateur();
    if (!utilisateur) {
      return false;
    }
    return this._reservations().some(
      (r) => r.evenementId === evenementId && r.email === utilisateur.email,
    );
  }

  reserver(evenementId: number, nbPlaces: number, telephone: string): Reservation | null {
    const utilisateur = this.session.utilisateur();
    if (!utilisateur) {
      return null;
    }

    const evenement = this.evenementsService.obtenirParId(evenementId);
    if (!evenement || this.evenementsService.estPasse(evenement)) {
      return null;
    }

    if (this.aDejaReserve(evenementId)) {
      return null;
    }

    const placesRestantes = this.evenementsService.placesRestantes(evenement);
    if (nbPlaces < 1 || nbPlaces > 4 || nbPlaces > placesRestantes) {
      return null;
    }

    const misAJour = this.evenementsService.modifierPlacesReservees(evenementId, nbPlaces);
    if (!misAJour) {
      return null;
    }

    const listeCourante = this._reservations();
    const prochainId =
      listeCourante.length > 0 ? Math.max(...listeCourante.map((r) => r.id)) + 1 : 1;

    const nouvelleReservation: Reservation = {
      id: prochainId,
      evenementId,
      email: utilisateur.email,
      nbPlaces,
      telephone: telephone.trim(),
      dateReservation: new Date(),
    };

    this._reservations.update((liste) => [...liste, nouvelleReservation]);
    return nouvelleReservation;
  }

  annuler(reservationId: number): boolean {
    const utilisateur = this.session.utilisateur();
    if (!utilisateur) {
      return false;
    }

    const reservation = this._reservations().find(
      (r) => r.id === reservationId && r.email === utilisateur.email,
    );
    if (!reservation) {
      return false;
    }

    this._reservations.update((liste) => liste.filter((r) => r.id !== reservationId));
    this.evenementsService.modifierPlacesReservees(reservation.evenementId, -reservation.nbPlaces);
    return true;
  }

  supprimerParEvenement(evenementId: number): void {
    this._reservations.update((liste) => liste.filter((r) => r.evenementId !== evenementId));
  }

  private chargerDepuisStorage(): Reservation[] {
    try {
      const brut = localStorage.getItem(CLE_STORAGE_RESERVATIONS);
      if (brut) {
        const parsed = JSON.parse(brut) as Array<
          Omit<Reservation, 'dateReservation'> & { dateReservation: string }
        >;
        if (Array.isArray(parsed)) {
          return parsed.map((r) => ({
            ...r,
            dateReservation: new Date(r.dateReservation),
          }));
        }
      }
    } catch {
      // Retombe sur une liste vide en cas d'erreur
    }

    return [];
  }

  private sauvegarderDansStorage(reservations: Reservation[]): void {
    try {
      localStorage.setItem(CLE_STORAGE_RESERVATIONS, JSON.stringify(reservations));
    } catch {
      // Ignore les erreurs de stockage
    }
  }
}

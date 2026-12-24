import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenement } from '../../modeles/evenement';
import { Reservation } from '../../modeles/reservation';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

interface LigneReservation {
  reservation: Reservation;
  evenement: Evenement | undefined;
}

@Component({
  selector: 'app-mes-reservations',
  imports: [DatePipe, RouterLink],
  templateUrl: './mes-reservations.html',
  styleUrl: './mes-reservations.css',
})
export class MesReservations {
  private readonly reservationsService = inject(Reservations);
  private readonly evenementsService = inject(Evenements);

  protected readonly lignes = computed<LigneReservation[]>(() =>
    this.reservationsService.mesReservations().map((reservation) => ({
      reservation,
      evenement: this.evenementsService.obtenirParId(reservation.evenementId),
    })),
  );

  protected annulerReservation(reservationId: number): void {
    this.reservationsService.annuler(reservationId);
  }
}

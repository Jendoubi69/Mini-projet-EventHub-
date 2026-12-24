import { DatePipe } from '@angular/common';
import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Reservation as ReservationModele } from '../../modeles/reservation';
import { EtatPlacesPipe } from '../../pipes/etat-places';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({
  selector: 'app-reservation',
  imports: [DatePipe, ReactiveFormsModule, RouterLink, EtatPlacesPipe],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css',
})
export class Reservation {
  private readonly evenementsService = inject(Evenements);
  private readonly reservationsService = inject(Reservations);
  private readonly session = inject(Session);

  readonly id = input.required<string>();

  protected readonly reservationConfirmee = signal<ReservationModele | null>(null);
  protected readonly erreurSoumission = signal<string | null>(null);

  protected readonly evenement = computed(() => {
    const idNumerique = Number(this.id());
    if (!Number.isInteger(idNumerique)) {
      return undefined;
    }
    return this.evenementsService.obtenirParId(idNumerique);
  });

  protected readonly placesRestantes = computed(() => {
    const ev = this.evenement();
    return ev ? this.evenementsService.placesRestantes(ev) : 0;
  });

  protected readonly estPasse = computed(() => {
    const ev = this.evenement();
    return ev ? this.evenementsService.estPasse(ev) : false;
  });

  protected readonly dejaInscrit = computed(() => {
    const ev = this.evenement();
    return ev ? this.reservationsService.aDejaReserve(ev.id) : false;
  });

  protected readonly formulaire = new FormGroup({
    nomComplet: new FormControl(this.session.utilisateur()?.nom ?? '', {
      nonNullable: true,
      validators: [Validators.required, nomComplet],
    }),
    telephone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^\d{8}$/)],
    }),
    nbPlaces: new FormControl<number | null>(1, {
      validators: [
        Validators.required,
        Validators.min(1),
        Validators.max(4),
        Validators.pattern(/^\d+$/),
      ],
    }),
    reglementAccepte: new FormControl(false, {
      nonNullable: true,
      validators: [Validators.requiredTrue],
    }),
  });

  constructor() {
    // Met à jour le validateur personnalisé placesDisponibles dès que l'événement est résolu
    effect(() => {
      const restantes = this.placesRestantes();
      const ctrl = this.formulaire.controls.nbPlaces;
      ctrl.setValidators([
        Validators.required,
        Validators.min(1),
        Validators.max(4),
        Validators.pattern(/^\d+$/),
        placesDisponibles(restantes),
      ]);
      ctrl.updateValueAndValidity({ emitEvent: false });
    });
  }

  protected soumettre(): void {
    this.erreurSoumission.set(null);

    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const ev = this.evenement();
    if (!ev) {
      return;
    }

    const { nbPlaces, telephone } = this.formulaire.getRawValue();
    const reservation = this.reservationsService.reserver(ev.id, Number(nbPlaces), telephone);

    if (!reservation) {
      this.erreurSoumission.set(
        "Impossible d'enregistrer la réservation. Vérifiez la disponibilité des places.",
      );
      return;
    }

    this.reservationConfirmee.set(reservation);
  }
}

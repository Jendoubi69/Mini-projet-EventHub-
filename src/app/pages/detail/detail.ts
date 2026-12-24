import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { EtatPlacesPipe } from '../../pipes/etat-places';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-detail',
  imports: [DatePipe, RouterLink, BadgeCategorie, EtatPlacesPipe],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail {
  private readonly evenementsService = inject(Evenements);
  private readonly reservationsService = inject(Reservations);

  // Paramètre de route :id lié automatiquement grâce à withComponentInputBinding()
  readonly id = input.required<string>();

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

  protected readonly estComplet = computed(() => this.placesRestantes() === 0);

  protected readonly tauxRemplissage = computed(() => {
    const ev = this.evenement();
    if (!ev || ev.capacite <= 0) {
      return 0;
    }
    return Math.min(100, Math.round((ev.placesReservees / ev.capacite) * 100));
  });

  protected readonly dejaInscrit = computed(() => {
    const ev = this.evenement();
    return ev ? this.reservationsService.aDejaReserve(ev.id) : false;
  });
}

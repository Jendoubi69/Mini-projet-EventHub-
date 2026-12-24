import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { EvenementsRecommandes } from '../../composants/evenements-recommandes/evenements-recommandes';
import { EtatPlacesPipe } from '../../pipes/etat-places';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';

@Component({
  selector: 'app-detail',
  imports: [DatePipe, RouterLink, BadgeCategorie, EvenementsRecommandes, EtatPlacesPipe],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail {
  private readonly evenementsService = inject(Evenements);
  private readonly reservationsService = inject(Reservations);
  protected readonly session = inject(Session);
  private readonly router = inject(Router);

  // Paramètre de route :id lié automatiquement grâce à withComponentInputBinding()
  readonly id = input.required<string>();

  protected readonly confirmationSuppression = signal(false);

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

  protected demanderSuppression(): void {
    this.confirmationSuppression.set(true);
  }

  protected annulerSuppression(): void {
    this.confirmationSuppression.set(false);
  }

  protected confirmerSuppression(): void {
    const ev = this.evenement();
    if (!ev) {
      return;
    }

    this.reservationsService.supprimerParEvenement(ev.id);
    this.evenementsService.supprimer(ev.id);
    this.router.navigate(['/evenements']);
  }
}

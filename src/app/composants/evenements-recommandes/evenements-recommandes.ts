import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenement } from '../../modeles/evenement';
import { EtatPlacesPipe } from '../../pipes/etat-places';
import { Evenements } from '../../services/evenements';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';

@Component({
  selector: 'app-evenements-recommandes',
  imports: [DatePipe, RouterLink, BadgeCategorie, EtatPlacesPipe],
  templateUrl: './evenements-recommandes.html',
  styleUrl: './evenements-recommandes.css',
})
export class EvenementsRecommandes {
  private readonly evenementsService = inject(Evenements);

  readonly evenementActuel = input.required<Evenement>();

  protected readonly recommandes = computed(() => {
    const actuel = this.evenementActuel();
    const candidats = this.evenementsService
      .evenements()
      .filter((ev) => ev.id !== actuel.id && !this.evenementsService.estPasse(ev));

    // Priorise la même catégorie, puis complète par les événements à venir les plus proches
    return [...candidats]
      .sort((a, b) => {
        const memeCatA = a.categorie === actuel.categorie ? 0 : 1;
        const memeCatB = b.categorie === actuel.categorie ? 0 : 1;
        if (memeCatA !== memeCatB) {
          return memeCatA - memeCatB;
        }
        return a.date.getTime() - b.date.getTime();
      })
      .slice(0, 3);
  });

  protected placesRestantes(evenement: Evenement): number {
    return this.evenementsService.placesRestantes(evenement);
  }
}

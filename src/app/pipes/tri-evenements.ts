import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

export type CritereTri = 'date-asc' | 'date-desc' | 'places-desc' | 'places-asc';

@Pipe({
  name: 'triEvenements',
  pure: true,
})
export class TriEvenementsPipe implements PipeTransform {
  transform(evenements: readonly Evenement[], critere: CritereTri = 'date-asc'): Evenement[] {
    const copie = [...evenements];

    switch (critere) {
      case 'date-asc':
        return copie.sort((a, b) => a.date.getTime() - b.date.getTime());
      case 'date-desc':
        return copie.sort((a, b) => b.date.getTime() - a.date.getTime());
      case 'places-desc':
        return copie.sort(
          (a, b) => b.capacite - b.placesReservees - (a.capacite - a.placesReservees),
        );
      case 'places-asc':
        return copie.sort(
          (a, b) => a.capacite - a.placesReservees - (b.capacite - b.placesReservees),
        );
    }
  }
}

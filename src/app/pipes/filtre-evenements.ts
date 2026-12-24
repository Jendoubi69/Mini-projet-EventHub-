import { Pipe, PipeTransform } from '@angular/core';
import { Categorie, Evenement } from '../modeles/evenement';

@Pipe({
  name: 'filtreEvenements',
  pure: true,
})
export class FiltreEvenementsPipe implements PipeTransform {
  transform(
    evenements: readonly Evenement[],
    recherche: string = '',
    categorie: Categorie | 'toutes' = 'toutes',
  ): Evenement[] {
    const terme = recherche.trim().toLowerCase();

    return evenements.filter((ev) => {
      const correspondCategorie = categorie === 'toutes' || ev.categorie === categorie;
      const correspondRecherche =
        terme.length === 0 ||
        ev.titre.toLowerCase().includes(terme) ||
        ev.club.toLowerCase().includes(terme);

      return correspondCategorie && correspondRecherche;
    });
  }
}

import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Categorie } from '../../modeles/evenement';
import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements';
import { CritereTri, TriEvenementsPipe } from '../../pipes/tri-evenements';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-liste',
  imports: [FormsModule, CarteEvenement, FiltreEvenementsPipe, TriEvenementsPipe],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  private readonly evenementsService = inject(Evenements);

  protected readonly evenements = this.evenementsService.evenements;

  protected recherche = '';
  protected categorieSelectionnee: Categorie | 'toutes' = 'toutes';
  protected critereTri: CritereTri = 'date-asc';

  protected readonly favoris = signal<number[]>([]);

  protected estFavori(evenementId: number): boolean {
    return this.favoris().includes(evenementId);
  }

  protected gererFavori(evenementId: number): void {
    this.favoris.update((actuels) =>
      actuels.includes(evenementId)
        ? actuels.filter((id) => id !== evenementId)
        : [...actuels, evenementId],
    );
  }

  protected reinitialiserFiltres(): void {
    this.recherche = '';
    this.categorieSelectionnee = 'toutes';
    this.critereTri = 'date-asc';
  }
}

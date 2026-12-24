import { DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenement } from '../../modeles/evenement';
import { EtatPlacesPipe } from '../../pipes/etat-places';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';

@Component({
  selector: 'app-carte-evenement',
  imports: [DatePipe, RouterLink, BadgeCategorie, EtatPlacesPipe],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css',
})
export class CarteEvenement {
  readonly evenement = input.required<Evenement>();
  readonly estFavori = input<boolean>(false);
  readonly basculerFavori = output<number>();

  protected readonly placesRestantes = computed(() =>
    Math.max(0, this.evenement().capacite - this.evenement().placesReservees),
  );

  protected readonly estPasse = computed(() => this.evenement().date.getTime() < Date.now());

  protected onBasculerFavori(event: MouseEvent): void {
    event.stopPropagation();
    event.preventDefault();
    this.basculerFavori.emit(this.evenement().id);
  }
}

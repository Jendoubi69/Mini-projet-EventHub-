import { Component, input } from '@angular/core';
import { Categorie } from '../../modeles/evenement';

@Component({
  selector: 'app-badge-categorie',
  imports: [],
  templateUrl: './badge-categorie.html',
  styleUrl: './badge-categorie.css',
})
export class BadgeCategorie {
  readonly categorie = input.required<Categorie>();
}

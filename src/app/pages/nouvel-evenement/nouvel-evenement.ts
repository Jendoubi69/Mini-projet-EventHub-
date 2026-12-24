import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Categorie } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';
import { dateFuture } from '../../validateurs/date-future';

@Component({
  selector: 'app-nouvel-evenement',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './nouvel-evenement.html',
  styleUrl: './nouvel-evenement.css',
})
export class NouvelEvenement {
  private readonly evenementsService = inject(Evenements);
  private readonly router = inject(Router);

  protected readonly formulaire = new FormGroup({
    titre: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(5), Validators.maxLength(60)],
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(20)],
    }),
    categorie: new FormControl<Categorie>('atelier', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    club: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    lieu: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    date: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, dateFuture],
    }),
    capacite: new FormControl<number | null>(20, {
      validators: [Validators.required, Validators.min(5), Validators.pattern(/^\d+$/)],
    }),
    gratuit: new FormControl(true, {
      nonNullable: true,
    }),
  });

  protected publier(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const valeurs = this.formulaire.getRawValue();
    const nouvelEvenement = this.evenementsService.ajouter({
      titre: valeurs.titre.trim(),
      description: valeurs.description.trim(),
      categorie: valeurs.categorie,
      club: valeurs.club.trim(),
      lieu: valeurs.lieu.trim(),
      date: new Date(valeurs.date),
      capacite: Number(valeurs.capacite),
      gratuit: valeurs.gratuit,
    });

    this.router.navigate(['/evenements', nouvelEvenement.id]);
  }
}

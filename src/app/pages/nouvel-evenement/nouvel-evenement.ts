import { Component, computed, effect, inject, input } from '@angular/core';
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

  // Présent uniquement sur la route /organisateur/modifier/:id
  readonly id = input<string>();

  protected readonly modeEdition = computed(() => this.id() !== undefined);

  protected readonly evenementEdite = computed(() => {
    const idParam = this.id();
    if (idParam === undefined) {
      return undefined;
    }
    const idNumerique = Number(idParam);
    if (!Number.isInteger(idNumerique)) {
      return undefined;
    }
    return this.evenementsService.obtenirParId(idNumerique);
  });

  protected readonly capaciteMinimale = computed(() => {
    const ev = this.evenementEdite();
    return ev ? Math.max(5, ev.placesReservees) : 5;
  });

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

  constructor() {
    effect(() => {
      const ev = this.evenementEdite();
      const minCap = this.capaciteMinimale();

      const capCtrl = this.formulaire.controls.capacite;
      capCtrl.setValidators([Validators.required, Validators.min(minCap), Validators.pattern(/^\d+$/)]);

      if (ev) {
        this.formulaire.patchValue(
          {
            titre: ev.titre,
            description: ev.description,
            categorie: ev.categorie,
            club: ev.club,
            lieu: ev.lieu,
            date: this.formaterDateInput(ev.date),
            capacite: ev.capacite,
            gratuit: ev.gratuit,
          },
          { emitEvent: false },
        );
      }

      capCtrl.updateValueAndValidity({ emitEvent: false });
    });
  }

  protected publier(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const valeurs = this.formulaire.getRawValue();
    const donnees = {
      titre: valeurs.titre.trim(),
      description: valeurs.description.trim(),
      categorie: valeurs.categorie,
      club: valeurs.club.trim(),
      lieu: valeurs.lieu.trim(),
      date: new Date(valeurs.date),
      capacite: Number(valeurs.capacite),
      gratuit: valeurs.gratuit,
    };

    const evEdite = this.evenementEdite();
    if (this.modeEdition() && evEdite) {
      this.evenementsService.modifier(evEdite.id, donnees);
      this.router.navigate(['/evenements', evEdite.id]);
      return;
    }

    const nouvelEvenement = this.evenementsService.ajouter(donnees);
    this.router.navigate(['/evenements', nouvelEvenement.id]);
  }

  private formaterDateInput(date: Date): string {
    const annee = date.getFullYear();
    const mois = String(date.getMonth() + 1).padStart(2, '0');
    const jour = String(date.getDate()).padStart(2, '0');
    const heures = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${annee}-${mois}-${jour}T${heures}:${minutes}`;
  }
}

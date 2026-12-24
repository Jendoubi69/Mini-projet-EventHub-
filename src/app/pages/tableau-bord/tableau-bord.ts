import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { Categorie, Evenement } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

interface StatCategorie {
  categorie: Categorie;
  nombre: number;
  placesReservees: number;
  capaciteTotale: number;
  tauxMoyen: number;
}

const CATEGORIES: Categorie[] = ['atelier', 'conference', 'competition', 'sortie'];

@Component({
  selector: 'app-tableau-bord',
  imports: [DatePipe, RouterLink, BadgeCategorie],
  templateUrl: './tableau-bord.html',
  styleUrl: './tableau-bord.css',
})
export class TableauBord {
  private readonly evenementsService = inject(Evenements);
  private readonly reservationsService = inject(Reservations);

  protected readonly evenements = this.evenementsService.evenements;
  protected readonly suppressionEnCoursId = signal<number | null>(null);

  protected readonly totalEvenements = computed(() => this.evenements().length);

  protected readonly evenementsAVenir = computed(
    () => this.evenements().filter((ev) => !this.evenementsService.estPasse(ev)).length,
  );

  protected readonly totalPlacesReservees = computed(() =>
    this.evenements().reduce((somme, ev) => somme + ev.placesReservees, 0),
  );

  protected readonly totalCapacite = computed(() =>
    this.evenements().reduce((somme, ev) => somme + ev.capacite, 0),
  );

  protected readonly tauxRemplissageMoyen = computed(() => {
    const liste = this.evenements();
    if (liste.length === 0) {
      return 0;
    }
    const sommeTaux = liste.reduce(
      (acc, ev) => acc + (ev.capacite > 0 ? (ev.placesReservees / ev.capacite) * 100 : 0),
      0,
    );
    return Math.round(sommeTaux / liste.length);
  });

  protected readonly evenementPlusDemande = computed<Evenement | null>(() => {
    const liste = this.evenements();
    if (liste.length === 0) {
      return null;
    }
    return [...liste].sort((a, b) => b.placesReservees - a.placesReservees)[0];
  });

  protected readonly evenementsComplets = computed(
    () => this.evenements().filter((ev) => ev.placesReservees >= ev.capacite).length,
  );

  protected readonly repartitionParCategorie = computed<StatCategorie[]>(() => {
    const liste = this.evenements();
    return CATEGORIES.map((categorie) => {
      const filtre = liste.filter((ev) => ev.categorie === categorie);
      const placesReservees = filtre.reduce((s, ev) => s + ev.placesReservees, 0);
      const capaciteTotale = filtre.reduce((s, ev) => s + ev.capacite, 0);
      const tauxMoyen =
        capaciteTotale > 0 ? Math.round((placesReservees / capaciteTotale) * 100) : 0;

      return {
        categorie,
        nombre: filtre.length,
        placesReservees,
        capaciteTotale,
        tauxMoyen,
      };
    });
  });

  protected tauxRemplissage(evenement: Evenement): number {
    if (evenement.capacite <= 0) {
      return 0;
    }
    return Math.min(100, Math.round((evenement.placesReservees / evenement.capacite) * 100));
  }

  protected demanderSuppression(id: number): void {
    this.suppressionEnCoursId.set(id);
  }

  protected annulerSuppression(): void {
    this.suppressionEnCoursId.set(null);
  }

  protected confirmerSuppression(id: number): void {
    this.reservationsService.supprimerParEvenement(id);
    this.evenementsService.supprimer(id);
    this.suppressionEnCoursId.set(null);
  }
}

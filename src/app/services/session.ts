import { Injectable, computed, signal } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

interface CompteDemo {
  utilisateur: Utilisateur;
  motDePasse: string;
}

const COMPTES_DEMO: CompteDemo[] = [
  {
    utilisateur: {
      email: 'etudiant@iset.tn',
      nom: 'Youssef Ben Ali',
      role: 'etudiant',
    },
    motDePasse: 'etudiant123',
  },
  {
    utilisateur: {
      email: 'club@iset.tn',
      nom: 'Amine Trabelsi',
      role: 'organisateur',
    },
    motDePasse: 'club123',
  },
];

@Injectable({
  providedIn: 'root',
})
export class Session {
  private readonly _utilisateur = signal<Utilisateur | null>(null);

  readonly utilisateur = this._utilisateur.asReadonly();
  readonly estConnecte = computed(() => this._utilisateur() !== null);
  readonly role = computed(() => this._utilisateur()?.role ?? null);
  readonly estOrganisateur = computed(() => this._utilisateur()?.role === 'organisateur');

  connecter(email: string, motDePasse: string): boolean {
    const emailNormalise = email.trim().toLowerCase();
    const compte = COMPTES_DEMO.find(
      (c) => c.utilisateur.email.toLowerCase() === emailNormalise && c.motDePasse === motDePasse,
    );

    if (!compte) {
      return false;
    }

    this._utilisateur.set({ ...compte.utilisateur });
    return true;
  }

  deconnecter(): void {
    this._utilisateur.set(null);
  }
}

import { Injectable, computed, effect, signal } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

interface CompteDemo {
  utilisateur: Utilisateur;
  motDePasse: string;
}

const CLE_STORAGE_SESSION = 'eventhub_session';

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
  private readonly _utilisateur = signal<Utilisateur | null>(this.chargerDepuisStorage());

  readonly utilisateur = this._utilisateur.asReadonly();
  readonly estConnecte = computed(() => this._utilisateur() !== null);
  readonly role = computed(() => this._utilisateur()?.role ?? null);
  readonly estOrganisateur = computed(() => this._utilisateur()?.role === 'organisateur');

  constructor() {
    effect(() => {
      this.sauvegarderDansStorage(this._utilisateur());
    });
  }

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

  private chargerDepuisStorage(): Utilisateur | null {
    try {
      const brut = localStorage.getItem(CLE_STORAGE_SESSION);
      if (!brut) {
        return null;
      }
      const parsed = JSON.parse(brut) as Partial<Utilisateur>;
      if (
        typeof parsed.email === 'string' &&
        typeof parsed.nom === 'string' &&
        (parsed.role === 'etudiant' || parsed.role === 'organisateur')
      ) {
        return { email: parsed.email, nom: parsed.nom, role: parsed.role };
      }
      return null;
    } catch {
      return null;
    }
  }

  private sauvegarderDansStorage(utilisateur: Utilisateur | null): void {
    try {
      if (utilisateur) {
        localStorage.setItem(CLE_STORAGE_SESSION, JSON.stringify(utilisateur));
      } else {
        localStorage.removeItem(CLE_STORAGE_SESSION);
      }
    } catch {
      // Ignore les erreurs de quota ou de navigation privée
    }
  }
}

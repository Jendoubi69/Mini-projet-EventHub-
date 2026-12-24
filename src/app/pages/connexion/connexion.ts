import { Component, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../services/session';

@Component({
  selector: 'app-connexion',
  imports: [ReactiveFormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css',
})
export class Connexion {
  private readonly session = inject(Session);
  private readonly router = inject(Router);

  // Paramètre de requête ?retour=... lié automatiquement par withComponentInputBinding()
  readonly retour = input<string>();

  protected readonly erreurConnexion = signal<string | null>(null);

  protected readonly formulaire = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    motDePasse: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  protected soumettre(): void {
    this.erreurConnexion.set(null);

    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const { email, motDePasse } = this.formulaire.getRawValue();
    const reussi = this.session.connecter(email, motDePasse);

    if (!reussi) {
      this.erreurConnexion.set('Identifiants incorrects. Vérifiez votre e-mail et votre mot de passe.');
      return;
    }

    const destination = this.retour();
    if (destination && destination.startsWith('/')) {
      this.router.navigateByUrl(destination);
    } else {
      this.router.navigate(['/evenements']);
    }
  }

  protected remplirCompteDemo(email: string, motDePasse: string): void {
    this.erreurConnexion.set(null);
    this.formulaire.setValue({ email, motDePasse });
  }
}

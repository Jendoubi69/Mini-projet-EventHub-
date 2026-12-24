import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const dateFuture: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const valeur = control.value;
  if (!valeur) {
    return null;
  }

  const dateSaisie = new Date(valeur);
  if (Number.isNaN(dateSaisie.getTime())) {
    return { dateFuture: true };
  }

  return dateSaisie.getTime() > Date.now() ? null : { dateFuture: true };
};

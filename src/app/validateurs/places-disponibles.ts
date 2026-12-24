import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function placesDisponibles(placesRestantes: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valeur = control.value;
    if (valeur === null || valeur === undefined || valeur === '') {
      return null;
    }

    const nbPlaces = Number(valeur);
    if (Number.isNaN(nbPlaces)) {
      return null;
    }

    return nbPlaces <= placesRestantes
      ? null
      : {
          placesDisponibles: {
            demande: nbPlaces,
            disponible: placesRestantes,
          },
        };
  };
}

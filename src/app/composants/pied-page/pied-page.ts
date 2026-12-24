import { Component } from '@angular/core';

@Component({
  selector: 'app-pied-page',
  imports: [],
  templateUrl: './pied-page.html',
  styleUrl: './pied-page.css',
})
export class PiedPage {
  protected readonly annee = new Date().getFullYear();
}

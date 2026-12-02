import { Component } from '@angular/core';
import { Llista } from '../../components/llista/llista.component';

@Component({
  imports: [Llista],
  selector: 'app-tasques-page',
  styleUrl: './tasques-page.component.scss',
  templateUrl: './tasques-page.component.html',
})
export class TasquesPage {}

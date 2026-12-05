import { Component, inject, OnInit } from '@angular/core';
import { EstadistiquesCatalegComponent } from '../../components/estadistiques-cataleg/estadistiques-cataleg.component';
import { TascaService } from '../../services/tasca.service';

@Component({
  imports: [EstadistiquesCatalegComponent],
  selector: 'app-estadistiques-page',
  styleUrl: './estadistiques-page.component.scss',
  templateUrl: './estadistiques-page.component.html',
})
export class EstadistiquesPage implements OnInit {
  readonly tascaService = inject(TascaService);

  ngOnInit(): void {
    if (this.tascaService.estat().estat === 'inicial') {
      this.tascaService.carregarTot();
    }
  }
}

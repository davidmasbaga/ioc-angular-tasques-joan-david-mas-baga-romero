import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Tasca } from '../../models/tasca.model';

@Component({
  imports: [],
  selector: 'app-estadistiques-cataleg',
  styleUrl: './estadistiques-cataleg.component.scss',
  templateUrl: './estadistiques-cataleg.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EstadistiquesCatalegComponent {
  @Input({ required: true }) tasques: Tasca[] = [];

  get prioritatAlta(): number {
    return this.tasques.filter((tasca) => tasca.prioritat === 3).length;
  }

  get recurrents(): number {
    return this.tasques.filter((tasca) => tasca.recurrent).length;
  }
}

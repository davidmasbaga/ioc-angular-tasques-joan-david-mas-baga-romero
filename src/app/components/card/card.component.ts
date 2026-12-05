import { ChangeDetectionStrategy, Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { Tag } from '../tag/tag.component';
import { Tasca } from '../../models/tasca.model';
import { DatePipe } from '@angular/common';

@Component({
  imports: [Tag, DatePipe],
  selector: 'app-card',
  styleUrl: './card.component.scss',
  templateUrl: './card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Card {
  @Input({ required: true }) tasca!: Tasca;
  @Input() seleccionada = false;
  @Output() seleccionar = new EventEmitter<Tasca>();
  private readonly router = inject(Router);

  veureDetall(): void {
   
        this.seleccionar.emit(this.tasca);
  }
  
  seleccionarTasca(tasca:Tasca):void{
    this.router.navigate(['/tasques', tasca.id])
  } 

}

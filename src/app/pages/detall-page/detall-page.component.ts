import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TascaService } from '../../services/tasca.service';
import { DatePipe } from '@angular/common';
import { Tasca } from '../../models/tasca.model';

@Component({
  imports: [DatePipe],
  selector: 'app-detall-page',
  styleUrl: './detall-page.component.scss',
  templateUrl: './detall-page.component.html',
})
export class DetallPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly tascaService = inject(TascaService);
  private readonly router = inject(Router);

  readonly tasca = signal<Tasca | undefined>(undefined);
  idTasca = '';
  readonly carregant = signal(true);
  readonly tabActiva = signal('detall');


  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.idTasca = params.get('id') ?? '';

      if (!this.idTasca) {
        this.tasca.set(undefined);
        this.carregant.set(false);
        return;
      }
      this.carregant.set(true);

      this.tascaService.obtenirTascaPerId(this.idTasca).subscribe((tasca) => {
        this.tasca.set(tasca);
        this.carregant.set(false);
      });


    });

    this.route.queryParamMap.subscribe((params) => {
      const tab = params.get('tab');

      this.tabActiva.set(
        tab === 'informacio' || tab === 'planificacio' ? tab : 'detall',
      );
    });

  }

  canviarPestanya(tab: string): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: 'merge',
    });
  }


}
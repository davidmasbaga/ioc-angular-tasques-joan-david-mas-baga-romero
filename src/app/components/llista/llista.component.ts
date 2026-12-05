import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { Card } from '../card/card.component';
import { Tasca } from '../../models/tasca.model';
import { Form } from '../form/form.component';
import { CriterisCerca, TascaService } from '../../services/tasca.service';

@Component({
  imports: [Card, Form, ScrollingModule],
  selector: 'app-llista',
  styleUrl: './llista.component.scss',
  templateUrl: './llista.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Llista implements OnInit {
  private readonly tascaService = inject(TascaService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly estat = this.tascaService.estat;
  readonly criterisUrl = signal<CriterisCerca>({ terme: '', categoria: '' });
  titol = 'Les meves tasques';
  readonly alcadaFila = 340;

  ngOnInit(): void {
    this.route.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => {
        const criteris: CriterisCerca = {
          terme: params.get('terme') ?? '',
          categoria: params.get('categoria') ?? '',
        };

        this.criterisUrl.set(criteris);
        this.tascaService.cercar(criteris);
      });
  }

  filtre(filtres: CriterisCerca): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        terme: filtres.terme || null,
        categoria: filtres.categoria || null,
      },
    });
  }

  seleccionarTasca(tasca: Tasca): void {
    this.router.navigate(['/tasques', tasca.id]);
  }

  reintentar(): void {
    this.tascaService.reintentar();
  }

  trackById(_index: number, tasca: Tasca): string {
    return tasca.id;
  }
}

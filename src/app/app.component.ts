import { Component, inject, signal } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from './services/auth.service';


@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class App {
  private readonly router = inject(Router);

  protected readonly title = signal('Gestor de tasques');
  public nomApp = 'Gestor de tasques';
  public breadcrumbs = signal<string[]>([]);
  private readonly authService = inject(AuthService)
  readonly usuari = this.authService.usuari

  constructor() {
    this.actualitzaBreadcrumbs();

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.actualitzaBreadcrumbs());
  }

  private actualitzaBreadcrumbs(): void {
    const breadcrumbs: string[] = [];
    let ruta: ActivatedRouteSnapshot | null = this.router.routerState.snapshot.root;

    while (ruta) {
      const etiqueta = ruta.data['breadcrumb'] as string | undefined;

      if (etiqueta) {
        breadcrumbs.push(etiqueta);
      }

      ruta = ruta.firstChild;
    }

    this.breadcrumbs.set(breadcrumbs);
  }

  tancarSessio(){
    this.authService.tancarSessio();
    this.router.navigate(['/tasques']);
  }

}

import { computed, Injectable, signal } from '@angular/core';

const CLAU_SESSIO = 'gestor-tasques-usuari';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly usuariSignal = signal<string | null>(
    localStorage.getItem(CLAU_SESSIO),
  );

  readonly usuari = this.usuariSignal.asReadonly();
  readonly estaAutenticat = computed(() => this.usuariSignal() !== null);

  iniciarSessio(correu: string, contrasenya: string): boolean {
    const credencialsCorrectes =
      correu === 'admin@tasques.cat' &&
      contrasenya === 'angular2026';

    if (!credencialsCorrectes) {
      return false;
    }

    this.usuariSignal.set(correu);
    localStorage.setItem(CLAU_SESSIO, correu);
    return true;
  }

  tancarSessio(): void {
    this.usuariSignal.set(null);
    localStorage.removeItem(CLAU_SESSIO);
  }
}
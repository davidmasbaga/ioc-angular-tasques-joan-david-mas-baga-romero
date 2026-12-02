import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login-page',
  styleUrl: './login-page.component.scss',
  templateUrl: './login-page.component.html',
})
export class LoginPage {
  private readonly authService = inject(AuthService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly error = signal('');

  readonly formulari = new FormGroup({
    correu: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    contrasenya: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  iniciarSessio(): void {
    if (this.formulari.invalid) {
      this.formulari.markAllAsTouched();
      return;
    }

    const { correu, contrasenya } = this.formulari.getRawValue();
    const autenticat = this.authService.iniciarSessio(correu, contrasenya);

    if (!autenticat) {
      this.error.set('El correu o la contrasenya no són correctes.');
      return;
    }

    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/admin';
    this.router.navigateByUrl(returnUrl);
  }
}
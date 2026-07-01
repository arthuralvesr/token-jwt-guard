import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { ServicoAuth } from '../auth-service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html'
})
export class Login {
  private readonly fb = inject(FormBuilder);
  private readonly servicoAuth = inject(ServicoAuth);
  private readonly router = inject(Router);

  carregando = false;
  mensagemErro = '';

  formulario = this.fb.nonNullable.group({
    email: ['admin@mail.com', [Validators.required, Validators.email]],
    senha: ['admin123', [Validators.required, Validators.minLength(4)]]
  });

  enviar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.carregando = true;
    this.mensagemErro = '';

    this.servicoAuth
      .entrar(this.formulario.getRawValue())
      .pipe(finalize(() => (this.carregando = false)))
      .subscribe({
        next: () => this.router.navigate(['/products']),
        error: () => {
          this.mensagemErro = 'Login invalido. Confira o e-mail e a senha informados.';
        }
      });
  }
}

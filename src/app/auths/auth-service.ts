import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

export interface DadosLogin {
  email: string;
  senha: string;
}

interface RespostaLogin {
  access_token: string;
  refresh_token: string;
}

const TOKEN_KEY = 'platzi_admin_access_token';
const REFRESH_TOKEN_KEY = 'platzi_admin_refresh_token';

@Injectable({ providedIn: 'root' })
export class ServicoAuth {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  entrar(dadosLogin: DadosLogin): Observable<RespostaLogin> {
    return this.http
      .post<RespostaLogin>(`${environment.apiBaseUrl}/auth/login`, {
        email: dadosLogin.email,
        password: dadosLogin.senha
      })
      .pipe(
        tap((resposta) => {
          localStorage.setItem(TOKEN_KEY, resposta.access_token);
          localStorage.setItem(REFRESH_TOKEN_KEY, resposta.refresh_token);
        })
      );
  }

  sair(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    this.router.navigate(['/login']);
  }

  estaAutenticado(): boolean {
    return Boolean(this.pegarToken());
  }

  pegarToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }
}

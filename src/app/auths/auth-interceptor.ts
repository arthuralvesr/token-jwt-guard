import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ServicoAuth } from './auth-service';

export const authInterceptor: HttpInterceptorFn = (requisicao, proximo) => {
  const token = inject(ServicoAuth).pegarToken();

  if (!token) {
    return proximo(requisicao);
  }

  return proximo(
    requisicao.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    })
  );
};

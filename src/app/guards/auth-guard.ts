import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ServicoAuth } from '../auths/auth-service';

export const authGuard: CanActivateFn = () => {
  const servicoAuth = inject(ServicoAuth);
  const roteador = inject(Router);

  if (servicoAuth.estaAutenticado()) {
    return true;
  }

  return roteador.createUrlTree(['/login']);
};

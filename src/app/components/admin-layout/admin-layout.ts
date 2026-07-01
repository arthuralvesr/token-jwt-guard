import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ServicoAuth } from '../../auths/auth-service';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin-layout.html'
})
export class AdminLayout {
  private readonly servicoAuth = inject(ServicoAuth);

  sair(): void {
    this.servicoAuth.sair();
  }
}

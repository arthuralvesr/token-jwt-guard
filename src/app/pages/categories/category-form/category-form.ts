import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { CategoriaService } from '../../../service/category-service';

@Component({
  selector: 'app-category-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './category-form.html'
})
export class CategoryForm implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly categoriaService = inject(CategoriaService);

  carregando = false;
  enviado = false;
  editando = false;
  categoriaId?: number;
  mensagemSucesso = '';
  mensagemErro = '';

  formulario = this.fb.nonNullable.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    imagem: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/)]]
  });

  ngOnInit(): void {
    this.categoriaId = Number(this.route.snapshot.paramMap.get('id'));
    this.editando = Boolean(this.categoriaId);

    if (this.editando && this.categoriaId) {
      this.carregarCategoria(this.categoriaId);
    }
  }

  carregarCategoria(id: number): void {
    this.carregando = true;
    this.categoriaService
      .buscarCategoria(id)
      .pipe(finalize(() => (this.carregando = false)))
      .subscribe({
        next: (categoria) => {
          this.formulario.patchValue({
            nome: categoria.nome,
            imagem: categoria.imagem
          });
          this.formulario.markAsPristine();
        },
        error: () => (this.mensagemErro = 'Nao foi possivel carregar a categoria.')
      });
  }

  salvar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.enviado = true;
    this.formulario.markAsPristine();
    this.mensagemSucesso = this.editando
      ? 'Categoria atualizada com sucesso - simulacao.'
      : 'Categoria cadastrada com sucesso - simulacao.';

    setTimeout(() => this.router.navigate(['/categories']), 700);
  }
}

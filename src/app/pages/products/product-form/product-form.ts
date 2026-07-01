import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { Categoria, CategoriaService } from '../../../service/category-service';
import { ProdutoService } from '../../../service/product-service';

@Component({
  selector: 'app-product-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './product-form.html'
})
export class ProductForm implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly produtoService = inject(ProdutoService);
  private readonly categoriaService = inject(CategoriaService);

  categorias: Categoria[] = [];
  carregando = false;
  enviado = false;
  editando = false;
  produtoId?: number;
  mensagemSucesso = '';
  mensagemErro = '';

  formulario = this.fb.nonNullable.group({
    titulo: ['', [Validators.required, Validators.minLength(3)]],
    preco: [0, [Validators.required, Validators.min(1)]],
    descricao: ['', [Validators.required, Validators.minLength(10)]],
    categoriaId: [0, [Validators.required, Validators.min(1)]],
    imagem: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/)]]
  });

  ngOnInit(): void {
    this.produtoId = Number(this.route.snapshot.paramMap.get('id'));
    this.editando = Boolean(this.produtoId);
    this.carregarCategorias();

    if (this.editando && this.produtoId) {
      this.carregarProduto(this.produtoId);
    }
  }

  carregarCategorias(): void {
    this.categoriaService.listarCategorias().subscribe({
      next: (categorias) => (this.categorias = categorias),
      error: () => (this.categorias = [])
    });
  }

  carregarProduto(id: number): void {
    this.carregando = true;
    this.produtoService
      .buscarProduto(id)
      .pipe(finalize(() => (this.carregando = false)))
      .subscribe({
        next: (produto) => {
          this.formulario.patchValue({
            titulo: produto.titulo,
            preco: produto.preco,
            descricao: produto.descricao,
            categoriaId: produto.categoria.id,
            imagem: produto.imagens?.[0] || ''
          });
          this.formulario.markAsPristine();
        },
        error: () => (this.mensagemErro = 'Nao foi possivel carregar o produto.')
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
      ? 'Produto atualizado com sucesso - simulacao.'
      : 'Produto cadastrado com sucesso - simulacao.';

    setTimeout(() => this.router.navigate(['/products']), 700);
  }
}
